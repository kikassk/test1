// Общие типы, валидация и инфраструктурные утилиты API.
// Порт Go-бэкенда (backend/internal/*) на Cloudflare Workers + D1.

export type Env = {
  DB: D1Database
  CORS_ORIGINS?: string
  ADMIN_TOKEN?: string
  TELEGRAM_BOT_TOKEN?: string
  TELEGRAM_CHAT_ID?: string
  WHATSAPP_NUMBER?: string
}

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  })
}

export function fail(status: number, message: string): Response {
  return json({ error: message }, status)
}

export function nowIso(): string {
  return new Date().toISOString()
}

// --- Валидация -------------------------------------------------------------

export const PHONE_REGEXP = /^\+?[0-9\s\-()]{10,20}$/
export const SLUG_REGEXP = /^[a-z0-9\-]+$/
export const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PEOPLE_GROUPS = new Set(['1', '2', '3-4', '5+'])

// --- Группы людей и скидка (models/people.go, handlers/pricing.go) ----------

export function peopleGroupMinimum(group: string): number {
  switch (group) {
    case '1':
      return 1
    case '2':
      return 2
    case '3-4':
      return 3
    case '5+':
      return 5
    default:
      return 0
  }
}

export function peopleGroupForCount(count: number): string {
  if (count <= 1) return '1'
  if (count === 2) return '2'
  if (count <= 4) return '3-4'
  return '5+'
}

export function familyTotal(
  pricePerPerson: number,
  peopleCount: number
): { totalPrice: number; discountPercent: number } {
  const count = peopleCount < 1 ? 1 : peopleCount
  const subtotal = pricePerPerson * count
  // Семья — два и более человек: скидка 20% (логика референса)
  const discountPercent = count >= 2 ? 20 : 0
  const totalPrice = Math.floor((subtotal * (100 - discountPercent) + 50) / 100)
  return { totalPrice, discountPercent }
}

// --- Трекинг-токен (handlers/tracking.go) ----------------------------------

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function base64UrlToBytes(value: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return null
  const padding = value.length % 4 === 0 ? '' : '='.repeat(4 - (value.length % 4))
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/') + padding
  let bin: string
  try {
    bin = atob(base64)
  } catch {
    return null
  }
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  // Каноничность: перекодирование обязано вернуть исходную строку.
  if (bytesToBase64Url(out) !== value) return null
  return out
}

async function sha256Hex(data: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const TRACKING_TOKEN_BYTES = 32

export async function generateTrackingToken(): Promise<{ token: string; hash: string }> {
  const secret = crypto.getRandomValues(new Uint8Array(TRACKING_TOKEN_BYTES))
  return { token: bytesToBase64Url(secret), hash: await sha256Hex(secret) }
}

export async function trackingTokenHash(token: string): Promise<string | null> {
  const bytes = base64UrlToBytes(token)
  if (!bytes || bytes.length !== TRACKING_TOKEN_BYTES) return null
  return sha256Hex(bytes)
}

// --- Сравнение токена администратора --------------------------------------

/** Побайтовое сравнение, не зависящее от времени выполнения. */
export function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder()
  const ab = enc.encode(a)
  const bb = enc.encode(b)
  let diff = ab.length ^ bb.length
  const len = Math.max(ab.length, bb.length)
  for (let i = 0; i < len; i++) diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0)
  return diff === 0
}

const MINIMUM_ADMIN_TOKEN_LENGTH = 32
const ADMIN_TOKEN_PLACEHOLDER = 'change-me-to-a-long-random-string'

/** Как security.ValidateAdminToken: возвращает текст ошибки или null. */
export function validateAdminToken(token: string | undefined | null): string | null {
  if (!token) return 'ADMIN_TOKEN is required'
  if (token.trim() !== token) return 'ADMIN_TOKEN must not contain surrounding whitespace'
  if (token.toLowerCase() === ADMIN_TOKEN_PLACEHOLDER) {
    return 'ADMIN_TOKEN must not use the example placeholder'
  }
  if (token.length < MINIMUM_ADMIN_TOKEN_LENGTH) {
    return 'ADMIN_TOKEN must be at least 32 bytes'
  }
  return null
}

// --- Rate limit (в Go — в памяти процесса, здесь — в D1) -------------------

function currentWindow(periodSec: number): number {
  const now = Math.floor(Date.now() / 1000)
  return now - (now % periodSec)
}

/** Простой счётчик «не более limit за periodSec». true — запрос разрешён. */
export async function consumeRateLimit(
  db: D1Database,
  key: string,
  limit: number,
  periodSec: number
): Promise<boolean> {
  const windowStart = currentWindow(periodSec)
  const row = await db
    .prepare('SELECT window_start, count FROM rate_limits WHERE key = ?')
    .bind(key)
    .first<{ window_start: number; count: number }>()

  if (!row || row.window_start !== windowStart) {
    await db
      .prepare(
        `INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1)
         ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, count = 1`
      )
      .bind(key, windowStart)
      .run()
    return true
  }
  if (row.count >= limit) return false
  await db.prepare('UPDATE rate_limits SET count = count + 1 WHERE key = ?').bind(key).run()
  return true
}

