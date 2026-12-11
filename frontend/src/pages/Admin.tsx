import { useState, useEffect, useCallback, FormEvent, useRef } from "react"
import { motion } from "framer-motion"
import { Lock, Search, RefreshCw, LogOut, Route } from "lucide-react"
import {
  adminListApplications,
  adminUpdateStatus,
  adminUpdateStage,
  Application,
} from "../services/api"
import { Integrations } from "../components/admin/Integrations"

const STATUS_LABELS: Record<Application["status"], string> = {
  new: "Новая",
  in_progress: "В работе",
  done: "Завершена",
}

const STATUS_STYLES: Record<Application["status"], string> = {
  new: "bg-amber-50 text-amber-800 border-amber-200",
  in_progress: "bg-orange-50 text-orange-800 border-orange-200",
  done: "bg-accent/10 text-accent border-accent/30",
}

const STAGE_LABELS = [
  "Заявка получена",
  "Связались",
  "Документы собраны",
  "Подано в ГУВМ",
  "Готово",
]

const TOKEN_KEY = "admin_token"

function peopleCountLabel(app: Application): string {
  switch (app.people_group) {
    case "1":
      return ""
    case "2":
      return "2 участника"
    case "3-4":
      return "3–4 участника"
    case "5+":
      return "5+ участников"
    default:
      if ((app.people_count ?? 1) >= 5) return "5+ участников"
      if ((app.people_count ?? 1) >= 3) return "3–4 участника"
      return (app.people_count ?? 1) === 2 ? "2 участника" : ""
  }
}

