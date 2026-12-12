// Переносит сид-данные из backend/internal/database/seed.go в SQL для D1.
// Запуск: node worker/tools/extract-seed.mjs
// Читает слайсы services / prices / posts прямо из Go-исходника, поэтому при
// изменении данных в seed.go достаточно перезапустить скрипт.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const goFile = path.resolve(here, '../../backend/internal/database/seed.go')
const outFile = path.resolve(here, '../migrations/0002_seed.sql')

const src = fs.readFileSync(goFile, 'utf8')

// --- Разбор Go-строк -------------------------------------------------------

function skipString(text, i) {
  i++ // opening quote
  while (i < text.length) {
    const ch = text[i]
    if (ch === '\\') {
      i += 2
      continue
    }
    if (ch === '"') return i + 1
    i++
  }
  throw new Error('незакрытая строка в seed.go')
}

function matchBraces(text, start) {
  let depth = 0
  let i = start
  while (i < text.length) {
    const ch = text[i]
    if (ch === '"') {
      i = skipString(text, i)
      continue
    }
    if (ch === '`') {
      const end = text.indexOf('`', i + 1)
      if (end === -1) throw new Error('незакрытая raw-строка в seed.go')
      i = end + 1
      continue
    }
    if (ch === '/' && text[i + 1] === '/') {
      const nl = text.indexOf('\n', i)
      i = nl === -1 ? text.length : nl
      continue
    }
    if (ch === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2)
      i = end === -1 ? text.length : end + 2
      continue
    }
    if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) return i
    }
    i++
  }
  throw new Error('несбалансированные скобки в seed.go')
}

function unescapeGo(s) {
  return s.replace(/\\(n|t|r|\\|"|'|b|f|v|0)/g, (_, esc) => {
    switch (esc) {
      case 'n':
        return '\n'
      case 't':
        return '\t'
      case 'r':
        return '\r'
      case 'b':
        return '\b'
      case 'f':
        return '\f'
      case 'v':
        return '\v'
      case '0':
        return '\0'
      default:
        return esc
    }
  })
}

/** Список литералов (строки и числа) внутри элемента-кортежа. */
function parseValues(text) {
  const vals = []
  let i = 0
  while (i < text.length) {
    const ch = text[i]
    if (ch === '"') {
      const end = skipString(text, i)
      vals.push(unescapeGo(text.slice(i + 1, end - 1)))
      i = end
    } else if (ch === '`') {
      const end = text.indexOf('`', i + 1)
      if (end === -1) throw new Error('незакрытая raw-строка')
      vals.push(text.slice(i + 1, end))
      i = end + 1
    } else if (/[0-9]/.test(ch)) {
      const m = /^[0-9]+/.exec(text.slice(i))
      vals.push(Number(m[0]))
      i += m[0].length
    } else {
      i++
    }
  }
  return vals
}

/** Извлекает элементы слайса `name := []struct{...}{ ... }`. */
function sliceElements(name) {
  const declIdx = src.indexOf(name + ' := []struct')
  if (declIdx === -1) throw new Error(`не найден слайс ${name}`)
  const structStart = src.indexOf('{', declIdx)
  const structEnd = matchBraces(src, structStart)
  const elemStart = src.indexOf('{', structEnd + 1)
  if (elemStart === -1) throw new Error(`пустой слайс ${name}`)
  const elemEnd = matchBraces(src, elemStart)
  const body = src.slice(elemStart + 1, elemEnd)

  const out = []
  let i = 0
  while (i < body.length) {
    if (body[i] === '{') {
      const end = matchBraces(body, i)
      out.push(parseValues(body.slice(i + 1, end)))
      i = end + 1
    } else {
      i++
    }
  }
  return out
}

// --- SQL -------------------------------------------------------------------

const q = (s) => String(s).replace(/'/g, "''")

const services = sliceElements('services')
const prices = sliceElements('prices')
const posts = sliceElements('posts')

if (services.length !== 4) throw new Error(`ожидалось 4 услуги, найдено ${services.length}`)
if (prices.length !== 12) throw new Error(`ожидалось 12 цен, найдено ${prices.length}`)
if (posts.length !== 14) throw new Error(`ожидалось 14 статей, найдено ${posts.length}`)

const lines = []
lines.push('-- Сид-данные, перенесённые из backend/internal/database/seed.go.')
lines.push('-- Генерируется скриптом worker/tools/extract-seed.mjs — не редактировать вручную.')
lines.push('')

for (const [name, type, description, priceFrom] of services) {
  lines.push(
    `INSERT INTO services (name, type, description, price_from) VALUES ('${q(name)}', '${q(type)}', '${q(description)}', ${priceFrom});`
  )
}
lines.push('')

for (const [serviceType, region, durationDays, price] of prices) {
  lines.push(
    `INSERT INTO price_config (service_type, region, duration_days, price) VALUES ('${q(serviceType)}', '${q(region)}', ${durationDays}, ${price}) ON CONFLICT (service_type, region, duration_days) DO NOTHING;`
  )
}
lines.push('')

// Как в seed.go: published_at = сейчас − (i+1) часов, список отдаётся DESC.
posts.forEach(([slug, title, excerpt, content, tag, readingTime], i) => {
  const hours = i + 1
  lines.push(
    `INSERT INTO posts (slug, title, excerpt, content, tag, reading_time, published_at) VALUES ('${q(slug)}', '${q(title)}', '${q(excerpt)}', '${q(content)}', '${q(tag)}', ${readingTime}, strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-${hours} hours')) ON CONFLICT (slug) DO NOTHING;`
  )
  lines.push('')
})

fs.writeFileSync(outFile, lines.join('\n') + '\n', 'utf8')
console.log(`OK: ${services.length} услуг, ${prices.length} цен, ${posts.length} статей -> ${outFile}`)