/** Счётчик неудачных попыток: при достижении limit блокируем вход на окно. */
export async function isBlocked(
  db: D1Database,
  key: string,
  limit: number,
  periodSec: number
): Promise<boolean> {
  const windowStart = currentWindow(periodSec)
  const row = await db
    .prepare('SELECT window_start, count FROM rate_limits WHERE key = ?')
    .bind(key)
    .first<{ window_start: number; count: number }>()
  return !!row && row.window_start === windowStart && row.count >= limit
}

export async function recordFailure(
  db: D1Database,
  key: string,
  periodSec: number
): Promise<void> {
  const windowStart = currentWindow(periodSec)
  await db
    .prepare(
      `INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1)
       ON CONFLICT(key) DO UPDATE SET
         window_start = excluded.window_start,
         count = CASE WHEN rate_limits.window_start = excluded.window_start
                      THEN rate_limits.count + 1 ELSE 1 END`
    )
    .bind(key, windowStart)
    .run()
}

export async function clearKey(db: D1Database, key: string): Promise<void> {
  await db.prepare('DELETE FROM rate_limits WHERE key = ?').bind(key).run()
}

// --- Настройки интеграций (database/settings.go + handlers/integrations.go)

export async function getSetting(
  db: D1Database,
  key: string,
  envFallback: string | undefined
): Promise<string> {
  const row = await db
    .prepare('SELECT value FROM settings WHERE key = ?')
    .bind(key)
    .first<{ value: string }>()
  if (row && row.value.trim() !== '') return row.value.trim()
  return envFallback ?? ''
}

export async function setSetting(db: D1Database, key: string, value: string): Promise<void> {
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
    )
    .bind(key, value, nowIso())
    .run()
}

export const SETTING_TELEGRAM_TOKEN = 'telegram_bot_token'
export const SETTING_TELEGRAM_CHAT_ID = 'telegram_chat_id'
export const SETTING_WHATSAPP_NUMBER = 'whatsapp_number'

// --- Уведомление в Telegram (handlers/telegram.go) -------------------------

export type ApplicationInput = {
  full_name: string
  phone: string
  email: string
  service_type: string
  region: string
  duration_days?: number
  message: string
  source: string
  people_count: number
  people_group: string
}

function dashIfEmpty(value: string): string {
  return value === '' ? '—' : value
}

function escapeMarkdown(value: string): string {
  return value.replace(/([_*`\[])/g, '\\$1')
}

function peopleGroupLabel(group: string): string {
  switch (group) {
    case '1':
      return '1 человек'
    case '2':
      return '2 человека'
    case '3-4':
      return '3–4 участника (расчёт от 3)'
    case '5+':
      return '5+ участников (расчёт от 5)'
    default:
      return 'не указана'
  }
}

function serviceLabel(type: string): string {
  if (type === 'temporary') return 'Временная регистрация'
  if (type === 'permanent') return 'Постоянная регистрация'
  return type
}

export async function notifyTelegram(env: Env, req: ApplicationInput): Promise<void> {
  const token = await getSetting(env.DB, SETTING_TELEGRAM_TOKEN, env.TELEGRAM_BOT_TOKEN)
  const chatId = await getSetting(env.DB, SETTING_TELEGRAM_CHAT_ID, env.TELEGRAM_CHAT_ID)

  if (token === '' || chatId === '') {
    console.log('telegram notification skipped: credentials are not configured')
    return
  }

  const duration = req.duration_days === undefined ? '—' : `${req.duration_days} дн.`
  const group = req.people_group === '' ? peopleGroupForCount(req.people_count) : req.people_group

  const text =
    '🆕 *Новая заявка*\n\n' +
    `👤 ФИО: ${escapeMarkdown(req.full_name)}\n` +
    `📞 Телефон: ${escapeMarkdown(req.phone)}\n` +
    `✉️ Email: ${dashIfEmpty(escapeMarkdown(req.email))}\n` +
    `🏠 Тип: ${serviceLabel(req.service_type)}\n` +
    `📍 Регион: ${dashIfEmpty(escapeMarkdown(req.region))}\n` +
    `📅 Срок: ${duration}\n` +
    `👥 Группа: ${peopleGroupLabel(group)}\n` +
    `🔗 Источник: ${dashIfEmpty(escapeMarkdown(req.source))}\n` +
    `💬 Комментарий: ${dashIfEmpty(escapeMarkdown(req.message))}`

  try {
    const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!resp.ok) console.log(`telegram API status: ${resp.status}`)
  } catch (err) {
    console.log(`telegram send error: ${String(err)}`)
  }
}

// --- Соответствие omitempty в JSON ответов --------------------------------

export function omitService(row: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...row }
  if (out.duration_days === null || out.duration_days === undefined) delete out.duration_days
  return out
}

const OPTIONAL_APP_FIELDS = ['email', 'region', 'duration_days', 'message', 'source']

export function omitApplication(row: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...row }
  delete out.tracking_token_hash
  for (const key of OPTIONAL_APP_FIELDS) {
    const value = out[key]
    if (value === null || value === undefined || value === '') delete out[key]
  }
  return out
}
