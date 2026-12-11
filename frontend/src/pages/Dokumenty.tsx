import { useState, KeyboardEvent, useRef } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  FileCheck2,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"

const tabs = [
  {
    id: "adult",
    label: "Для взрослого",
    short: "Взрослый",
    subtitle: "Базовый список для совершеннолетнего заявителя.",
    items: [
      { title: "Паспорт гражданина РФ", text: "Документ заявителя, оригинал." },
      { title: "Заявление на регистрацию", text: "Подскажем, как заполнить и что проверить." },
      { title: "Основание для регистрации", text: "Документы и необходимые согласия — по ситуации." },
      { title: "Документы по адресу", text: "Сведения о жилом помещении, если они требуются." },
      { title: "Дополнительные документы по ситуации", text: "Уточним после короткого разговора." },
    ],
    note: "Для временной регистрации вместо заявления подаётся уведомление о прибытии. Точный перечень зависит от основания и способа подачи.",
  },
  {
    id: "child",
    label: "Для ребёнка",
    short: "Ребёнок",
    subtitle: "Базовый набор с учётом возраста и семейной ситуации.",
    items: [
      { title: "Документ ребёнка", text: "Свидетельство о рождении или паспорт — по возрасту." },
      { title: "Паспорт родителя / законного представителя", text: "Документ взрослого, который действует от имени ребёнка." },
      { title: "Заявление / данные для оформления", text: "От законного представителя." },
      { title: "Документы по месту регистрации", text: "Сведения о жилом помещении." },
      { title: "Дополнительные документы по семейной ситуации", text: "Например, документы второго родителя — при необходимости." },
    ],
    note: "До 14 лет регистрация оформляется по свидетельству о рождения; участвует законный представитель.",
  },
  {
    id: "family",
    label: "Для семьи",
    short: "Семья",
    subtitle: "Подготовим комплект под состав вашей семьи.",
    items: [
      { title: "Документы взрослых заявителей", text: "Паспорта и заявления от каждого совершеннолетнего." },
      { title: "Документы детей, если они участвуют", text: "Свидетельства о рождении или паспорта несовершеннолетних." },
      { title: "Необходимые семейные данные", text: "Подтверждающие документы — по ситуации." },
      { title: "Документы по адресу", text: "Сведения о помещении и согласия, если требуются." },
      { title: "Дополнительные документы для состава семьи", text: "Уточним после разбора ситуации." },
    ],
    note: "Для семьи (2+ чел.) действует скидка 20%. Подача единым пакетом экономит время на посещения.",
  },
]

const ownerSteps = [
  { title: "Документ, удостоверяющий личность", text: "Паспорт собственника жилого помещения." },
  { title: "Документы / данные по квартире", text: "Правоустанавливающие документы или выписка — по ситуации." },
  { title: "Необходимое согласование оформления", text: "Согласие, если оно требуется для выбранного варианта." },
  { title: "Участие на тех этапах, где оно требуется", text: "Порядок участия согласуем заранее." },
]

const prepareSteps = [
  { title: "Проверяем вашу ситуацию", text: "Уточняем, кого нужно зарегистрировать и какой сценарий подходит." },
  { title: "Сверяем документы", text: "Смотрим, что уже есть и что ещё нужно подготовить." },
  { title: "Подсказываем, чего не хватает", text: "Объясняем, какие данные или документы необходимо добавить." },
  { title: "Переходим к оформлению", text: "Когда всё готово, двигаемся дальше по согласованному процессу." },
]

const mistakes = [
  {
    title: "Не хватает документа или данных",
    text: "Сверим комплект и отметим, что нужно добавить.",
  },
  {
    title: "Используется неактуальная версия документа",
    text: "Подскажем, какие сведения стоит обновить.",
  },
  {
    title: "Не согласована часть документов с собственником",
    text: "Заранее обсудим, что нужно с его стороны.",
  },
  {
    title: "Данные по адресу или заявителю не совпадают",
    text: "Сопоставим данные до перехода к оформлению.",
  },
]

