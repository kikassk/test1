// Публичные эндпоинты API (без авторизации).

import {
  EMAIL_REGEXP,
  Env,
  PEOPLE_GROUPS,
  PHONE_REGEXP,
  SLUG_REGEXP,
  ApplicationInput,
  consumeRateLimit,
  fail,
  familyTotal,
  generateTrackingToken,
  json,
  notifyTelegram,
  nowIso,
  omitService,
  peopleGroupForCount,
  peopleGroupMinimum,
  trackingTokenHash,
} from './lib'

type WaitUntil = (promise: Promise<unknown>) => void

const RATE_LIMIT_KEY = 'app:create'
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_PERIOD = 60

// GET /api/health
export function health(): Response {
  return json({ status: 'ok' })
}

// GET /api/services
export async function getServices(env: Env): Promise<Response> {
  try {
    const { results } = await env.DB.prepare(
      'SELECT id, name, type, description, price_from, duration_days, created_at FROM services ORDER BY id'
    ).all<Record<string, unknown>>()
    return json(results.map(omitService))
  } catch (err) {
    console.log(`services error: ${String(err)}`)
    return fail(500, 'Failed to fetch services')
  }
}

// POST /api/calculate
export async function calculate(env: Env, body: unknown): Promise<Response> {
  if (typeof body !== 'object' || body === null) {
    return fail(400, 'Некорректные параметры расчёта')
  }
  const req = body as Record<string, unknown>

  const serviceType = typeof req.service_type === 'string' ? req.service_type.trim() : ''
  const region = typeof req.region === 'string' ? req.region.trim() : ''
  let peopleGroup = typeof req.people_group === 'string' ? req.people_group.trim() : ''
  let peopleCount = typeof req.people_count === 'number' ? req.people_count : 0
  const durationDays = typeof req.duration_days === 'number' ? req.duration_days : 0

  if (serviceType === '' || region === '') {
    return fail(400, 'Некорректные параметры расчёта')
  }
  if (peopleGroup !== '' && !PEOPLE_GROUPS.has(peopleGroup)) {
    return fail(400, 'Некорректные параметры расчёта')
  }
  if (
    req.people_count !== undefined &&
    (typeof req.people_count !== 'number' || req.people_count < 1 || req.people_count > 50)
  ) {
    return fail(400, 'Некорректные параметры расчёта')
  }

  if (peopleGroup !== '') {
    peopleCount = peopleGroupMinimum(peopleGroup)
  } else if (peopleCount === 0) {
    peopleCount = 1
  }
  if (peopleGroup === '') {
    peopleGroup = peopleGroupForCount(peopleCount)
  }

  try {
    let price: number | null = null
    let from = false

    const exact = await env.DB.prepare(
      'SELECT price FROM price_config WHERE service_type = ? AND region = ? AND duration_days = ?'
    ).bind(serviceType, region, durationDays).first<{ price: number }>()

    if (exact) {
      price = exact.price
    } else {
      // Точной строки нет — берём минимальную цену по типу и региону
      // и честно помечаем результат как ориентировочный («от»).
      const fallback = await env.DB.prepare(
        'SELECT price FROM price_config WHERE service_type = ? AND region = ? ORDER BY price ASC LIMIT 1'
      ).bind(serviceType, region).first<{ price: number }>()
      if (!fallback) {
        return fail(404, 'Стоимость для выбранных параметров не найдена. Уточните у специалиста.')
      }
      price = fallback.price
      from = true
    }

    const { totalPrice, discountPercent } = familyTotal(price, peopleCount)
    return json({
      price,
      total_price: totalPrice,
      people_count: peopleCount,
      people_group: peopleGroup,
      discount_percent: discountPercent,
      region,
      message: 'Стоимость рассчитана',
      from,
    })
  } catch (err) {
    console.log(`calculate error: ${String(err)}`)
    return fail(500, 'Не удалось рассчитать стоимость. Попробуйте позже.')
  }
}

