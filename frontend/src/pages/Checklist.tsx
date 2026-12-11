import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Sparkles, FileText, RotateCcw } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal, SplitText, CountUp } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"

type DocItem = {
  id: string
  title: string
  note: string
  required: boolean
}

const docSets: Record<string, DocItem[]> = {
  temporary: [
    { id: "passport", title: "Паспорт гражданина РФ", note: "Действующий, не просроченный", required: true },
    { id: "application", title: "Заявление по установленной форме", note: "Заполняем вместе с вами", required: true },
    { id: "right", title: "Документ, подтверждающий право пользования помещением", note: "Договор аренды, свидетельство о праве и т.п.", required: true },
    { id: "owner", title: "Согласие собственника", note: "Требуется при регистрации в чужом жилье", required: true },
    { id: "foreign", title: "Паспорт иностранного гражданина с отметкой о прибытии", note: "Только для иностранных граждан", required: false },
    { id: "form79", title: "Справка формы 7/9 о составе семьи", note: "Запрашивается в некоторых случаях", required: false },
  ],
  permanent: [
    { id: "passport", title: "Паспорт со отметкой о снятии с предыдущего учёта", note: "Обязательное условие", required: true },
    { id: "form6", title: "Заявление по форме №6", note: "Заполняем вместе с вами", required: true },
    { id: "allien", title: "Документ, подтверждающий право на вселение", note: "Согласие собственника, решение суда и т.п.", required: true },
    { id: "egrn", title: "Свидетельство о праве собственности или выписка из ЕГРН", note: "Если жильё в собственности", required: true },
    { id: "child", title: "Свидетельство о рождении ребёнка", note: "При регистрации несовершеннолетнего", required: false },
  ],
  migration: [
    { id: "foreign", title: "Паспорт иностранного гражданина", note: "С переводом, если требуется", required: true },
    { id: "arrival", title: "Уведомление о прибытии", note: "Оформляется принимающей стороной", required: true },
    { id: "host", title: "Документ принимающей стороны", note: "Паспорт владельца жилья", required: true },
    { id: "migration-card", title: "Миграционная карта", note: "При наличии", required: false },
    { id: "permit", title: "Разрешение на работу / патент", note: "Если применимо", required: false },
  ],
}

const setLabels: Record<string, string> = {
  temporary: "Временная регистрация",
  permanent: "Постоянная регистрация",
  migration: "Миграционный учёт",
}

