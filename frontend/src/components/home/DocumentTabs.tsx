import { useState, KeyboardEvent, useRef } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Reveal, SplitText, Magnetic, Parallax } from "../../anim/motion"
import { Check } from "lucide-react"

const tabs = [
  {
    id: "adult",
    label: "Взрослый",
    items: [
      "Паспорт гражданина РФ (оригинал)",
      "Документ, подтверждающий право пользования помещением",
      "Согласие собственника (при необходимости)",
      "Заявление о регистрации по месту жительства",
      "Адресный листок убытия (при смене места жительства)",
    ],
    note: "Для временной регистрации вместо заявления подаётся уведомление о прибытии.",
  },
  {
    id: "child",
    label: "Ребёнок",
    items: [
      "Свидетельство о рождении (оригинал и копия)",
      "Паспорт родителя (законного представителя)",
      "Документ о праве на помещение",
      "Согласие второго родителя (при необходимости)",
      "Заявление от законного представителя",
    ],
    note: "До 14 лет регистрация оформляется по свидетельству о рождении.",
  },
  {
    id: "family",
    label: "Семья",
    items: [
      "Паспорта всех членов семьи",
      "Документ, подтверждающий право пользования помещением",
      "Согласие собственника на каждого человека",
      "Свидетельства о рождении (для несовершеннолетних)",
      "Единый пакет документов на всех сразу",
    ],
    note: "Подача одним пакетом экономит время на посещения.",
  },
]

/** Табы «Документы»: role=tablist/tab/tabpanel, навигация с клавиатуры */
export function DocumentTabs() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length
    if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length
    if (e.key === "Home") next = 0
    if (e.key === "End") next = tabs.length - 1
    if (next !== null) {
      e.preventDefault()
      setActive(next)
      refs.current[next]?.focus()
    }
  }

  const tab = tabs[active]

  return (
    <section id="documents" className="relative bg-surface py-20 md:py-28 scroll-mt-24 border-t border-line sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-4 mb-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            07 / Документы
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display font-semibold text-[2rem] leading-[1.04] text-ink break-words sm:text-4xl lg:text-[2.5rem]">
              <SplitText text="ЧТО ПОТРЕБУЕТСЯ" stagger={0.018} />
            </h2>
            <p className="mt-5 text-ink-500 leading-relaxed max-w-sm">
              Базовый список для типовой ситуации. Точный персональный чек-лист
              формируем <span className="em">под вашу ситуацию</span> — после расчёта или обращения.
            </p>
            <Magnetic strength={0.22}>
              <Link to="/checklist" className="btn-outline mt-7 inline-flex">
                Открыть чек-лист
              </Link>
            </Magnetic>

            <Reveal delay={0.2} className="mt-9 relative overflow-hidden rounded-2xl border border-line bg-line/40 aspect-[4/3]">
              <Parallax speed={0.07} className="absolute inset-0">
                <img
                  src="/img/included.jpg"
                  alt="Папки с документами"
                  width={1600}
                  height={1132}
                  loading="lazy"
                  className="absolute inset-0 h-[118%] w-full object-cover photo-warm"
                />
              </Parallax>
            </Reveal>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <div
                role="tablist"
                aria-label="Список документов по категориям"
                className="inline-flex items-center gap-1 p-1 bg-canvas border border-line rounded-xl mb-6"
              >
                {tabs.map((t, i) => (
                  <button
                    key={t.id}
                    ref={(el) => { refs.current[i] = el }}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={active === i}
                    aria-controls={`panel-${t.id}`}
                    tabIndex={active === i ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-300 ${
                      active === i ? "text-white" : "text-ink-500 hover:text-ink"
                    }`}
                  >
                    {active === i && (
                      <motion.span
                        layoutId="doc-tab-active"
                        className="absolute inset-0 rounded-xl bg-ink"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                id={`panel-${tab.id}`}
                aria-labelledby={`tab-${tab.id}`}
                className="bg-canvas border border-line rounded-2xl p-6 sm:p-8"
              >
                <ul className="space-y-4">
                  {tab.items.map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-ink-500 leading-relaxed animate-fade-up"
                      style={{ animationDelay: `${i * 60}ms` }}
                    >
                      <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-surface border border-line flex items-center justify-center">
                        <Check className="w-3 h-3 text-accent" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 pt-5 border-t border-line text-xs text-muted leading-relaxed">
                  {tab.note}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
