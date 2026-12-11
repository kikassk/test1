import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileCheck2,
  Home,
  Users,
} from "lucide-react"
import { calculatePrice, CalculateResponse } from "../services/api"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"
import { PeopleGroup, peopleGroupMinimumCount, PeopleSelector } from "../components/PeopleSelector"

const steps = [
  {
    title: "Знакомимся с задачей",
    text: "Уточним, кому из членов семьи нужна регистрация и какие обстоятельства важно учесть.",
  },
  {
    title: "Проверяем условия",
    text: "Объясним требования к адресу, документам и участию собственника до начала оформления.",
  },
  {
    title: "Собираем документы",
    text: "Составим понятный перечень для взрослых и детей с учётом вашей ситуации.",
  },
  {
    title: "Согласуем порядок действий",
    text: "Зафиксируем состав услуги, стоимость и дальнейшие шаги в договоре.",
  },
  {
    title: "Сопровождаем обращение",
    text: "Поможем подготовиться к подаче документов и объясним, как проверять статус обращения.",
  },
]

const familyTypes = [
  {
    title: "Пара",
    text: "Обсудим документы и обстоятельства каждого взрослого, чтобы составить общий план.",
  },
  {
    title: "Родители и дети",
    text: "Отдельно проверим, какие документы понадобятся взрослым и несовершеннолетним.",
  },
  {
    title: "Один родитель с ребёнком",
    text: "Разберём семейную ситуацию и заранее обозначим вопросы, которые нужно уточнить.",
  },
  {
    title: "Большая семья",
    text: "Зафиксируем число участников и проверим, какие условия применимы к каждому.",
  },
]

const adultDocuments = [
  "Паспорт",
  "Заявление и сведения по выбранному основанию",
  "Документы на жилое помещение или согласие собственника — если требуются",
]

const childDocuments = [
  "Свидетельство о рождении",
  "Паспорт ребёнка, если выдан",
  "Документы родителя или законного представителя",
]

const faqs = [
  {
    question: "Можно ли оформить регистрацию нескольким членам семьи?",
    answer:
      "Возможность и порядок зависят от основания, типа регистрации, документов и требований к жилому помещению. Сначала разберём обстоятельства каждого участника; решение принимает уполномоченный государственный орган.",
  },
  {
    question: "Какие документы подготовить?",
    answer:
      "Базовый список обычно включает документы, удостоверяющие личность, и сведения об основании проживания. Для детей, собственников жилья и отдельных ситуаций перечень может отличаться — точный список дадим после консультации.",
  },
  {
    question: "Нужно ли согласие собственника?",
    answer:
      "Это зависит от вида регистрации и правового основания проживания. Если согласие необходимо, порядок и участие собственника обсуждаются заранее.",
  },
  {
    question: "Как рассчитывается стоимость для семьи?",
    answer:
      "Предварительная сумма зависит от выбранной услуги, региона, срока и количества человек. Для двух и более человек в калькуляторе применяется семейная скидка 20%; расчёт для категории «5+» показан для пяти человек и требует уточнения по фактическому составу.",
  },
  {
    question: "Можно ли оформить ребёнка отдельно от родителей?",
    answer:
      "Правила зависят от возраста ребёнка, места проживания и документов родителей. Мы уточним вашу ситуацию и подскажем, какие вопросы следует проверить до подачи.",
  },
  {
    question: "Вы гарантируете результат или срок?",
    answer:
      "Нет. Мы помогаем разобраться с документами и порядком действий, но не принимаем решений за государственный орган и не можем гарантировать его решение или точный срок.",
  },
]

const applicationSteps = [
  {
    title: "Заявка сохраняется",
    text: "После отправки вы увидите номер заявки и ссылку, по которой можно проверить её этап.",
  },
  {
    title: "Специалист связывается",
    text: "Уточним состав семьи, регион и обстоятельства проживания, чтобы понять, какие условия нужно проверить.",
  },
  {
    title: "Согласуем дальнейшие действия",
    text: "Объясним документы, порядок работы и точную стоимость до начала оказания услуг.",
  },
]

