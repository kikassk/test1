import { useState, FormEvent } from "react"
import { useParams, Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { CreditCard, Smartphone, ShieldCheck, Loader2, Check, ArrowLeft, Lock } from "lucide-react"
import { payDemo } from "../services/api"
import { Reveal, CountUp } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"

type Method = "card" | "sbp"

export default function Pay() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const applicationId = parseInt(id ?? "0", 10) || 0

  const [method, setMethod] = useState<Method>("card")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [card, setCard] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvc, setCvc] = useState("")
  // Демо-сумма по умолчанию; после платежа берём реальную сумму из ответа API
  const [amount, setAmount] = useState(1000)

  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ")

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4)
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (method === "card") {
      if (card.replace(/\s/g, "").length !== 16) {
        setError("Введите 16 цифр номера карты")
        return
      }
      if (expiry.replace(/\D/g, "").length !== 4) {
        setError("Введите срок действия (ММ/ГГ)")
        return
      }
      if (cvc.length < 3) {
        setError("Введите CVC")
        return
      }
    }

    if (!applicationId) {
      setError("Некорректный номер заявки")
      return
    }

    setLoading(true)
    try {
      const res = await payDemo(applicationId, method)
      if (res.data && typeof res.data.amount === "number") {
        setAmount(res.data.amount)
      }
      setDone(true)
    } catch {
      setError("Не удалось провести демо-платёж. Попробуйте позже.")
    } finally {
      setLoading(false)
    }
  }

  const inputCls = "form-input"

  // Некорректный id в URL (abc, 0, отрицательный) — не показываем форму оплаты
  if (!applicationId || applicationId < 1) {
    return (
      <div className="min-h-screen bg-canvas pt-32 pb-24">
        <div className="max-w-lg mx-auto px-5 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Оплата
          </span>
          <h1 className="font-display font-semibold text-3xl text-ink mb-4">
            Некорректная ссылка на оплату
          </h1>
          <p className="text-ink-500 mb-8 leading-relaxed">
            Проверьте номер заявки или вернитесь на главную — при необходимости
            заявку можно отправить заново.
          </p>
          <Link to="/" className="btn-primary">
            На главную
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Оплата" }]} />

        <Reveal className="mb-10 mt-8">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Демо-оплата
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.02] text-ink">
            Оплата услуг
          </h1>
          <p className="text-ink-500 text-sm mt-4 max-w-xl leading-relaxed">
            Это демонстрационный платёжный экран, совместимый по интерфейсу с
            ЮKassa. Реальные деньги не списываются.
          </p>
        </Reveal>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 130, damping: 16 }}
              className="relative max-w-lg mx-auto text-center bg-surface border border-line rounded-2xl p-8 sm:p-10 shadow-pop overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-accent/10 blur-2xl"
                initial={{ opacity: 0.8, scale: 0.6 }}
                animate={{ opacity: 0, scale: 1.4 }}
                transition={{ duration: 0.9 }}
                aria-hidden="true"
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 220, damping: 11 }}
                className="relative w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center"
              >
                <Check className="w-10 h-10 text-accent" strokeWidth={3} aria-hidden="true" />
              </motion.div>

              <h2 className="relative font-display font-semibold text-3xl text-ink mb-3">
                Оплата прошла
              </h2>
              <p className="relative text-ink-500 leading-relaxed mb-6">
                Демо-платёж по заявке № {applicationId} успешно проведён. Чек
                отображается в демонстрационных целях.
              </p>
              <div className="relative font-display font-semibold text-4xl text-ink mb-8 tabular-nums">
                <CountUp to={amount} suffix=" ₽" />
              </div>

              <div className="relative flex flex-wrap gap-3 justify-center">
                <Link to={`/track${location.hash}`} className="btn-primary">
                  Отследить заявку
                </Link>
                <Link to="/" className="btn-outline">
                  На главную
                </Link>
              </div>

              <p className="relative text-[11px] text-muted mt-6 leading-relaxed">
                Демо-режим: реальное списание средств не производится. Мы не
                государственное учреждение.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 0.72, 0.2, 1] }}
              className="grid lg:grid-cols-12 gap-4"
            >
              {/* Форма оплаты */}
              <form onSubmit={submit} className="form-panel p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-semibold text-lg text-ink">Способ оплаты</h2>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    <Lock className="w-3 h-3" aria-hidden="true" /> демо
                  </span>
                </div>

                {/* Переключатель способа */}
                <div className="grid grid-cols-2 gap-3 mb-7">
                  {(
                    [
                      { key: "card", label: "Банковская карта", icon: <CreditCard className="w-5 h-5" /> },
                      { key: "sbp", label: "СБП (по QR)", icon: <Smartphone className="w-5 h-5" /> },
                    ] as { key: Method; label: string; icon: React.ReactNode }[]
                  ).map((m) => (
                    <motion.button
                      key={m.key}
                      type="button"
                      onClick={() => setMethod(m.key)}
                      aria-pressed={method === m.key}
                      whileHover={{ y: -2 }}
                      className={`relative flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-300 ${
                        method === m.key
                          ? "border-accent bg-accent/[0.04] text-ink"
                          : "border-line bg-canvas text-ink-500 hover:border-line-strong"
                      }`}
                    >
                      <span className={method === m.key ? "text-accent" : ""}>{m.icon}</span>
                      <span className="text-sm font-medium">{m.label}</span>
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {method === "card" ? (
                    <motion.div
                      key="card"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 14 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label htmlFor="card-num" className="form-label">
                          Номер карты
                        </label>
                        <input
                          id="card-num"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          value={card}
                          onChange={(e) => setCard(formatCard(e.target.value))}
                          placeholder="0000 0000 0000 0000"
                          className={`${inputCls} tabular-nums`}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="card-exp" className="form-label">
                            Срок действия
                          </label>
                          <input
                            id="card-exp"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            value={expiry}
                            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                            placeholder="ММ/ГГ"
                            className={`${inputCls} tabular-nums`}
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="card-cvc" className="form-label">
                            CVC
                          </label>
                          <input
                            id="card-cvc"
                            type="password"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            value={cvc}
                            onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                            placeholder="•••"
                            className={`${inputCls} tabular-nums`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="sbp"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-xl border border-dashed border-accent/40 bg-accent/[0.03] p-6 text-center"
                    >
                      <div
                        className="w-36 h-36 mx-auto rounded-xl mb-4 border border-line"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(0deg, #34271F 0 6px, transparent 6px 12px), repeating-linear-gradient(90deg, #34271F 0 6px, #9A6B4E 6px 12px)",
                          backgroundSize: "12px 12px",
                        }}
                        aria-hidden="true"
                      />
                      <p className="text-sm text-ink-500 leading-relaxed">
                        Отсканируйте QR-код в приложении банка. В демо-режиме
                        код декоративный.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 btn-primary py-4 text-base disabled:opacity-60"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Обработка...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <Lock className="w-4 h-4" aria-hidden="true" /> Оплатить {amount.toLocaleString("ru-RU")} ₽
                    </span>
                  )}
                </button>

                <p className="text-[11px] text-muted mt-4 leading-relaxed text-center">
                  Нажимая «Оплатить», вы соглашаетесь с условиями публичной
                  оферты. Демо-режим: списание не производится.
                </p>
              </form>

              {/* Сводка заказа */}
              <div className="lg:col-span-5">
                <div className="bg-surface border border-line rounded-2xl p-6 sm:p-7 lg:sticky lg:top-28 shadow-card">
                  <h2 className="font-display font-semibold text-lg text-ink mb-5">
                    Ваш заказ
                  </h2>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-ink-500">Заявка</span>
                      <span className="text-ink font-medium tabular-nums">№ {applicationId || "—"}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-ink-500">Услуга</span>
                      <span className="text-ink font-medium text-right">
                        Сопровождение оформления
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-ink-500">Способ</span>
                      <span className="text-ink font-medium">
                        {method === "card" ? "Карта" : "СБП"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-line flex items-baseline justify-between">
                    <span className="text-ink-500 text-sm">Итого</span>
                    <span className="font-display font-semibold text-3xl text-ink tabular-nums">
                      {amount.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>

                  <div className="mt-6 pt-5 border-t border-line space-y-3">
                    <div className="flex items-start gap-2.5 text-xs text-ink-500">
                      <ShieldCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      Данные карты не сохраняются и не передаются — экран работает
                      в демонстрационном режиме.
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-ink-500">
                      <ShieldCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      Итоговая стоимость услуги подтверждается после консультации
                      и фиксируется в договоре.
                    </div>
                  </div>

                  <p className="text-[11px] text-muted mt-5 leading-relaxed">
                    Мы не государственное учреждение. Решение о регистрации
                    принимает ГУВМ МВД России.
                  </p>

                  <Link
                    to="/"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> На главную
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