const faqs = [
  {
    question: "Какие документы нужны для постоянной регистрации взрослому?",
    answer:
      "Базово понадобятся документы заявителя и документы по адресу. Точный список зависит от вашей ситуации и варианта оформления.",
  },
  {
    question: "Какие документы нужны для регистрации ребёнка?",
    answer:
      "Нужны документы ребёнка, данные родителя или законного представителя и документы по месту регистрации. Полный список зависит от возраста и конкретной ситуации.",
  },
  {
    question: "Какие документы нужны от собственника?",
    answer:
      "Понадобятся данные собственника и документы по квартире, а также необходимые согласования по выбранному варианту оформления.",
  },
  {
    question: "Можно ли подготовить документы заранее?",
    answer:
      "Да. Мы можем заранее сверить вашу ситуацию и подсказать, что лучше подготовить до начала оформления.",
  },
  {
    question: "Что делать, если своей квартиры в Москве нет?",
    answer:
      "Подберём вариант с собственником и объясним, какие документы потребуются от вас и с его стороны.",
  },
  {
    question: "Нужны ли оригиналы документов?",
    answer:
      "Это зависит от конкретного этапа оформления. До начала работы объясним, какие документы и в каком виде понадобятся в вашей ситуации.",
  },
  {
    question: "Что делать, если какого-то документа не хватает?",
    answer:
      "Сначала разберём комплект и скажем, чего именно не хватает и что нужно подготовить до следующего этапа.",
  },
]