function badApplication(): Response {
  return fail(400, 'Проверьте правильность заполнения полей')
}

// POST /api/application
export async function createApplication(
  env: Env,
  body: unknown,
  ip: string,
  waitUntil: WaitUntil
): Promise<Response> {
  if (typeof body !== 'object' || body === null) return badApplication()
  const req = body as Record<string, unknown>

  const fullName = typeof req.full_name === 'string' ? req.full_name.trim() : ''
  const phone = typeof req.phone === 'string' ? req.phone.trim() : ''
  const email = typeof req.email === 'string' ? req.email.trim() : ''
  const serviceType = typeof req.service_type === 'string' ? req.service_type.trim() : ''
  const region = typeof req.region === 'string' ? req.region.trim() : ''
  const message = typeof req.message === 'string' ? req.message : ''
  const website = typeof req.website === 'string' ? req.website.trim() : ''
  const source = typeof req.source === 'string' ? req.source.trim() : ''
  let peopleGroup = typeof req.people_group === 'string' ? req.people_group.trim() : ''
  let peopleCount = typeof req.people_count === 'number' ? req.people_count : 0
  const durationDays = typeof req.duration_days === 'number' ? req.duration_days : undefined

  // Валидация как в binding-тегах Go-модели.
  if (fullName.length < 2 || fullName.length > 255) return badApplication()
  if (phone.length < 10 || phone.length > 20) return badApplication()
  if (email !== '' && (email.length > 255 || !EMAIL_REGEXP.test(email))) return badApplication()
  if (serviceType !== 'temporary' && serviceType !== 'permanent') return badApplication()
  if (region.length > 255 || message.length > 2000) return badApplication()
  if (website.length > 255 || source.length > 100) return badApplication()
  if (durationDays !== undefined && (durationDays < 0 || durationDays > 3650)) {
    return badApplication()
  }
  if (req.people_count !== undefined && peopleCount !== 0 && (peopleCount < 1 || peopleCount > 50)) {
    return badApplication()
  }
  if (peopleGroup !== '' && !PEOPLE_GROUPS.has(peopleGroup)) return badApplication()
  if (req.consent !== true) return badApplication()

  if (!PHONE_REGEXP.test(phone)) return fail(400, 'Некорректный формат телефона')

  // Honeypot: людьми скрытое поле не заполняется. Отвечаем как на успех,
  // но заявку не сохраняем — бот не получает сигнала об отклонении.
  if (website !== '') {
    return json(
      { id: 0, status: 'success', message: 'Заявка успешно отправлена', created_at: nowIso() },
      201
    )
  }

  if (peopleGroup !== '') {
    peopleCount = peopleGroupMinimum(peopleGroup)
  } else if (peopleCount < 1) {
    peopleCount = 1
  }
  if (peopleGroup === '') {
    peopleGroup = peopleGroupForCount(peopleCount)
  }

  const limited = await consumeRateLimit(env.DB, `${RATE_LIMIT_KEY}:${ip}`, RATE_LIMIT_MAX, RATE_LIMIT_PERIOD)
  if (!limited) return fail(429, 'Слишком много запросов. Попробуйте позже.')

  const { token, hash } = await generateTrackingToken()
  const createdAt = nowIso()

  try {
    const result = await env.DB.prepare(
      `INSERT INTO applications
         (full_name, phone, email, service_type, region, duration_days, message,
          status, source, people_count, people_group, tracking_token_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?, ?, ?)`
    )
      .bind(
        fullName,
        phone,
        email,
        serviceType,
        region,
        durationDays ?? null,
        message,
        source,
        peopleCount,
        peopleGroup,
        hash,
        createdAt
      )
      .run()

    const id = (result.meta as { last_row_id?: number }).last_row_id ?? 0

    // Уведомление в Telegram — не блокируем ответ (fire-and-forget).
    const input: ApplicationInput = {
      full_name: fullName,
      phone,
      email,
      service_type: serviceType,
      region,
      duration_days: durationDays,
      message,
      source,
      people_count: peopleCount,
      people_group: peopleGroup,
    }
    waitUntil(notifyTelegram(env, input))

    return json(
      {
        id,
        status: 'success',
        message: 'Заявка успешно отправлена',
        created_at: createdAt,
        tracking_token: token,
      },
      201
    )
  } catch (err) {
    console.log(`application insert error: ${String(err)}`)
    return fail(500, 'Не удалось создать заявку. Попробуйте позже.')
  }
}

