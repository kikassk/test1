import axios from 'axios'

const API_BASE = (import.meta as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || ''

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface Service {
  id: number
  name: string
  type: string
  description: string
  price_from: number
  duration_days?: number
  created_at: string
}

export interface ApplicationRequest {
  full_name: string
  phone: string
  email?: string
  service_type: string
  region?: string
  duration_days?: number
  message?: string
  consent: boolean
  /** honeypot: скрытое поле, людьми не заполняется */
  website?: string
  /** Откуда пришёл лид (header, hero, footer…) */
  source?: string
  /** Сколько человек оформляется */
  people_count?: number
  /** Выбранная группа: 1 / 2 / 3-4 / 5+ */
  people_group?: PeopleGroup
}

export type PeopleGroup = '1' | '2' | '3-4' | '5+'

export interface CalculateRequest {
  service_type: string
  region: string
  duration_days: number
  people_count?: number
  people_group?: PeopleGroup
}

export interface CalculateResponse {
  price: number
  total_price: number
  people_count: number
  people_group: PeopleGroup
  discount_percent: number
  region: string
  message: string
  /** true — цена ориентировочная («от»), точной строки в прайсе нет */
  from?: boolean
}

export interface ApplicationResponse {
  id: number
  status: string
  message: string
  created_at: string
  tracking_token?: string
}

export interface HealthResponse {
  status: string
}

export interface TrackResponse {
  id: number
  stage: number
  created_at: string
}

export interface PostListItem {
  id: number
  slug: string
  title: string
  excerpt: string
  tag: string
  reading_time: number
  published_at: string
}

export interface Post extends PostListItem {
  content: string
}

export interface PayDemoResponse {
  payment_id: string
  status: string
  amount: number
  method: string
}

export interface Application {
  id: number
  full_name: string
  phone: string
  email?: string
  service_type: string
  region?: string
  duration_days?: number
  message?: string
  status: 'new' | 'in_progress' | 'done'
  stage: number
  /** Источник лида (header, hero, quiz…) */
  source?: string
  /** Сколько человек оформлялось */
  people_count?: number
  /** Выбранная группа участников */
  people_group?: PeopleGroup
  created_at: string
}

export interface ApplicationsListResponse {
  items: Application[]
  total: number
  page: number
  limit: number
}

export const getServices = () => api.get<Service[]>('/api/services')

export const calculatePrice = (data: CalculateRequest) =>
  api.post<CalculateResponse>('/api/calculate', data)

export const submitApplication = (data: ApplicationRequest) =>
  api.post<ApplicationResponse>('/api/application', data)

export const healthCheck = () => api.get<HealthResponse>('/api/health')

export const trackApplication = (token: string) =>
  api.get<TrackResponse>('/api/track', { headers: { 'X-Tracking-Token': token } })

export const getBlog = () => api.get<PostListItem[]>('/api/blog')

export const getPost = (slug: string) => api.get<Post>(`/api/blog/${slug}`)

export const payDemo = (application_id: number, method: 'card' | 'sbp') =>
  api.post<PayDemoResponse>('/api/pay/demo', { application_id, method })

// --- Admin API ---

const adminHeaders = (token: string) => ({ headers: { 'X-Admin-Token': token } })

export const adminListApplications = (token: string, params?: { status?: string; q?: string; page?: number }) =>
  api.get<ApplicationsListResponse>('/api/admin/applications', { ...adminHeaders(token), params })

export const adminUpdateStatus = (token: string, id: number, status: string) =>
  api.patch(`/api/admin/applications/${id}/status`, { status }, adminHeaders(token))

export const adminUpdateStage = (token: string, id: number, stage: number) =>
  api.patch(`/api/admin/applications/${id}/stage`, { stage }, adminHeaders(token))

// --- Integrations API ---

export type Integrations = {
  telegram_token: string
  telegram_chat_id: string
  whatsapp_number: string
  telegram_configured: boolean
  whatsapp_configured: boolean
}

export const adminGetIntegrations = (token: string) =>
  api.get<Integrations>('/api/admin/integrations', adminHeaders(token))

export const adminUpdateIntegrations = (
  token: string,
  data: Pick<Integrations, 'telegram_token' | 'telegram_chat_id' | 'whatsapp_number'>
) => api.put('/api/admin/integrations', data, adminHeaders(token))

export const adminTestIntegrations = (token: string) =>
  api.post<{ ok: boolean; mode: string; detail: string }>(
    '/api/admin/integrations/test',
    {},
    adminHeaders(token)
  )