export default function Checklist() {
  const [setType, setSetType] = useState("temporary")
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const docs = docSets[setType]

  const toggle = (id: string) => setChecked((c) => ({ ...c, [id]: !c[id] }))

  const reset = () => setChecked({})

  const missing = useMemo(() => docs.filter((d) => !checked[d.id]), [docs, checked])
  const have = docs.length - missing.length
  const progress = docs.length ? Math.round((have / docs.length) * 100) : 0

  const switchSet = (key: string) => {
    setSetType(key)
    setChecked({})
  }

  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Чек-лист документов" }]} />

        <Reveal className="mb-10 mt-8 max-w-3xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Чек-лист документов
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="Подготовьте документы для своей ситуации" stagger={0.012} />
          </h1>
          <p className="text-ink-500 mt-5 max-w-xl leading-relaxed">
            Отметьте документы, которые уже собрали, чтобы увидеть оставшиеся пункты. Список носит справочный характер: точные требования зависят от основания и вашей ситуации.
          </p>
        </Reveal>

        {/* Фото-полоса */}
        <Reveal delay={0.12} className="mb-10 relative overflow-hidden rounded-lg border border-line bg-line/40 aspect-[21/9]">
          <img
            src="/img/scenarios.jpg"
            alt="Паспорт и документы на столе"
            width={1600}
            height={1067}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover photo-warm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden="true" />
          <p className="absolute bottom-5 left-6 right-6 text-white/90 text-sm sm:text-base font-medium">
            Отметьте, что уже есть — остальное подскажем
          </p>
        </Reveal>

        {/* Переключатель типа */}
        <Reveal delay={0.1} className="mb-10">
          <div role="tablist" aria-label="Тип регистрации" className="flex flex-wrap gap-1 p-1 bg-surface border border-line rounded-md w-fit">
            {Object.keys(docSets).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={setType === key}
                onClick={() => switchSet(key)}
                className={`px-5 py-2.5 rounded-[4px] text-sm font-medium transition-all duration-300 ${
                  setType === key
                    ? "bg-ink text-white"
                    : "text-ink-500 hover:text-ink hover:bg-canvas"
                }`}
              >
                {setLabels[key]}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Список документов */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              <AnimatePresence mode="wait">
                {docs.map((doc, i) => {
                  const isChecked = !!checked[doc.id]
                  return (
                    <motion.button
                      key={doc.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: i * 0.05, duration: 0.35, ease: [0.22, 0.72, 0.2, 1] }}
                      onClick={() => toggle(doc.id)}
                      aria-pressed={isChecked}
                      className={`w-full text-left flex items-start gap-4 rounded-lg border p-5 transition-all duration-300 ${
                        isChecked
                          ? "border-accent/40 bg-accent/[0.04]"
                          : "border-line bg-surface hover:border-line-strong"
                      }`}
                    >
                      {/* Галочка с path-анимацией */}
                      <span
                        className={`mt-0.5 w-6 h-6 shrink-0 rounded-md border-2 flex items-center justify-center transition-colors duration-300 ${
                          isChecked ? "border-accent bg-accent" : "border-line-strong"
                        }`}
                      >
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" aria-hidden="true">
                          <path
                            d="M4 12.5 L9.5 18 L20 6.5"
                            stroke={isChecked ? "#34271F" : "transparent"}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray={24}
                            strokeDashoffset={isChecked ? 0 : 24}
                            className="transition-[stroke-dashoffset] duration-300 ease-out"
                          />
                        </svg>
                      </span>

                      <span className="flex-1">
                        <span className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`font-display font-semibold text-sm sm:text-base ${
                              isChecked ? "text-muted line-through decoration-accent/50" : "text-ink"
                            }`}
                          >
                            {doc.title}
                          </span>
                          {doc.required && (
                            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-accent bg-accent/10 px-2 py-0.5 rounded">
                              обязательно
                            </span>
                          )}
                        </span>
                        <span className="block text-sm text-ink-500 mt-1">{doc.note}</span>
                      </span>
                    </motion.button>
                  )
                })}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" /> Сбросить отметки
              </button>
            </div>
          </div>

          {/* Правая колонка — результат */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div layout className="bg-ink text-white rounded-lg p-7">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50 mb-4">
                  <Sparkles className="w-4 h-4" aria-hidden="true" /> Ваш персональный список
                </div>

                <div className="font-display font-semibold text-6xl leading-none mb-1 tabular-nums">
                  <CountUp to={progress} suffix="%" />
                </div>
                <div className="text-sm text-white/50 mb-6">
                  документов готово ({have} из {docs.length})
                </div>

                <div className="h-1 rounded-full bg-white/15 overflow-hidden mb-6" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                  <motion.div
                    className="h-full bg-accent origin-left"
                    initial={false}
                    animate={{ scaleX: progress / 100 }}
                    transition={{ duration: 0.6, ease: [0.22, 0.72, 0.2, 1] }}
                    style={{ originX: 0 }}
                  />
                </div>

                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40 mb-3">
                  Недостаёт
                </div>

                <AnimatePresence mode="popLayout">
                  {missing.length === 0 ? (
                    <motion.div
                      key="all-done"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="rounded-md bg-accent/15 border border-accent/40 p-4 text-sm text-white"
                    >
                      Все документы отмечены. Отлично — осталось свериться со
                      специалистом перед подачей.
                    </motion.div>
                  ) : (
                    <motion.ul key="missing" className="space-y-2">
                      {missing.map((m) => (
                        <motion.li
                          key={m.id}
                          layout
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="flex items-start gap-2.5 text-sm text-white/70"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                          {m.title}
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <Link
                    to="/order"
                    className="btn-primary w-full bg-white text-ink hover:bg-accent hover:text-white py-3.5 text-sm"
                    data-lead="checklist-quiz"
                  >
                    <span>Отправить как заявку</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <p className="text-[11px] text-white/40 mt-4 leading-relaxed">
                    Список носит справочный характер и не заменяет консультацию.
                    Требования зависят от ситуации; решение принимает ГУВМ МВД России.
                  </p>
                </div>
              </motion.div>

              <div className="mt-4 flex items-start gap-3 text-xs text-ink-500 border border-line rounded-lg p-4 bg-surface">
                <FileText className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                Мы проверяем комплектность документов до подачи — это снижает риск
                возврата заявления.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
