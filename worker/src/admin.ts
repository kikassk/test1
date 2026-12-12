// Админские эндпоинты: защита по X-Admin-Token, заявки, настройки интеграций.

import {
  Env,
  SETTING_TELEGRAM_CHAT_ID,
  SETTING_TELEGRAM_TOKEN,
  SETTING_WHATSAPP_NUMBER,
  clearKey,
  fail,
  getSetting,
  isBlocked,
  json,
  omitApplication,
  recordFailure,
  setSetting,
  timingSafeEqual,
  validateAdminToken,
} from './lib'

const APP_COLUMNS =
  'id, full_name, phone, email, service_type, region, duration_days, message, ' +
  'status, stage, source, people_count, people_group, created_at'

const ADMIN_FAIL_KEY = 'admin:fail'
const ADMIN_FAIL_MAX = 10
const ADMIN_FAIL_PERIOD = 60

function clientIp(request: Request): string {
  return request.headers.get('CF-Connecting-IP') ?? 'unknown'
}

/**
 * Проверяет X-Admin-Token. Возвращает Response с ошибкой или null, если доступ
 * разрешён. Повторяет admin.AdminAuth: валидацию конфига, защиту от перебора
 * и сравнение за постоянное время.
 */
export async function adminAuth(env: Env, request: Request): Promise<Response | null> {
  const configError = validateAdminToken(env.ADMIN_TOKEN)
  if (configError) return fail(503, 'Admin API disabled')

  const ip = clientIp(request)
  const failKey = `${ADMIN_FAIL_KEY}:${ip}`

  if (await isBlocked(env.DB, failKey, ADMIN_FAIL_MAX, ADMIN_FAIL_PERIOD)) {
    return fail(429, 'Слишком много попыток входа. Попробуйте позже.')
  }

  const provided = request.headers.get('X-Admin-Token') ?? ''
  if (!timingSafeEqual(provided, env.ADMIN_TOKEN as string)) {
    await recordFailure(env.DB, failKey, ADMIN_FAIL_PERIOD)
    return fail(401, 'Unauthorized')
  }

  await clearKey(env.DB, failKey)
  return null
}

// GET /api/admin/applications?status=&q=&page=&limit=
export async function listApplications(env: Env, url: URL): Promise<Response> {
  const status = (url.searchParams.get('status') ?? '').trim()
  const q = (url.searchParams.get('q') ?? '').trim()

  let page = Number.parseInt(url.searchParams.get('page') ?? '', 10)
  let limit = Number.parseInt(url.searchParams.get('limit') ?? '', 10)
  if (!Number.isFinite(page) || page < 1) page = 1
  if (!Number.isFinite(limit) || limit < 1 || limit > 200) limit = 50
  const offset = (page - 1) * limit

  if (status !== '' && status !== 'new' && status !== 'in_progress' && status !== 'done') {
    return fail(400, 'Некорректный статус')
  }

  const where = status !== '' ? ' WHERE status = ?' : ''
  const binds: string[] = status !== '' ? [status] : []

  try {
    let total: number
    let items: Record<string, unknown>[]

    if (q === '') {
      const countRow = await env.DB.prepare(
        `SELECT COUNT(*) AS c FROM applications${where}`
      ).bind(...binds).first<{ c: number }>()
      total = countRow?.c ?? 0

      const { results } = await env.DB.prepare(
        `SELECT ${APP_COLUMNS} FROM applications${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`
      )
        .bind(...binds, limit, offset)
        .all<Record<string, unknown>>()
      items = results
    } else {
      // В D1/SQLite нет ILIKE (LIKE не учитывает кириллицу), поэтому
      // текстовый фильтр применяем после выборки — данных немного.
      const { results } = await env.DB.prepare(
        `SELECT ${APP_COLUMNS} FROM applications${where} ORDER BY created_at DESC`
      )
        .bind(...binds)
        .all<Record<string, unknown>>()

      const needle = q.toLowerCase()
      const filtered = results.filter((row) => {
        const name = String(row.full_name ?? '').toLowerCase()
        const phone = String(row.phone ?? '').toLowerCase()
        const email = String(row.email ?? '').toLowerCase()
        return name.includes(needle) || phone.includes(needle) || email.includes(needle)
      })
      total = filtered.length
      items = filtered.slice(offset, offset + limit)
    }

    return json({ items: items.map(omitApplication), total, page, limit })
  } catch (err) {
    console.log(`admin list error: ${String(err)}`)
    return fail(500, 'Failed to fetch applications')
  }
}

function parseId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null
  const id = Number.parseInt(raw, 10)
  return Number.isSafeInteger(id) ? id : null
}

// PATCH /api/admin/applications/:id/status
export async function updateStatus(
  env: Env,
  rawId: string,
  body: unknown
): Promise<Response> {
  const id = parseId(rawId)
  if (id === null) return fail(400, 'Invalid id')

  const status =
    typeof body === 'object' && body !== null ? (body as Record<string, unknown>).status : undefined
  if (status !== 'new' && status !== 'in_progress' && status !== 'done') {
    return fail(400, 'Некорректный статус')
  }

  try {
    const result = await env.DB.prepare(
      'UPDATE applications SET status = ? WHERE id = ?'
    ).bind(status, id).run()
    const changes = (result.meta as { changes?: number }).changes ?? 0
    if (changes === 0) return fail(404, 'Application not found')
    return json({ status })
  } catch (err) {
    console.log(`admin status error: ${String(err)}`)
    return fail(500, 'Failed to update status')
  }
}

