// Точка входа Worker'а: CORS, маршрутизация, диспетчеризация.

import { Env, fail } from './lib'
import * as adm from './admin'
import * as pub from './public'

type Ctx = {
  request: Request
  url: URL
  env: Env
  params: Record<string, string>
  body: unknown
  waitUntil: (promise: Promise<unknown>) => void
}

type Handler = (c: Ctx) => Promise<Response> | Response

type Route = {
  method: string
  pattern: string
  admin?: boolean
  handler: Handler
}

function ip(c: Ctx): string {
  return c.request.headers.get('CF-Connecting-IP') ?? 'unknown'
}

const routes: Route[] = [
  // Публичные
  { method: 'GET', pattern: '/api/health', handler: () => pub.health() },
  { method: 'GET', pattern: '/api/services', handler: (c) => pub.getServices(c.env) },
  { method: 'POST', pattern: '/api/calculate', handler: (c) => pub.calculate(c.env, c.body) },
  {
    method: 'POST',
    pattern: '/api/application',
    handler: (c) => pub.createApplication(c.env, c.body, ip(c), c.waitUntil),
  },
  { method: 'GET', pattern: '/api/track', handler: (c) => pub.track(c.env, c.request) },
  { method: 'GET', pattern: '/api/blog', handler: (c) => pub.getBlog(c.env) },
  {
    method: 'GET',
    pattern: '/api/blog/:slug',
    handler: (c) => pub.getPost(c.env, c.params.slug ?? ''),
  },
  { method: 'POST', pattern: '/api/pay/demo', handler: (c) => pub.payDemo(c.env, c.body, ip(c)) },

  // Админские (за X-Admin-Token)
  {
    method: 'GET',
    pattern: '/api/admin/applications',
    admin: true,
    handler: (c) => adm.listApplications(c.env, c.url),
  },
  {
    method: 'PATCH',
    pattern: '/api/admin/applications/:id/status',
    admin: true,
    handler: (c) => adm.updateStatus(c.env, c.params.id ?? '', c.body),
  },
  {
    method: 'PATCH',
    pattern: '/api/admin/applications/:id/stage',
    admin: true,
    handler: (c) => adm.updateStage(c.env, c.params.id ?? '', c.body),
  },
  {
    method: 'GET',
    pattern: '/api/admin/integrations',
    admin: true,
    handler: (c) => adm.getIntegrations(c.env),
  },
  {
    method: 'PUT',
    pattern: '/api/admin/integrations',
    admin: true,
    handler: (c) => adm.updateIntegrations(c.env, c.body),
  },
  {
    method: 'POST',
    pattern: '/api/admin/integrations/test',
    admin: true,
    handler: (c) => adm.testIntegrations(c.env),
  },
]

/** Сопоставление шаблона `/api/blog/:slug` с путём запроса. */
function match(pattern: string, pathname: string): Record<string, string> | null {
  const patternParts = pattern.split('/').filter(Boolean)
  const pathParts = pathname.split('/').filter(Boolean)
  if (patternParts.length !== pathParts.length) return null

  const params: Record<string, string> = {}
  for (let i = 0; i < patternParts.length; i++) {
    const expected = patternParts[i]
    const actual = pathParts[i]
    if (expected.startsWith(':')) {
      params[expected.slice(1)] = decodeURIComponent(actual)
    } else if (expected !== actual) {
      return null
    }
  }
  return params
}

function allowedOrigins(env: Env): string[] {
  return (env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

function corsHeadersFor(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin')
  if (!origin || !allowedOrigins(env).includes(origin)) return {}
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, OPTIONS',
    'Access-Control-Allow-Headers':
      'Origin, Content-Type, Accept, Authorization, X-Admin-Token, X-Tracking-Token',
    'Access-Control-Max-Age': '43200',
    Vary: 'Origin',
  }
}

function withCors(response: Response, headers: Record<string, string>): Response {
  if (Object.keys(headers).length === 0) return response
  const merged = new Headers(response.headers)
  for (const [key, value] of Object.entries(headers)) merged.set(key, value)
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: merged,
  })
}

async function handle(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const corsHeaders = corsHeadersFor(request, env)

  if (request.method === 'OPTIONS') {
    const allowed = Object.keys(corsHeaders).length > 0
    return new Response(null, { status: allowed ? 204 : 403, headers: corsHeaders })
  }

  const url = new URL(request.url)

  for (const route of routes) {
    if (route.method !== request.method) continue
    const params = match(route.pattern, url.pathname)
    if (!params) continue

    if (route.admin) {
      const denied = await adm.adminAuth(env, request)
      if (denied) return withCors(denied, corsHeaders)
    }

    let body: unknown = null
    if (request.method === 'POST' || request.method === 'PUT' || request.method === 'PATCH') {
      body = await request.json().catch(() => null)
    }

    const c: Ctx = {
      request,
      url,
      env,
      params,
      body,
      waitUntil: (promise) => ctx.waitUntil(Promise.resolve(promise).catch(() => undefined)),
    }

    const response = await route.handler(c)
    return withCors(response, corsHeaders)
  }

  return withCors(fail(404, 'Not found'), corsHeaders)
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    return handle(request, env, ctx)
  },
}
