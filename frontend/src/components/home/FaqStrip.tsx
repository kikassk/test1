import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Reveal, SplitText, Stagger, StaggerItem } from "../../anim/motion"

const faqs = [
  {
    q: "Вы госучреждение?",
    a: "Нет. Мы не являемся государственным учреждением и не наделены полномочиями по принятию решений о регистрации. Мы оказываем консультационные и посреднические услуги: помогаем подготовить документы и подать заявление. Окончательное решение принимает ГУВМ МВД России.",
  },
  {
    q: "Вы даёте гарантию получения регистрации?",
    a: "Нет. Решение о регистрации принимает государственный орган на основании законодательства. Мы заранее объясняем состав сопровождения, проверяем документы по согласованному перечню и не обещаем решение ведомства.",
  },
  {
    q: "Сколько занимает оформление?",
    a: "Сроки определяются регламентом государственного органа и зависят от региона, типа регистрации и полноты документов. Назвать точную дату заранее невозможно — честно говорим об этом сразу.",
  },
  {
    q: "Что нужно от меня?",
    a: "Паспорт и документы, подтверждающие право пользования помещением (согласие собственника, договор аренды и т.п.). Точный список зависит от вашей ситуации — мы даём персональный чек-лист после расчёта.",
  },
  {
    q: "Это законно?",
    a: "Да, наша работа полностью законна: мы помогаем готовить и подавать документы в рамках законодательства РФ. При этом мы не оказываем услуги по фиктивной регистрации — это уголовно наказуемо (ст. 322.2 УК РФ).",
  },
  {
    q: "Как формируется стоимость для семьи?",
    a: "Предварительный расчёт зависит от услуги, региона, срока и числа участников. Для двух и более человек калькулятор применяет семейную скидку 20%; итоговую сумму подтвердим после уточнения фактического состава и ситуации.",
  },
]

/** FAQ-аккордеон с нумерацией и символом + */
export function FaqStrip() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative bg-canvas py-20 md:py-28 scroll-mt-24 border-t border-line sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-4 mb-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            11 / Вопросы
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <Reveal className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="max-w-3xl font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
              <SplitText text="ОТВЕТЫ НА ВАЖНЫЕ ВОПРОСЫ" stagger={0.018} />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-line/40 aspect-[16/9]">
              <img
                src="/img/premium-city-view.jpg"
                alt="Вид из квартиры на вечерний город"
                width={1600}
                height={2133}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover photo-warm object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-base font-semibold text-white">Отвечаем честно, без обещаний</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Stagger className="border-t border-line" gap={0.05} amount={0.1}>
          {faqs.map((item, i) => {
            const isOpen = open === i
            const panelId = `faq-panel-${i}`
            return (
              <StaggerItem key={item.q} y={16}>
                <div
                  className={`group relative overflow-hidden border-b border-line transition-colors duration-300 ${
                    isOpen ? "bg-surface" : "hover:bg-surface/60"
                  }`}
                >
                  {/* Акцентная полоска слева у открытого вопроса */}
                  <motion.span
                    className="absolute inset-y-0 left-0 w-0.5 bg-accent"
                    initial={false}
                    animate={{ scaleY: isOpen ? 1 : 0 }}
                    style={{ originY: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 0.72, 0.2, 1] }}
                    aria-hidden="true"
                  />
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="relative w-full flex items-center gap-5 px-4 sm:px-5 py-6 text-left"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span
                      className={`font-display font-semibold text-lg sm:text-2xl tabular-nums transition-colors duration-300 ${
                        isOpen ? "text-accent" : "text-line-strong group-hover:text-muted"
                      }`}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-display font-semibold text-base sm:text-xl transition-colors duration-300 ${
                        isOpen ? "text-ink" : "text-ink group-hover:text-accent"
                      }`}
                    >
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.08 : 1 }}
                      whileHover={{ scale: 1.15 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`w-8 h-8 shrink-0 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                        isOpen
                          ? "border-accent bg-accent text-white"
                          : "border-line-strong text-ink-500 group-hover:border-accent group-hover:text-accent"
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 0.72, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 px-4 sm:px-5 sm:pl-[calc(3rem+2ch)] max-w-3xl text-sm sm:text-base text-ink-500 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