// GET /api/track
export async function track(env: Env, request: Request): Promise<Response> {
  const token = request.headers.get('X-Tracking-Token') ?? ''
  const hash = await trackingTokenHash(token)
  if (!hash) return fail(404, 'Заявка не найдена')

  try {
    const row = await env.DB.prepare(
      'SELECT id, stage, created_at FROM applications WHERE tracking_token_hash = ?'
    ).bind(hash).first<{ id: number; stage: number; created_at: string }>()
    if (!row) return fail(404, 'Заявка не найдена')
    return json(row, 200, { 'Cache-Control': 'no-store' })
  } catch (err) {
    console.log(`track error: ${String(err)}`)
    return fail(500, 'Не удалось получить статус заявки')
  }
}

// GET /api/blog
export async function getBlog(env: Env): Promise<Response> {
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, slug, title, excerpt, tag, reading_time, published_at
       FROM posts ORDER BY published_at DESC`
    ).all<Record<string, unknown>>()
    return json(results)
  } catch (err) {
    console.log(`blog error: ${String(err)}`)
    return fail(500, 'Failed to fetch posts')
  }
}

// GET /api/blog/:slug
export async function getPost(env: Env, slug: string): Promise<Response> {
  const trimmed = slug.trim()
  if (!SLUG_REGEXP.test(trimmed)) return fail(400, 'Некорректный адрес статьи')

  try {
    const row = await env.DB.prepare(
      `SELECT id, slug, title, excerpt, content, tag, reading_time, published_at
       FROM posts WHERE slug = ?`
    ).bind(trimmed).first<Record<string, unknown>>()
    if (!row) return fail(404, 'Статья не найдена')
    return json(row)
  } catch (err) {
    console.log(`post error: ${String(err)}`)
    return fail(500, 'Не удалось загрузить статью')
  }
}

// POST /api/pay/demo — демо-интеграция платежей (ЮKassa-совместимый ответ)
export async function payDemo(env: Env, body: unknown, ip: string): Promise<Response> {
  if (typeof body !== 'object' || body === null) {
    return fail(400, 'Некорректные параметры платежа')
  }
  const req = body as Record<string, unknown>
  const applicationId = req.application_id
  const method = req.method

  if (
    typeof applicationId !== 'number' ||
    !Number.isInteger(applicationId) ||
    applicationId < 1 ||
    (method !== 'card' && method !== 'sbp')
  ) {
    return fail(400, 'Некорректные параметры платежа')
  }

  const limited = await consumeRateLimit(env.DB, `pay:demo:${ip}`, RATE_LIMIT_MAX, RATE_LIMIT_PERIOD)
  if (!limited) return fail(429, 'Слишком много запросов. Попробуйте позже.')

  try {
    const exists = await env.DB.prepare(
      'SELECT EXISTS(SELECT 1 FROM applications WHERE id = ?) AS e'
    ).bind(applicationId).first<{ e: number }>()
    if (!exists || !exists.e) return fail(404, 'Заявка не найдена')
  } catch (err) {
    console.log(`pay demo error: ${String(err)}`)
    return fail(500, 'Не удалось создать платёж')
  }

  return json({
    payment_id: `pay_demo_${Date.now().toString(36)}`,
    status: 'succeeded',
    amount: 1000, // демо-сумма
    method,
  })
}
