import { useState, useEffect, FormEvent } from "react"
import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import {
  IconUser,
  IconPhone,
  IconCheck,
  IconArrowRight,
  IconCelebrate,
} from "../components/icons"
import {
  calculatePrice,
  submitApplication,
  CalculateRequest,
} from "../services/api"
import { Reveal, CountUp } from "../anim/motion"
import { PeopleGroup, peopleGroupMinimumCount, PeopleSelector } from "../components/PeopleSelector"
import { Breadcrumbs } from "../components/Breadcrumbs"

function formatPhone(raw: string): string {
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

const inputCls = "form-input pl-11"
const labelCls = "form-label"

/**
 * Страница «Расчёт стоимости» — простая форма как на образце:
 * количество человек + контактные данные + согласие. Без многошагового квиза.
 */
export default function Order() {
  const reduceMotion = useReducedMotion()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resultId, setResultId] = useState<number | null>(null)
  const [resultToken, setResultToken] = useState<string | null>(null)

  const [people, setPeople] = useState<PeopleGroup>("1")
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [consent, setConsent] = useState(false)

  // Живой расчёт: 100 000 ₽ за человека, скидка 20% для семьи (2+)
  const [totalPrice, setTotalPrice] = useState<number | null>(null)
  const [discountPercent, setDiscountPercent] = useState(0)
  const [priceFrom, setPriceFrom] = useState(false)
  const [priceLoading, setPriceLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    setPriceLoading(true)
    const payload: CalculateRequest = {
      service_type: "permanent",
      region: "Москва",
      duration_days: 0,
      people_group: people,
    }
    const t = setTimeout(() => {
      calculatePrice(payload)
        .then((res) => {
          if (!cancelled) {
            setTotalPrice(res.data.total_price)
            setDiscountPercent(res.data.discount_percent)
            setPriceFrom(!!res.data.from)
          }
        })
        .catch(() => {
          if (!cancelled) {
            setTotalPrice(null)
            setDiscountPercent(0)
            setPriceFrom(false)
          }
        })
        .finally(() => {
          if (!cancelled) setPriceLoading(false)
        })
    }, 250)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [people])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (fullName.trim().length < 2) {
      setError("Укажите ФИО")
      return
    }
    if (phone.replace(/\D/g, "").length !== 11) {
      setError("Введите корректный номер телефона")
      return
    }
    if (!consent) {
      setError("Необходимо согласие на обработку персональных данных")
      return
    }

    setLoading(true)
    try {
      const res = await submitApplication({
        full_name: fullName.trim(),
        phone: phone.replace(/[^\d+]/g, ""),
        service_type: "permanent",
        region: "Москва",
        message: `Расчёт стоимости · ${peopleGroupMinimumCount(people)} чел.`,
        consent: true,
        source: "calculator",
        people_count: peopleGroupMinimumCount(people),
        people_group: people,
      })
      setResultId(res.data.id)
      setResultToken(res.data.tracking_token ?? null)
    } catch (err: unknown) {
      const e2 = err as { response?: { data?: { error?: string } } }
      setError(e2.response?.data?.error || "Не удалось отправить заявку. Попробуйте позже.")
    } finally {
      setLoading(false)
    }
  }

  /* ── Экран успеха ── */
  if (resultId !== null) {
    return (
      <div className="relative min-h-screen bg-canvas flex items-center justify-center px-5 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          className="relative z-10 w-full max-w-lg bg-surface border border-line rounded-2xl p-8 sm:p-10 text-center shadow-card"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 10 }}
            className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center"
          >
            <IconCelebrate className="w-8 h-8 text-accent" />
          </motion.div>

          <h1 className="font-display font-semibold text-3xl text-ink mb-3">
            Заявка принята
          </h1>
          <p className="text-ink-500 leading-relaxed mb-6">
            Специалист свяжется с вами в рабочее время. Сохраните номер для
            обращения в поддержку, а статус проверяйте по персональной ссылке.
          </p>

          <div className="font-display font-semibold text-5xl text-ink tabular-nums mb-1">
            № {resultId}
          </div>
          <div className="text-xs text-muted mb-8">номер для справки</div>

          <div className="grid sm:grid-cols-2 gap-3">
            {resultToken ? (
              <Link to={`/track#${encodeURIComponent(resultToken)}`} className="btn-primary py-3.5 text-sm">
                Отследить заявку
              </Link>
            ) : (
              <Link to="/track" className="btn-primary py-3.5 text-sm">
                Открыть трекер
              </Link>
            )}
            <Link
              to={`/pay/${resultId}${resultToken ? `#${encodeURIComponent(resultToken)}` : ""}`}
              className="btn-outline py-3.5 text-sm"
            >
              Оплата (демо)
            </Link>
          </div>
          {!resultToken && (
            <p className="text-xs text-muted mt-4">
              Персональную ссылку не удалось получить. Свяжитесь с нами, чтобы уточнить этап.
            </p>
          )}

          <p className="text-[11px] text-muted mt-6 leading-relaxed">
            Отправка заявки не гарантирует принятия решения государственным
            органом. Мы не госучреждение.
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-canvas pt-28 pb-20">
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Расчёт стоимости" }]} />

        {/* Шапка */}
        <Reveal className="mb-10 mt-6">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-3">
            Расчёт · 01
          </span>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl text-ink">
            Расчёт стоимости
          </h1>
          <p className="text-ink-500 mt-4 leading-relaxed max-w-xl">
            Укажите количество человек и оставьте телефон — покажем стоимость
            и перезвоним в рабочее время. Расчёт бесплатный и ни к чему не обязывает.
          </p>
        </Reveal>

        {/* Живой расчёт */}
        <div className="mb-8 min-h-[1px]">
          {(totalPrice !== null || priceLoading) && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap items-center justify-between gap-3 bg-surface border border-line rounded-2xl px-5 py-4"
              aria-live="polite"
            >
              <span className="text-sm text-ink-500">
                Ориентировочная стоимость
                <span className="text-muted"> · Москва</span>
                {discountPercent > 0 && (
                  <span className="ml-2 text-accent font-medium">Скидка {discountPercent}%</span>
                )}
              </span>
              <span className="font-display font-semibold text-2xl text-ink tabular-nums">
                {priceLoading ? (
                  <span className="inline-block w-16 h-7 rounded bg-line animate-pulse" />
                ) : (
                  <span>
                    {priceFrom && <span className="text-base font-medium">от </span>}
                    <CountUp to={totalPrice ?? 0} /> ₽
                  </span>
                )}
              </span>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.72, 0.2, 1] }}
        >
          <form onSubmit={submit} className="form-panel space-y-6 p-6 sm:p-8">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-700"
                role="alert"
              >
                {error}
              </motion.div>
            )}

            {/* Количество человек */}
            <div>
              <div className="text-sm text-ink-500 mb-3">Сколько человек оформляете</div>
              <PeopleSelector value={people} onChange={setPeople} />
              {discountPercent > 0 && (
                <p className="mt-3 text-sm text-accent">
                  Для семьи (от двух человек) действует скидка {discountPercent}%.
                </p>
              )}
              {people === "5+" && (
                <p className="mt-1 text-xs text-muted">
                  Расчёт для 5+ ориентировочный и выполнен для пяти человек.
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="order-name" className={labelCls}>
                  ФИО *
                </label>
                <div className="relative">
                  <IconUser className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-accent/70" aria-hidden="true" />
                  <input
                    id="order-name"
                    type="text"
                    required
                    maxLength={255}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Иванов Иван Иванович"
                    className={inputCls}
                    autoComplete="name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="order-phone" className={labelCls}>
                  Телефон *
                </label>
                <div className="relative">
                  <IconPhone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-accent/70" aria-hidden="true" />
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    placeholder="+7 (___) ___-__-__"
                    className={inputCls}
                    autoComplete="tel"
                  />
                </div>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line/80 bg-white/35 p-4 transition-colors hover:bg-white/60">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="form-checkbox mt-1"
              />
              <span className="text-xs text-ink-500 leading-relaxed">
                Я даю согласие на обработку персональных данных по{" "}
                <Link
                  to="/consent"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2"
                >
                  Согласию
                </Link>{" "}
                и{" "}
                <Link
                  to="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2"
                >
                  Политике конфиденциальности
                </Link>{" "}
                (152-ФЗ), на добровольной основе.
              </span>
            </label>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading && !reduceMotion ? { y: -2 } : undefined}
              whileTap={!loading && !reduceMotion ? { scale: 0.985 } : undefined}
              className="btn-primary w-full py-4 text-base disabled:opacity-60"
            >
              <span>{loading ? "Отправка..." : "Узнать стоимость"}</span>
              <IconArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <div className="flex items-start gap-2 text-[11px] text-muted leading-relaxed">
              <IconCheck className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                100 000 ₽ — стоимость услуги по организации оформления, а не
                государственная пошлина. Мы не госучреждение: решение принимает
                ГУВМ МВД России.
              </span>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
