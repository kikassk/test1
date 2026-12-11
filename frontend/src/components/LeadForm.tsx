import { useState, FormEvent, useId } from "react"
import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Phone, Check, Sparkles } from "lucide-react"
import { submitApplication, ApplicationRequest } from "../services/api"
import { PeopleGroup, peopleGroupMinimumCount } from "./PeopleSelector"

export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^8/, "7").replace(/^([^7])/, "7$1")
  const d = digits.slice(0, 11)
  if (d.length <= 1) return d.length ? "+7" : ""
  let out = "+7"
  if (d.length > 1) out += " (" + d.slice(1, 4)
  if (d.length >= 5) out += ") " + d.slice(4, 7)
  if (d.length >= 8) out += "-" + d.slice(7, 9)
  if (d.length >= 10) out += "-" + d.slice(9, 11)
  return out
}

type LeadFormProps = {
  /** Источник лида для аналитики (data-lead) */
  source?: string
  /** Количество участников семейной заявки */
  peopleCount?: number
  /** Диапазон участников семейной заявки */
  peopleGroup?: PeopleGroup
  serviceType?: "temporary" | "permanent"
  region?: string
  /** Компактный вид для карточек/модалки */
  compact?: boolean
  /** Форма встраивается в уже оформленную панель */
  embedded?: boolean
  /** Заголовок; null — скрыть */
  title?: string | null
  className?: string
}

/**
 * Лид-форма по образцу референса: телефон + согласие 152-ФЗ,
 * honeypot-поле, кнопка disabled до валидации, экран успеха,
 * fallback на телефон при ошибке отправки.
 */