export default function Dokumenty() {
  const [active, setActive] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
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
    <div className="min-h-screen bg-canvas pb-20">
      {/* Hero */}
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Документы" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <FileCheck2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  01 / Документы
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Документы для регистрации в Москве" stagger={0.06} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Расскажем, какие документы нужны именно в вашей ситуации, и поможем подготовить их без лишней
                  путаницы. Мы не государственное учреждение, решение принимает ГУВМ МВД России.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#situations" className="btn-primary">
                    Подобрать список документов <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#consultation" className="btn-outline">
                    Задать вопрос <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-6 text-sm text-muted">
                  Для взрослого · ребёнка · семьи · оформления с собственником
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="hero-arch relative aspect-[4/3] overflow-hidden border border-line bg-canvas shadow-soft">
                <img
                  src="/img/included.jpg"
                  alt="Папки с документами"
                  width={1600}
                  height={1132}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover photo-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-canvas/90 px-3 py-2 text-xs font-medium text-ink backdrop-blur">
                    <FileCheck2 className="h-4 w-4 text-accent" aria-hidden="true" />
                    Базовый список под вашу ситуацию
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Табы */}
      <section id="situations" className="scroll-mt-24 border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">02 / Выберите ситуацию</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Какие документы понадобятся
              </h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Базовый набор зависит от вашей ситуации. Выберите вариант слева — покажем подходящий список.
              </p>
              <div className="mt-6 rounded-lg border border-accent/25 bg-accent-soft p-5 text-sm leading-relaxed text-ink-500">
                Точный список уточним после короткого разговора и проверки вашей ситуации.
              </div>
              <Link to="/checklist" className="btn-outline mt-6 inline-flex">
                Открыть чек-лист <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                <div
                  role="tablist"
                  aria-label="Список документов по категориям"
                  className="mb-6 inline-flex flex-wrap items-center gap-1 rounded-md border border-line bg-canvas p-1"
                >
                  {tabs.map((t, i) => (
                    <button
                      key={t.id}
                      ref={(el) => {
                        refs.current[i] = el
                      }}
                      role="tab"
                      id={`doc-tab-${t.id}`}
                      aria-selected={active === i}
                      aria-controls={`doc-panel-${t.id}`}
                      tabIndex={active === i ? 0 : -1}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                      className={`rounded-[4px] px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                        active === i ? "bg-ink text-white" : "text-ink-500 hover:bg-surface hover:text-ink"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div
                  role="tabpanel"
                  id={`doc-panel-${tab.id}`}
                  aria-labelledby={`doc-tab-${tab.id}`}
                  className="rounded-lg border border-line bg-canvas p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
                    <h3 className="font-display text-xl font-semibold text-ink">{tab.label}</h3>
                    <span className="text-sm text-ink-500">{tab.subtitle}</span>
                  </div>
                  <ul className="mt-5 space-y-4">
                    {tab.items.map((item, i) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-3 animate-fade-up"
                        style={{ animationDelay: `${i * 60}ms` }}
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-surface">
                          <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                        </span>
                        <span className="leading-relaxed">
                          <span className="font-medium text-ink">{item.title}</span>
                          <span className="text-ink-500"> — {item.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-muted">{tab.note}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Со стороны собственника */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">03 / Со стороны собственника</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Что потребуется от собственника
              </h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Если оформление проходит по квартире собственника, понадобятся данные и документы с его стороны.
              </p>
              <div className="mt-6 rounded-lg border border-line bg-surface p-5 text-sm leading-relaxed text-ink-500">
                <span className="block font-semibold text-ink">Нет своей квартиры в Москве?</span>
                <span className="mt-2 block">
                  Собственное жильё для обращения к нам не обязательно. Подберём подходящий вариант с собственником,
                  объясним, какие документы нужны с обеих сторон, и подготовим вас к дальнейшему оформлению.
                </span>
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <div className="divide-y divide-line border-y border-line">
                {ownerSteps.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <article className="flex gap-5 py-5 sm:gap-8">
                      <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-500">{item.text}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Как подготовить документы */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">04 / Как подготовить документы</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Не просто отправим перечень
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Проверим, что уже есть, и подскажем, чего не хватает перед оформлением.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {prepareSteps.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Частые ошибки */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">05 / Частые ошибки</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Частые ошибки в документах
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Лучше проверить всё до начала оформления, чем возвращаться к документам в процессе.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {mistakes.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-surface p-6">
                  <TriangleAlert className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-6 text-sm leading-relaxed text-muted">
            Мы проверим комплект заранее и скажем, что стоит исправить или дополнить. Не передавайте оригиналы документов
            через открытые каналы до согласования безопасного порядка обмена.
          </Reveal>
        </div>
      </section>

      {/* 06 — FAQ */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">06 / Вопросы о документах</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Частые вопросы о документах
            </h2>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `dokumenty-faq-${index}`
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span className="flex items-center gap-3 font-display text-base font-semibold text-ink sm:text-lg">
                      <ChevronRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 0.72, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-5 pr-8 pl-7 text-sm leading-relaxed text-ink-500">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="consultation" className="scroll-mt-24 border-t border-white/10 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow eyebrow-dark">Консультация</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Поможем собрать документы для вашей ситуации
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — уточним вашу ситуацию и подскажем, какие документы нужно подготовить именно вам.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-canvas/60 sm:grid-cols-3">
              {["Проверим комплект", "Подскажем, чего не хватает", "Объясним порядок"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-canvas/50">
              <Link className="text-accent-soft underline underline-offset-2 hover:text-white" to="/ceny">
                Стоимость оформления
              </Link>
              <Link className="text-accent-soft underline underline-offset-2 hover:text-white" to="/oformlenie">
                Как проходит оформление
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <LeadForm source="dokumenty-page" serviceType="permanent" region="Москва" compact title="Проверить список документов" />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <div className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex max-w-wrap items-start gap-3 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            ООО «РегистрацияПРО», ИНН 7700000000, Москва. Перечни на странице — ориентир для первичного разговора, а
            не исчерпывающий список; точный состав документов зависит от ситуации. Мы не государственное учреждение,
            решение принимает ГУВМ МВД России. 100 000 ₽ — стоимость услуги по организации оформления, это не
            государственная пошлина. Мы не даём гарантий результата и точных сроков. Услуги по фиктивной регистрации
            не оказываются (ст. 322.2 УК РФ).
          </p>
        </div>
      </div>
    </div>
  )
}