export default function Family() {
  const [people, setPeople] = useState<PeopleGroup>("1")
  const [quote, setQuote] = useState<CalculateResponse | null>(null)
  const [quoteLoading, setQuoteLoading] = useState(true)
  const [quoteError, setQuoteError] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    let active = true
    setQuoteLoading(true)
    setQuoteError(null)
    calculatePrice({
      service_type: "permanent",
      region: "Москва",
      duration_days: 0,
      people_group: people,
    })
      .then((response) => {
        if (active) setQuote(response.data)
      })
      .catch(() => {
        if (active) {
          setQuote(null)
          setQuoteError("Не удалось загрузить расчёт. Стоимость можно уточнить у специалиста.")
        }
      })
      .finally(() => {
        if (active) setQuoteLoading(false)
      })
    return () => {
      active = false
    }
  }, [people])

  return (
    <div className="min-h-screen bg-canvas pb-20">
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Для семьи" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Решение для семьи
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Регистрация для семьи. Один понятный план." stagger={0.08} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Разберём состав семьи, проверим требования к документам и заранее объясним порядок действий. Помогаем с подготовкой, а решение принимает государственный орган.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Обсудить ситуацию <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#process" className="btn-outline">
                    Посмотреть этапы <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Отдельный перечень для взрослых и детей", "Условия до начала работы", "Без обещаний решения за госорган"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="hero-arch relative aspect-[4/3] overflow-hidden border border-line bg-canvas shadow-soft">
                <img
                  src="/img/hero.jpg"
                  alt="Светлая гостиная в жилом доме"
                  width={1600}
                  height={1195}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover photo-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-canvas/90 px-3 py-2 text-xs font-medium text-ink backdrop-blur">
                    <Home className="h-4 w-4 text-accent" aria-hidden="true" />
                    Сначала проверяем условия
                  </span>
                  <span className="hidden rounded-sm bg-accent px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:inline">
                    Для 5+ участников — скидка 20%
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 max-w-2xl">
            <span className="eyebrow eyebrow-dark">Порядок работы</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Пять последовательных шагов
            </h2>
            <p className="mt-4 leading-relaxed text-canvas/65">
              Сначала выясняем, подходит ли выбранный путь вашей семье, и только после этого обсуждаем документы и дальнейшие действия.
            </p>
          </Reveal>
          <ol className="relative max-w-4xl border-l border-white/15 pl-6 sm:pl-10">
            {steps.map((step, index) => (
              <li key={step.title} className="relative border-b border-white/10 last:border-b-0">
                <span className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full border-2 border-accent-soft bg-ink sm:-left-[51px]" aria-hidden="true" />
                <Reveal delay={index * 0.06} className="grid gap-2 py-6 sm:grid-cols-[100px_1fr] sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent-soft">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-normal text-canvas">{step.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-canvas/60">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="family-price" className="scroll-mt-24 border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Расчёт для семьи</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Сумма зависит от числа участников
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Выберите группу, чтобы увидеть предварительный расчёт. Для пяти и более человек применяется скидка 20%.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Значение «5+» рассчитывается по минимальному количеству — пяти участникам. Итог подтвердим после уточнения состава и ситуации.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-white/10 bg-ink p-6 text-canvas shadow-pop sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-normal text-canvas">Москва · постоянная регистрация</h3>
                  <p className="mt-1 text-sm text-canvas/60">Предварительная стоимость для группы</p>
                </div>
                <div className="rounded-md border border-line bg-surface p-1">
                  <PeopleSelector value={people} onChange={setPeople} />
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-6" aria-live="polite">
                <div>
                  {quoteLoading ? (
                    <p className="text-sm text-canvas/55" role="status">Обновляем расчёт…</p>
                  ) : quote ? (
                    <>
                      <span className="block text-xs font-medium uppercase tracking-wide text-canvas/55">
                        Ориентировочно от
                      </span>
                      <span className="mt-1 block font-display text-4xl font-normal tabular-nums text-canvas">
                        {quote.total_price.toLocaleString("ru-RU")} ₽
                      </span>
                      {quote.discount_percent > 0 && (
                        <span className="mt-1 block text-sm font-medium text-accent-soft">
                          Скидка {quote.discount_percent}% · до скидки {(quote.price * quote.people_count).toLocaleString("ru-RU")} ₽
                        </span>
                      )}
                    </>
                  ) : (
                    <p className="max-w-md text-sm text-canvas/55" role="status">
                      {quoteError ?? "Стоимость можно уточнить у специалиста."}
                    </p>
                  )}
                </div>
                <a href="#consultation" className="btn-primary !bg-accent">
                  Уточнить условия <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-canvas/45">
                Расчёт предварительный и не является публичной офертой. Условия фиксируются в договоре до начала оказания услуг.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="application-flow" className="scroll-mt-24 border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-4">
            <span className="eyebrow">После отправки</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Как проходит приём заявки
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Заявка поступает специалисту для первичного разбора. До консультации не отправляйте оригиналы документов или их копии.
            </p>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {applicationSteps.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 0.06} className="flex gap-5 py-5 sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 max-w-2xl">
            <span className="eyebrow">Состав семьи</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              У каждого участника могут быть свои требования
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Обсудим обстоятельства семьи и заранее отметим, что нужно проверить по каждому человеку.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {familyTypes.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <div className="flex-1 sm:grid sm:grid-cols-[220px_1fr] sm:items-baseline sm:gap-6">
                    <h3 className="font-display text-xl font-normal text-ink">{item.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500 sm:mt-0">{item.text}</p>
                  </div>
                  <Users className="hidden h-5 w-5 text-accent sm:block" aria-hidden="true" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">Подготовка</span>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Документы для взрослых и детей
              </h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Перечень зависит от вида регистрации, возраста участников и основания проживания. Ниже — ориентир для первичного разговора, а не исчерпывающий список.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-6 overflow-hidden rounded-lg border border-line bg-canvas">
              <img
                src="/img/documents.jpg"
                alt="Документы и ручка на столе"
                width={1600}
                height={1067}
                loading="lazy"
                className="h-56 w-full object-cover photo-warm"
              />
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {[
              { title: "Совершеннолетним", items: adultDocuments },
              { title: "Детям", items: childDocuments },
            ].map((group, index) => (
              <Reveal key={group.title} delay={index * 0.07}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <FileCheck2 className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">{group.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-500">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.12} className="sm:col-span-2">
              <div className="rounded-lg border border-accent/25 bg-accent/5 p-5 text-sm leading-relaxed text-ink-500">
                Не передавайте оригиналы документов и персональные данные через открытые каналы до согласования безопасного порядка обмена.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Жилое помещение</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Проверяем основание и согласия
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
              <p className="leading-relaxed text-ink-500">
                Возможность регистрации связана с законным основанием проживания и требованиями к конкретному помещению. Если требуется согласие собственника, его участие и порядок оформления обсуждаются заранее. Мы не обещаем адрес или результат без предварительной проверки условий.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Основание проживания", "Документы на помещение", "Необходимые согласия", "Порядок подачи"].map((item) => (
                  <div key={item} className="flex items-center gap-2 border-t border-line pt-3 text-sm text-ink">
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow">Сроки и результат</span>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Срок зависит от документов и процедуры
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-500">
                На продолжительность влияют готовность документов, способ подачи и регламент ведомства. После проверки ситуации расскажем, какие этапы предстоят; точную дату и решение государственного органа гарантировать нельзя.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-line bg-canvas p-6">
                <p className="text-sm font-semibold text-ink">До начала работ согласуем:</p>
                <ul className="mt-4 space-y-3 text-sm text-ink-500">
                  {["объём сопровождения", "перечень документов", "стоимость и порядок оплаты"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal className="mb-8">
            <span className="eyebrow">Ответы</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Частые вопросы семей
            </h2>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `family-faq-${index}`
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span className="font-display text-base font-semibold text-ink sm:text-lg">{item.question}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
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
                        <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-ink-500">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-24 border-t border-white/10 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow eyebrow-dark">Первичная консультация</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Обсудим, что подойдёт вашей семье
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон и выберите группу участников выше. Специалист уточнит ситуацию и расскажет, какие документы нужно подготовить.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-canvas/50">
              Отправляя форму, вы соглашаетесь на обработку персональных данных. Перед обращением ознакомьтесь с{" "}
              <a className="text-accent-soft underline underline-offset-2 hover:text-white" href="/privacy">политикой конфиденциальности</a>.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <LeadForm
              source="family-page"
              peopleCount={peopleGroupMinimumCount(people)}
              peopleGroup={people}
              serviceType="permanent"
              compact
              title="Оставить номер для связи"
            />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