export function LeadForm({
  source = "form",
  peopleCount,
  peopleGroup,
  serviceType = "temporary",
  region = "Москва",
  compact = false,
  embedded = false,
  title = "Оставить заявку",
  className = "",
}: LeadFormProps) {
  const uid = useId()
  const reduceMotion = useReducedMotion()
  const [phone, setPhone] = useState("")
  const [name, setName] = useState("")
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [applicationId, setApplicationId] = useState<number | null>(null)
  const [trackingToken, setTrackingToken] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const phoneValid = phone.replace(/\D/g, "").length === 11
  const canSubmit = phoneValid && consent && !loading

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setError(null)
    setLoading(true)
    const payload: ApplicationRequest = {
      full_name: name.trim() || "Не указано",
      phone: phone.replace(/[^\d+]/g, ""),
      service_type: serviceType,
      region,
      message: `Источник: ${source}`,
      consent: true,
      source,
      people_count: peopleGroup ? peopleGroupMinimumCount(peopleGroup) : peopleCount,
      people_group: peopleGroup,
      // honeypot: людьми не заполняется, бэкенд отклоняет непустое поле
      website: honeypot,
    }
    try {
      const response = await submitApplication(payload)
      setApplicationId(response.data.id)
      setTrackingToken(response.data.tracking_token ?? null)
      setSuccess(true)
    } catch (err: unknown) {
      const e2 = err as { response?: { data?: { error?: string } } }
      setError(e2.response?.data?.error || "Не получилось отправить заявку.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 0.72, 0.2, 1] }}
        className={`${embedded ? "border-0 bg-transparent p-0 shadow-none" : "form-panel p-7"} ${className}`}
        role="status"
        aria-live="polite"
      >
        <motion.div
          initial={reduceMotion ? false : { scale: 0.6, rotate: -18 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 14 }}
          className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10"
        >
          <span className="absolute inset-0 rounded-full border border-accent/40 animate-ping" aria-hidden="true" />
          <Check className="relative w-5 h-5 text-accent" aria-hidden="true" />
        </motion.div>
        <h3 className="mb-2 font-display text-2xl font-semibold text-ink">Заявка отправлена</h3>
        <p className="text-sm text-ink-500 leading-relaxed">
          Свяжемся с вами в рабочее время по указанному номеру.
        </p>
        {applicationId !== null && applicationId > 0 && trackingToken && (
          <div className="mt-4 rounded-xl border border-line bg-canvas p-4">
            <p className="text-sm font-medium text-ink">Номер заявки: № {applicationId}</p>
            <a
              href={`/track#${encodeURIComponent(trackingToken)}`}
              className="mt-2 inline-flex text-sm font-semibold text-accent underline underline-offset-2 hover:text-accent-hover"
            >
              Проверить этап заявки
            </a>
          </div>
        )}
        <p className="text-xs text-muted mt-4 leading-relaxed">
          Заявка не гарантирует принятие решения государственным органом.
        </p>
      </motion.div>
    )
  }

  const fieldCls = "form-input"
  const panelClass = embedded ? "border-0 bg-transparent p-0 shadow-none" : "form-panel p-6 sm:p-7"

  return (
    <form
      onSubmit={submit}
      data-lead-form={source}
      className={`${panelClass} ${className}`}
      noValidate
    >
      {!embedded && (
        <span className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full border border-accent/15" aria-hidden="true" />
      )}
      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              На связи
            </span>
            {title && <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h3>}
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
              Оставьте контакты — спокойно разберёмся в ситуации и подскажем следующий шаг.
            </p>
          </div>
          <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white/40 font-display text-sm text-accent sm:flex">
            01
          </span>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 rounded-2xl border border-red-200 bg-red-50/80 p-3.5 text-sm text-red-700"
            role="alert"
          >
            {error}{" "}
            <a href="tel:+74950000000" className="inline-flex items-center gap-1 font-medium underline">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" /> +7 (495) 000-00-00
            </a>
          </motion.div>
        )}

        <motion.div
          initial={reduceMotion ? "show" : "hidden"}
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
          }}
          className="space-y-4"
        >
          {!compact && (
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
              <label htmlFor={`${uid}-name`} className="form-label">Ваше имя</label>
              <input
                id={`${uid}-name`}
                type="text"
                className={fieldCls}
                placeholder="Как к вам обращаться"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={255}
                autoComplete="name"
              />
            </motion.div>
          )}

          <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
            <label htmlFor={`${uid}-phone`} className="form-label">Телефон для связи</label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-accent/75" aria-hidden="true" />
              <input
                id={`${uid}-phone`}
                type="tel"
                className={`${fieldCls} pr-12 pl-11`}
                placeholder="+7 (___) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                required
                inputMode="tel"
                autoComplete="tel"
                aria-invalid={phone.length > 0 && !phoneValid}
              />
              {/* Живое кольцо заполненности номера */}
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 26 26" className="-rotate-90">
                  <circle cx="13" cy="13" r="10.5" fill="none" strokeWidth="2.5" className="stroke-line" />
                  <motion.circle
                    cx="13"
                    cy="13"
                    r="10.5"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={phoneValid ? "stroke-emerald-500" : "stroke-accent"}
                    strokeDasharray={66}
                    animate={{ strokeDashoffset: 66 - (Math.min(phone.replace(/\D/g, "").length, 11) / 11) * 66 }}
                    transition={{ duration: 0.35, ease: [0.22, 0.72, 0.2, 1] }}
                  />
                </svg>
              </span>
            </div>
          </motion.div>

          {/* honeypot: скрыто от людей, заполняется ботами */}
          <input
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            name="website"
          />

          <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="flex items-start gap-3 rounded-2xl border border-line/70 bg-white/30 p-3.5">
            <input
              id={`${uid}-consent`}
              type="checkbox"
              className="form-checkbox mt-0.5"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
            />
            <label htmlFor={`${uid}-consent`} className="cursor-pointer text-xs leading-relaxed text-ink-500">
              Согласен на обработку персональных данных по{" "}
              <Link to="/consent" className="font-medium text-accent underline underline-offset-2 hover:text-accent-hover" target="_blank" rel="noopener noreferrer">
                Согласию
              </Link>{" "}
              и{" "}
              <Link to="/privacy" className="font-medium text-accent underline underline-offset-2 hover:text-accent-hover" target="_blank" rel="noopener noreferrer">
                Политике конфиденциальности
              </Link>{" "}
              (152-ФЗ).
            </label>
          </motion.div>

          <motion.button
            type="submit"
            disabled={!canSubmit}
            whileHover={canSubmit && !reduceMotion ? { y: -2 } : undefined}
            whileTap={canSubmit && !reduceMotion ? { scale: 0.985 } : undefined}
            className="btn-primary w-full disabled:pointer-events-none disabled:opacity-40"
            data-lead={source}
          >
            <span>{loading ? "Отправка…" : "Оставить заявку"}</span>
            <motion.span whileHover={reduceMotion ? undefined : { x: 3, y: -2 }} transition={{ duration: 0.2 }}>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>

      <noscript>
        <p className="text-xs text-muted mt-3">
          Позвоните нам: <a href="tel:+74950000000">+7 (495) 000-00-00</a>
        </p>
      </noscript>
    </form>
  )
}