export default function Admin() {
  const [token, setToken] = useState<string>(() => localStorage.getItem(TOKEN_KEY) || "")
  const [inputToken, setInputToken] = useState("")
  const [items, setItems] = useState<Application[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState<"leads" | "integrations">("leads")
  const limit = 50

  // Debounce поиска: запрос уходит через 350 мс после ввода
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const firstSearch = useRef(true)
  const loadSeq = useRef(0)
  useEffect(() => {
    if (firstSearch.current) {
      firstSearch.current = false
      return
    }
    const t = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 350)
    return () => clearTimeout(t)
  }, [search])

  const load = useCallback(async () => {
    if (!token) return
    // Защита от гонки: устаревший ответ не должен перекрыть свежий
    const seq = ++loadSeq.current
    setLoading(true)
    setError(null)
    try {
      const res = await adminListApplications(token, {
        status: statusFilter || undefined,
        q: debouncedSearch || undefined,
        page,
      })
      if (seq !== loadSeq.current) return
      setItems(res.data.items)
      setTotal(res.data.total)
    } catch (err: unknown) {
      if (seq !== loadSeq.current) return
      const e = err as { response?: { status?: number } }
      if (e.response?.status === 401) {
        localStorage.removeItem(TOKEN_KEY)
        setToken("")
        setError("Неверный токен")
      } else if (e.response?.status === 503) {
        setError("Админ-API отключён: задайте ADMIN_TOKEN в окружении сервера")
      } else {
        setError("Не удалось загрузить заявки")
      }
    } finally {
      if (seq === loadSeq.current) setLoading(false)
    }
  }, [token, statusFilter, debouncedSearch, page])

  useEffect(() => {
    load()
  }, [load])

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    const t = inputToken.trim()
    if (!t) return
    localStorage.setItem(TOKEN_KEY, t)
    setToken(t)
    setInputToken("")
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setToken("")
    setItems([])
  }

  const changeStatus = async (id: number, status: Application["status"]) => {
    try {
      await adminUpdateStatus(token, id, status)
      setItems((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
    } catch {
      setError("Не удалось изменить статус")
    }
  }

  const changeStage = async (id: number, stage: number) => {
    try {
      await adminUpdateStage(token, id, stage)
      setItems((prev) => prev.map((a) => (a.id === id ? { ...a, stage } : a)))
    } catch {
      setError("Не удалось изменить этап")
    }
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center px-4 pt-32 pb-24">
        <motion.form
          onSubmit={handleLogin}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.72, 0.2, 1] }}
          className="w-full max-w-sm bg-surface border border-line rounded-2xl p-8 shadow-card"
        >
          <div className="w-12 h-12 bg-canvas border border-line rounded-xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-accent" aria-hidden="true" />
          </div>
          <h1 className="font-display font-semibold text-2xl text-ink text-center mb-2">
            Админ-панель
          </h1>
          <p className="text-sm text-ink-500 text-center mb-6">
            Введите токен доступа (ADMIN_TOKEN)
          </p>
          <input
            type="password"
            value={inputToken}
            onChange={(e) => setInputToken(e.target.value)}
            placeholder="Токен доступа"
            className="w-full px-4 py-3 bg-canvas border border-line rounded-xl text-ink placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent outline-none mb-4 text-sm"
            autoFocus
          />
          {error && <p className="text-red-700 text-sm mb-4" role="alert">{error}</p>}
          <button type="submit" className="w-full btn-primary py-3">
            <span>Войти</span>
          </button>
        </motion.form>
      </div>
    )
  }

  const pages = Math.max(1, Math.ceil(total / limit))

  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
              Админ
            </span>
            <h1 className="font-display font-semibold text-3xl text-ink mt-1">
              {tab === "leads" ? "Заявки" : "Интеграции"}
            </h1>
            {tab === "leads" && (
              <p className="text-muted text-sm mt-1 tabular-nums">
                Всего: {total} · Страница {page} из {pages}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {tab === "leads" && (
              <button
                onClick={load}
                className="flex items-center gap-2 px-4 py-2.5 bg-surface border border-line rounded-xl text-ink-500 hover:border-line-strong hover:text-ink transition-colors text-sm"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
                Обновить
              </button>
            )}
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2.5 bg-surface border border-line rounded-xl text-ink-500 hover:border-red-300 hover:text-red-700 transition-colors text-sm"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Выйти
            </button>
          </div>
        </div>

        <div className="flex gap-1 mb-6 p-1 bg-surface border border-line rounded-xl w-fit">
          {([
            { key: "leads", label: "Заявки" },
            { key: "integrations", label: "Интеграции" },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 text-sm rounded transition-colors ${
                tab === t.key
                  ? "bg-ink text-white"
                  : "text-ink-500 hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "integrations" ? (
          <Integrations token={token} />
        ) : (
          <>
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск по ФИО, телефону, email"
              aria-label="Поиск по заявкам"
              className="w-full pl-10 pr-4 py-2.5 bg-surface border border-line rounded-xl text-ink placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setPage(1)
            }}
            aria-label="Фильтр по статусу"
            className="px-4 py-2.5 bg-surface border border-line rounded-xl text-ink focus:border-accent outline-none text-sm"
          >
            <option value="">Все статусы</option>
            <option value="new">Новые</option>
            <option value="in_progress">В работе</option>
            <option value="done">Завершённые</option>
          </select>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm" role="alert">
            {error}
          </div>
        )}

        {loading && items.length === 0 ? (
          <div className="text-center py-16 text-muted" role="status">Загрузка...</div>
        ) : items.length === 0 ? (
          <div className="text-center py-16 text-muted bg-surface border border-dashed border-line-strong rounded-2xl">
            Заявок не найдено
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((app) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 0.72, 0.2, 1] }}
                className="bg-surface border border-line rounded-2xl p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-display font-semibold text-ink">{app.full_name}</h3>
                      <span
                        className={`text-xs px-2.5 py-1 rounded border ${
                          STATUS_STYLES[app.status] ?? STATUS_STYLES.new
                        }`}
                      >
                        {STATUS_LABELS[app.status] ?? app.status}
                      </span>
                      <span className="text-xs text-muted tabular-nums">#{app.id}</span>
                    </div>
                    <div className="text-sm text-ink-500 space-y-1">
                      <p>
                        📞 <a href={`tel:${app.phone}`} className="hover:text-accent">{app.phone}</a>
                        {app.email && (
                          <> · ✉️ <a href={`mailto:${app.email}`} className="hover:text-accent">{app.email}</a></>
                        )}
                      </p>
                      <p>
                        {app.service_type === "permanent"
                          ? "Постоянная"
                          : app.service_type === "migration"
                            ? "Миграционный учёт"
                            : "Временная"}{" "}
                        регистрация
                        {app.region ? ` · ${app.region}` : ""}
                        {app.duration_days ? ` · ${app.duration_days} дн.` : ""}
                        {peopleCountLabel(app) ? ` · ${peopleCountLabel(app)}` : ""}
                      </p>
                      {app.message && <p className="text-muted italic">💬 {app.message}</p>}
                      <p className="text-muted text-xs tabular-nums">
                        {new Date(app.created_at).toLocaleString("ru-RU")}
                      </p>
                    </div>

                    {/* Этап для публичного трекера */}
                    <div className="mt-4 pt-4 border-t border-line">
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <Route className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                          Этап трекера (виден клиенту)
                        </span>
                        <span className="text-[10px] font-medium text-accent">
                          {STAGE_LABELS[app.stage] ?? STAGE_LABELS[0]}
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        {STAGE_LABELS.map((label, i) => (
                          <button
                            key={label}
                            onClick={() => changeStage(app.id, i)}
                            title={label}
                            aria-label={`Установить этап: ${label}`}
                            className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${
                              i <= app.stage
                                ? "bg-accent hover:bg-accent-hover"
                                : "bg-line hover:bg-line-strong"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <select
                    value={app.status}
                    onChange={(e) =>
                      changeStatus(app.id, e.target.value as Application["status"])
                    }
                    aria-label={`Статус заявки ${app.id}`}
                    className="px-3 py-2 bg-canvas border border-line rounded-xl text-sm text-ink focus:border-accent outline-none shrink-0"
                  >
                    <option value="new">Новая</option>
                    <option value="in_progress">В работе</option>
                    <option value="done">Завершена</option>
                  </select>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {pages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-4 py-2 bg-surface border border-line rounded-xl text-ink-500 disabled:opacity-40 text-sm hover:border-line-strong transition-colors"
            >
              ← Назад
            </button>
            <span className="text-muted text-sm tabular-nums">
              {page} / {pages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={page >= pages}
              className="px-4 py-2 bg-surface border border-line rounded-xl text-ink-500 disabled:opacity-40 text-sm hover:border-line-strong transition-colors"
            >
              Вперёд →
            </button>
          </div>
        )}
          </>
        )}
      </div>
    </div>
  )
}