// PATCH /api/admin/applications/:id/stage
export async function updateStage(env: Env, rawId: string, body: unknown): Promise<Response> {
  const id = parseId(rawId)
  if (id === null) return fail(400, 'Invalid id')

  const stage =
    typeof body === 'object' && body !== null ? (body as Record<string, unknown>).stage : undefined
  if (typeof stage !== 'number' || !Number.isInteger(stage) || stage < 0 || stage > 4) {
    return fail(400, 'Некорректный этап')
  }

  try {
    const result = await env.DB.prepare(
      'UPDATE applications SET stage = ? WHERE id = ?'
    ).bind(stage, id).run()
    const changes = (result.meta as { changes?: number }).changes ?? 0
    if (changes === 0) return fail(404, 'Application not found')
    return json({ stage })
  } catch (err) {
    console.log(`admin stage error: ${String(err)}`)
    return fail(500, 'Failed to update stage')
  }
}

// GET /api/admin/integrations
export async function getIntegrations(env: Env): Promise<Response> {
  try {
    const [token, chatId, whatsApp] = await Promise.all([
      getSetting(env.DB, SETTING_TELEGRAM_TOKEN, env.TELEGRAM_BOT_TOKEN),
      getSetting(env.DB, SETTING_TELEGRAM_CHAT_ID, env.TELEGRAM_CHAT_ID),
      getSetting(env.DB, SETTING_WHATSAPP_NUMBER, env.WHATSAPP_NUMBER),
    ])

    return json(
      {
        telegram_token: token,
        telegram_chat_id: chatId,
        whatsapp_number: whatsApp,
        telegram_configured: token !== '' && chatId !== '',
        whatsapp_configured: whatsApp !== '',
      },
      200,
      { 'Cache-Control': 'no-store' }
    )
  } catch (err) {
    console.log(`integrations get error: ${String(err)}`)
    return fail(500, 'Не удалось получить настройки')
  }
}

// PUT /api/admin/integrations
export async function updateIntegrations(env: Env, body: unknown): Promise<Response> {
  if (typeof body !== 'object' || body === null) return fail(400, 'Некорректный запрос')
  const req = body as Record<string, unknown>

  const token = typeof req.telegram_token === 'string' ? req.telegram_token.trim() : ''
  const chat = typeof req.telegram_chat_id === 'string' ? req.telegram_chat_id.trim() : ''

  // WhatsApp: допускаем только цифры, пробелы, скобки, дефисы, плюс.
  let whatsApp = typeof req.whatsapp_number === 'string' ? req.whatsapp_number.trim() : ''
  if (whatsApp !== '') {
    whatsApp = whatsApp.replace(/[^\d+ ()-]/g, '')
    if (whatsApp === '') return fail(400, 'Некорректный номер WhatsApp')
  }

  // Telegram chat id: целое число (может быть со знаком минус).
  if (chat !== '' && !/^-?\d+$/.test(chat)) {
    return fail(400, 'Chat ID должен быть числом (например, -1001234567890)')
  }

  try {
    await setSetting(env.DB, SETTING_TELEGRAM_TOKEN, token)
    await setSetting(env.DB, SETTING_TELEGRAM_CHAT_ID, chat)
    await setSetting(env.DB, SETTING_WHATSAPP_NUMBER, whatsApp)
  } catch (err) {
    console.log(`integrations save error: ${String(err)}`)
    return fail(500, 'Не удалось сохранить настройки')
  }

  return json({ ok: true })
}

// POST /api/admin/integrations/test
export async function testIntegrations(env: Env): Promise<Response> {
  const token = await getSetting(env.DB, SETTING_TELEGRAM_TOKEN, env.TELEGRAM_BOT_TOKEN)
  const chatId = await getSetting(env.DB, SETTING_TELEGRAM_CHAT_ID, env.TELEGRAM_CHAT_ID)

  if (token === '' || chatId === '') {
    return json({
      ok: true,
      mode: 'simulated',
      detail: 'Telegram не настроен — уведомление имитировано. Заполните токен и Chat ID.',
    })
  }

  const text =
    '✅ *Тестовое уведомление*\n\n' +
    'Интеграция Telegram настроена правильно. Новые заявки с сайта будут приходить в этот чат.'

  const started = Date.now()
  try {
    const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!resp.ok) {
      return json({
        ok: false,
        mode: 'error',
        detail: `Telegram API ответил ${resp.status} — проверьте токен и Chat ID`,
      })
    }
  } catch (err) {
    return json({
      ok: false,
      mode: 'error',
      detail: `Telegram API недоступен: ${String(err)}`,
    })
  }

  return json({
    ok: true,
    mode: 'sent',
    detail: `Тестовое сообщение отправлено за ${Date.now() - started} мс`,
  })
}
