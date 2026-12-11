import { useEffect, useState, FormEvent } from "react"
import { motion } from "framer-motion"
import { Link, useLocation } from "react-router-dom"
import { Search, PackageCheck, CircleDashed, CheckCircle2, AlertCircle } from "lucide-react"
import { trackApplication, TrackResponse } from "../services/api"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"

/** Этапы — те же, что в админке (STAGE_LABELS) */
const stages = [
  {
    label: "Заявка получена",
    desc: "Мы увидели вашу заявку и свяжемся в рабочее время.",
  },
  {
    label: "Связались",
    desc: "Специалист уточнил детали и ответил на вопросы.",
  },
  {
    label: "Документы собраны",
    desc: "Проверили комплектность документов до подачи.",
  },
  {
    label: "Подано в ГУВМ",
    desc: "Заявление передано в уполномоченный орган. Ожидаем решения по регламенту.",
  },
  {
    label: "Готово",
    desc: "Процесс завершён. Если есть вопросы — свяжитесь с нами.",
  },
]

export default function Track() {
  const location = useLocation()
  const queryToken = location.hash.slice(1)
  const [token, setToken] = useState("")
  const [loading, setLoading] = useState(false)
  const [track, setTrack] = useState<TrackResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!queryToken) return

    setToken(queryToken)
    setError(null)
    setTrack(null)

    let active = true
    setLoading(true)
    trackApplication(queryToken)
      .then((res) => {
        if (active) setTrack(res.data)
      })
      .catch(() => {
        if (active) setError("Ссылка недействительна или заявка не найдена.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [queryToken])

  const search = async (e: FormEvent) => {
    e.preventDefault()
    const enteredToken = token.trim().replace(/^#/, "")
    if (!enteredToken) return
    setLoading(true)
    setError(null)
    setTrack(null)
    try {
      const res = await trackApplication(enteredToken)
      setTrack(res.data)
    } catch {
      setError("Ссылка недействительна или заявка не найдена.")
    } finally {
      setLoading(false)
    }
  }

  const stageIndex = track ? Math.max(0, Math.min(stages.length - 1, track.stage)) : -1

  return (
    <div className="bg-canvas min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Трекер заявки" }]} />

        <div className="grid lg:grid-cols-12 gap-10 mt-8">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
                Трекер
              </span>
              <h1 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.02] text-ink">
                <SplitText text="Проверьте этап обращения" stagger={0.012} />
              </h1>
              <p className="mt-5 text-ink-500 leading-relaxed max-w-md">
                Откройте персональную ссылку из ответа после отправки заявки
                или вставьте сюда её секретный код.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-8">
              <form onSubmit={search} className="form-panel p-5 sm:p-6">
                <label htmlFor="track-token" className="form-label">
                  Секретный код отслеживания
                </label>
                <div className="flex gap-2">
                  <input
                    id="track-token"
                    type="text"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Код из персональной ссылки"
                    autoComplete="off"
                    className="form-input min-w-0 flex-1"
                  />
                  <button
                    type="submit"
                    disabled={loading || !token.trim()}
                    className="btn-primary px-5 shrink-0 disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <span>{loading ? "…" : "Найти"}</span>
                    <Search className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {error && (
                  <p className="mt-4 flex items-start gap-2 text-sm text-red-700" role="alert">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    {error}
                  </p>
                )}

                <p className="mt-4 text-[11px] text-muted leading-relaxed">
                  Номер заявки сам по себе не открывает её статус. Если
                  персональная ссылка утеряна, свяжитесь с нами для помощи.
                </p>
              </form>
            </Reveal>

            <Reveal delay={0.25} className="mt-8 relative overflow-hidden rounded-2xl border border-line bg-line/40 aspect-[16/10]">
              <img
                src="/img/documents.jpg"
                alt="Подача документов"
                width={1600}
                height={1067}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover photo-warm"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              {track ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 0.72, 0.2, 1] }}
                  className="bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-card"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-line">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted block mb-2">
                        Заявка № {track.id}
                      </span>
                      <div className="font-display font-semibold text-2xl text-ink">
                        {stages[stageIndex].label}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                      этап {stageIndex + 1} из {stages.length}
                    </span>
                  </div>

                  <p className="mt-5 text-ink-500 leading-relaxed">
                    {stages[stageIndex].desc}
                  </p>

                  {/* Таймлайн этапов */}
                  <ol className="mt-8">
                    {stages.map((s, i) => {
                      const done = i <= stageIndex
                      const current = i === stageIndex
                      return (
                        <li key={s.label} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <span
                              className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                done ? "bg-ink border-ink text-white" : "bg-canvas border-line text-muted"
                              }`}
                              aria-hidden="true"
                            >
                              {done ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                <CircleDashed className="w-4 h-4" />
                              )}
                            </span>
                            {i < stages.length - 1 && (
                              <span
                                className={`w-px flex-1 min-h-[28px] ${done ? "bg-ink" : "bg-line"}`}
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <div className={`pb-6 ${current ? "" : "opacity-70"}`}>
                            <div className={`text-sm font-medium ${done ? "text-ink" : "text-muted"}`}>
                              {s.label}
                            </div>
                            {current && (
                              <div className="text-sm text-ink-500 mt-1 leading-relaxed">{s.desc}</div>
                            )}
                          </div>
                        </li>
                      )
                    })}
                  </ol>

                  <div className="pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-muted">
                      Создано: {new Date(track.created_at).toLocaleString("ru-RU")}
                    </span>
                    <Link to="/contacts" className="text-sm font-medium text-ink hover:text-accent transition-colors">
                      Связаться с нами →
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-surface border border-dashed border-line-strong rounded-2xl p-8 sm:p-12 text-center min-h-[320px] flex flex-col items-center justify-center">
                  <PackageCheck className="w-10 h-10 text-line-strong mb-5" aria-hidden="true" />
                  <div className="font-display font-semibold text-xl text-ink mb-2">
                    Откройте ссылку отслеживания
                  </div>
                  <p className="text-sm text-ink-500 max-w-sm leading-relaxed">
                    Только персональная ссылка даёт доступ к этапу и дате
                    создания заявки.
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}
