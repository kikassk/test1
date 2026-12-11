import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight, Loader2 } from "lucide-react"
import { Reveal, SplitText, CountUp, Tilt, Magnetic, BlurIn } from "../../anim/motion"
import { calculatePrice, getServices, Service } from "../../services/api"
import { PeopleGroup, peopleGroupMinimumCount, PeopleSelector } from "../PeopleSelector"

const serviceTypes = [
  { value: "temporary", label: "Временная регистрация" },
  { value: "permanent", label: "Постоянная регистрация" },
  { value: "migration", label: "Миграционный учёт" },
]

const regions = ["Москва", "Санкт-Петербург", "Регионы РФ"]

export function Pricing() {
  const [type, setType] = useState("permanent")
  const [region, setRegion] = useState("Москва")
  const [days, setDays] = useState(90)
  const [people, setPeople] = useState<PeopleGroup>("1")
  const [price, setPrice] = useState<number | null>(null)
  const [totalPrice, setTotalPrice] = useState<number | null>(null)
  const [discountPercent, setDiscountPercent] = useState(0)
  const [from, setFrom] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [services, setServices] = useState<Service[]>([])
  const isCalculable = type === "temporary" || type === "permanent"

  useEffect(() => {
    let cancelled = false
    getServices()
      .then((res) => {
        if (!cancelled) setServices(Array.isArray(res.data) ? res.data : [])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  // Живой расчёт: пересчитываем при смене параметров
  useEffect(() => {
    if (!isCalculable) {
      setPrice(null)
      setTotalPrice(null)
      setDiscountPercent(0)
      setFrom(false)
      setLoading(false)
      setError(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(false)
    const t = setTimeout(() => {
      calculatePrice({
        service_type: type,
        region,
        duration_days: days,
        people_group: people,
      })
        .then((res) => {
          if (cancelled) return
          setPrice(res.data.price)
          setTotalPrice(res.data.total_price)
          setDiscountPercent(res.data.discount_percent)
          setFrom(Boolean(res.data.from))
        })
        .catch(() => {
          if (!cancelled) {
            setError(true)
            setPrice(null)
            setTotalPrice(null)
            setDiscountPercent(0)
            setFrom(false)
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
    }, 250)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [type, region, days, people, isCalculable])

  const fieldCls =
    "form-input"

  return (
    <section id="pricing" className="relative bg-sand-pale py-20 md:py-28 scroll-mt-24 border-t border-line sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-4 mb-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            04 / Стоимость
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Левая часть — заголовок и пояснение */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
                <SplitText text="СКОЛЬКО ЭТО СТОИТ" stagger={0.018} />
              </h2>
              <p className="mt-6 text-ink-500 leading-relaxed max-w-md">
                Указаны ориентировочные цены на содействие в оформлении.
                Итоговая стоимость зависит от ситуации и <span className="em">фиксируется в договоре</span>{" "}
                после консультации.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-8 border-t border-line pt-6 space-y-3">
              <p className="text-xs text-muted">Минимальные цены по регионам; точную сумму для выбранных условий показывает калькулятор.</p>
              {serviceTypes.map((s) => {
                const svc = services.find((x) => x.type === s.value)
                return (
                  <div
                    key={s.value}
                    className="group flex items-baseline gap-3 rounded-lg -mx-3 px-3 py-1.5 transition-colors duration-300 hover:bg-surface/70"
                  >
                    <span className="text-sm text-ink-500 transition-colors duration-300 group-hover:text-ink">{s.label}</span>
                    <span
                      className="min-w-8 flex-1 translate-y-[-4px] border-b border-dotted border-line-strong/70 transition-colors duration-300 group-hover:border-accent/50"
                      aria-hidden="true"
                    />
                    <span className="font-display font-semibold text-lg text-ink tabular-nums whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-0.5">
                      {svc ? `от ${svc.price_from.toLocaleString("ru-RU")} ₽` : "по запросу"}
                    </span>
                  </div>
                )
              })}
            </Reveal>

            <Reveal delay={0.25} className="mt-6 text-xs text-muted leading-relaxed">
              Цена — за услуги по организации оформления, это не государственная
              пошлина. Решение о регистрации принимает ГУВМ МВД России.
            </Reveal>

            <BlurIn delay={0.3} className="mt-8 relative overflow-hidden border border-line bg-line/40 aspect-[16/10] radius-photo">
              <img
                src="/img/benefits.jpg"
                alt="Договор и ручка на столе"
                width={1600}
                height={1200}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover photo-warm"
              />
            </BlurIn>
          </div>

          {/* Правая часть — калькулятор */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Tilt max={3}>
            <div className="form-panel p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-xl text-ink">
                  Калькулятор
                </h3>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  ориентировочно
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="calc-type" className="block text-xs font-medium text-ink-500 mb-1.5">
                    Тип регистрации
                  </label>
                  <select
                    id="calc-type"
                    className={fieldCls}
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    {serviceTypes.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="calc-region" className="block text-xs font-medium text-ink-500 mb-1.5">
                    Регион
                  </label>
                  <select
                    id="calc-region"
                    className={fieldCls}
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    {regions.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="calc-days" className="block text-xs font-medium text-ink-500 mb-1.5">
                  Срок: <span className="text-ink font-semibold tabular-nums">{days} дней</span>
                </label>
                <input
                  id="calc-days"
                  type="range"
                  min={30}
                  max={1095}
                  step={30}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-accent range-warm"
                />
                <div className="flex justify-between text-[11px] text-muted mt-1">
                  <span>30 дней</span>
                  <span>3 года</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-line">
                <span className="block text-xs font-medium text-ink-500 mb-2">
                  Сколько человек оформляете
                </span>
                <PeopleSelector value={people} onChange={setPeople} />
                {discountPercent > 0 && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                    className="ml-3 inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent"
                  >
                    скидка {discountPercent}%
                  </motion.span>
                )}
                {people === "5+" && (
                  <p className="mt-2 text-xs text-muted">
                    Для группы 5+ расчёт ориентировочно выполнен для пяти человек.
                  </p>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-line flex items-end justify-between gap-4" aria-live="polite">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-1">
                    {from || people === "3-4" || people === "5+" || (type === "permanent" && region === "Москва")
                      ? "Ориентировочно от"
                      : "Ориентировочная стоимость"}
                  </span>
                  <motion.span
                    key={`${totalPrice}-${loading}-${error}`}
                    initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.38, ease: [0.22, 0.72, 0.2, 1] }}
                    className="block font-display font-semibold text-4xl sm:text-5xl text-ink tabular-nums"
                  >
                    {error ? (
                      "—"
                    ) : totalPrice !== null && !loading ? (
                      <>
                        {(from || people === "3-4" || people === "5+" || (type === "permanent" && region === "Москва")) && "от "}
                        <CountUp to={totalPrice} duration={0.7} suffix=" ₽" />
                      </>
                    ) : !isCalculable ? (
                      "по запросу"
                    ) : (
                      <Loader2 className="w-7 h-7 animate-spin text-muted" aria-label="Считаем" />
                    )}
                  </motion.span>
                  {discountPercent > 0 && totalPrice !== null && (
                    <span className="block text-xs text-muted line-through tabular-nums mt-1">
                      {(price !== null ? price * peopleGroupMinimumCount(people) : 0).toLocaleString("ru-RU")} ₽
                    </span>
                  )}
                </div>
                <Magnetic strength={0.2}>
                  <Link to="/order" className="btn-primary shrink-0" data-lead="pricing">
                    <span>Точный расчёт</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </Magnetic>
              </div>

              <p className="text-[11px] text-muted mt-4 leading-relaxed">
                Расчёт не является публичной офертой. Точную стоимость называем
                после консультации и фиксируем в договоре.
              </p>
            </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
