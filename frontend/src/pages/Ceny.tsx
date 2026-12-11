import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleDollarSign,
  FileText,
  Info,
  ShieldCheck,
  Users,
} from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"
import { Pricing } from "../components/home/Pricing"

const priceFactors = [
  {
    title: "Количество человек",
    text: "Для одного человека и для группы условия отличаются. Для семьи (2+ чел.) действует скидка 20%.",
  },
  {
    title: "Ситуация с жильём",
    text: "Если своего жилья в Москве нет, нужно подобрать подходящий вариант с собственником — это влияет на объём работы.",
  },
  {
    title: "Параметры адреса",
    text: "Перед оформлением проверяем квартиру и условия регистрации по выбранному адресу.",
  },
  {
    title: "Конкретная ситуация заявителя",
    text: "Состав документов и порядок оформления различаются. Итоговую сумму называем после короткого разговора.",
  },
]

const includes = [
  {
    title: "Подбор подходящего адреса",
    text: "Ищем вариант в Москве под вашу ситуацию.",
  },
  {
    title: "Проверка квартиры",
    text: "Проверяем данные по адресу до начала оформления.",
  },
  {
    title: "Согласование с собственником",
    text: "Обсуждаем условия и порядок действий заранее.",
  },
  {
    title: "Подготовка документов и сопровождение",
    text: "Помогаем подготовить документы и пройти оформление.",
  },
  {
    title: "Договор",
    text: "Стоимость и условия фиксируются до начала работ.",
  },
]

const comparison = [
  {
    row: "Адрес",
    low: "Чаще встречаются варианты с более ограниченным выбором адресов.",
    high: "Подбираем подходящий вариант в Москве под вашу ситуацию.",
  },
  {
    row: "Собственник",
    low: "Условия взаимодействия могут отличаться — их стоит уточнять заранее.",
    high: "Согласуем условия и порядок действий до начала работ.",
  },
  {
    row: "Что входит",
    low: "Нередко цена относится только к базовому оформлению без полного сопровождения.",
    high: "Подбор, проверка адреса, согласование и помощь с оформлением.",
  },
  {
    row: "Договор",
    low: "Перед оплатой важно проверить, какие условия в нём зафиксированы.",
    high: "Стоимость и условия фиксируются заранее.",
  },
]

const paymentSteps = [
  {
    title: "Обсуждаем условия",
    text: "Подбираем вариант под вашу задачу и уточняем состав услуги.",
  },
  {
    title: "Фиксируем договор",
    text: "Согласовываем стоимость и состав работы до начала оформления.",
  },
  {
    title: "Оплата",
    text: "Порядок оплаты определяется условиями договора и согласуется заранее.",
  },
  {
    title: "Оформление",
    text: "Готовим документы и сопровождаем процесс до завершения.",
  },
]

const faqs = [
  {
    question: "Сколько стоит постоянная регистрация в Москве?",
    answer:
      "Стоимость услуги по организации оформления начинается от 100 000 ₽ за одного человека. Итоговую сумму уточняем после того, как понимаем вашу ситуацию и количество человек.",
  },
  {
    question: "Почему указана цена «от 100 000 ₽»?",
    answer:
      "Потому что условия оформления различаются. На стоимость влияют количество человек, ситуация с жильём и выбранный вариант оформления.",
  },
  {
    question: "Есть ли скидка для семьи?",
    answer:
      "Да. Для семьи (2+ чел.) действует скидка 20%. Стоимость рассчитаем с учётом количества человек и условий оформления.",
  },
  {
    question: "Можно ли назвать точную цену сразу?",
    answer:
      "Обычно достаточно коротко обсудить вашу ситуацию и количество человек. После этого стоимость называем до начала оформления и фиксируем в договоре.",
  },
  {
    question: "Что входит в стоимость?",
    answer:
      "Подбор подходящего варианта, проверка адреса, согласование с собственником и помощь с подготовкой к оформлению. Подробный состав услуги показан выше на этой странице.",
  },
  {
    question: "Почему некоторые предложения стоят дешевле?",
    answer:
      "Сравнивать стоит не только цену. Имеют значение адрес, собственник, условия договора и то, что именно входит в услугу.",
  },
  {
    question: "Это государственная пошлина?",
    answer:
      "Нет. 100 000 ₽ — стоимость нашей услуги по организации оформления, а не государственная пошлина. Госпошлина и иные платежи государственных органов оплачиваются отдельно по их тарифам, если они предусмотрены.",
  },
]

function FaqList({ items, idPrefix }: { items: typeof faqs; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = open === index
        const panelId = `${idPrefix}-${index}`
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="font-display text-base font-semibold text-ink sm:text-lg">{item.question}</span>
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
                  <p className="max-w-3xl pb-5 pr-8 text-sm leading-relaxed text-ink-500">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default function Ceny() {
  return (
    <div className="min-h-screen bg-canvas pb-20">
      {/* Hero */}
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Цены" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <CircleDollarSign className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  01 / Цены
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Сколько стоит регистрация в Москве" stagger={0.06} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Берём на себя весь путь: подберём подходящий адрес, согласуем условия с собственником и поможем
                  пройти оформление. Помогаем с подготовкой, а решение принимает ГУВМ МВД России.
                </p>
                <div className="mt-8 flex flex-wrap items-end gap-6">
                  <div>
                    <span className="block text-sm text-muted">Цена услуги от</span>
                    <span className="mt-1 block font-display text-5xl font-normal tabular-nums text-ink sm:text-6xl">
                      100 000 ₽
                    </span>
                    <span className="mt-1 block text-sm text-ink-500">за одного человека</span>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent-soft px-4 py-3 text-sm font-semibold text-ink">
                    <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                    Для семьи (2+ чел.) — скидка 20%
                  </span>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#calculator" className="btn-primary">
                    Рассчитать стоимость <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#included" className="btn-outline">
                    Что входит в стоимость <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-8 flex max-w-2xl items-start gap-3 rounded-lg border border-line bg-surface p-4 text-sm leading-relaxed text-ink-500">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    100 000 ₽ — стоимость нашей услуги по организации оформления. Это не государственная пошлина.
                    Мы не государственное учреждение, решение принимает ГУВМ МВД России.
                  </span>
                </div>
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
                    <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                    Стоимость фиксируем в договоре
                  </span>
                  <span className="hidden rounded-sm bg-accent px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:inline">
                    от 100 000 ₽
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Один человек / семья */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">02 / Один человек / семья</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Сколько будет стоить в вашем случае
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Ниже — ориентировочные условия. Точную сумму называем после короткого разговора и фиксируем в договоре
              до начала работ.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-lg border border-line bg-canvas p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">01 / Для одного человека</span>
                <p className="mt-5 font-display text-4xl font-normal tabular-nums text-ink">от 100 000 ₽</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">
                  Регистрация в Москве для одного человека. Подберём вариант, согласуем условия с собственником и
                  поможем пройти оформление.
                </p>
                <a href="#consultation" className="btn-outline mt-6 inline-flex">
                  Обсудить вариант <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="h-full rounded-lg border border-accent/30 bg-accent-soft p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">02 / Для семьи</span>
                <p className="mt-5 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-normal text-ink">Скидка 20%</span>
                  <span className="text-sm text-ink-500">для семьи (2+ чел.)</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">
                  Если регистрация нужна нескольким членам семьи, рассчитаем стоимость с учётом количества человек и
                  условий оформления.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#calculator" className="btn-primary">
                    Рассчитать для семьи <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <LinkOutline to="/dlya-semi" label="Подробнее о семье" />
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — От чего зависит цена */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">03 / Почему цена «от»</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              От чего зависит цена
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Итоговая стоимость зависит от вашей ситуации. Поэтому точную сумму мы называем после короткого
              разговора — до начала оформления.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {priceFactors.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="grid gap-2 py-6 sm:grid-cols-[80px_1fr] sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <div className="sm:grid sm:grid-cols-[260px_1fr] sm:items-baseline sm:gap-6">
                    <h3 className="font-display text-xl font-normal text-ink">{item.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500 sm:mt-0">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Что входит */}
      <section id="included" className="scroll-mt-24 border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">04 / Что вы получаете</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Что входит в стоимость
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Вы платите не просто за адрес. Мы берём на себя работу от поиска подходящего варианта до подготовки
              к оформлению.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {includes.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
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

      {/* 05 — Сравнение */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">05 / Сравниваем условия</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Почему предлагают и за 30 000 ₽, и за 100 000 ₽
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              За разной ценой стоят разные условия. Мы работаем с проверенными адресами в Москве и берём на себя весь
              путь оформления — от подбора до документов.
            </p>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-lg border border-line">
              <div className="grid grid-cols-1 border-b border-line bg-surface sm:grid-cols-[160px_1fr_1fr]">
                <div className="hidden sm:block" aria-hidden="true" />
                <div className="border-line p-5 sm:border-r">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Базовое предложение</span>
                  <p className="mt-2 font-display text-xl font-semibold text-ink">30 000 ₽</p>
                </div>
                <div className="border-t border-line bg-accent-soft p-5 sm:border-t-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Наш подход</span>
                  <p className="mt-2 font-display text-xl font-semibold text-ink">100 000 ₽</p>
                </div>
              </div>
              {comparison.map((row) => (
                <div
                  key={row.row}
                  className="grid grid-cols-1 border-b border-line last:border-b-0 sm:grid-cols-[160px_1fr_1fr]"
                >
                  <div className="bg-surface px-5 py-4 text-sm font-semibold text-ink">{row.row}</div>
                  <div className="border-t border-line px-5 py-4 text-sm leading-relaxed text-ink-500 sm:border-l sm:border-t-0">
                    {row.low}
                  </div>
                  <div className="border-t border-line bg-accent/5 px-5 py-4 text-sm leading-relaxed text-ink sm:border-l sm:border-t-0">
                    {row.high}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center gap-4">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-500">
              Подбираем адрес под вашу ситуацию. Стоимость, состав услуги и порядок действий согласуем до начала
              оформления.
            </p>
            <Link to="/dogovor" className="btn-outline">
              Посмотреть условия договора <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 06 — Семейные условия */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">06 / Семейные условия</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Оформление всей семьёй может быть выгоднее
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Для семьи (2+ чел.) действует скидка 20%. Стоимость рассчитаем с учётом количества человек и условий
              оформления.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-500">
              {[
                "Скидка для семьи — 20%",
                "Несколько членов семьи — одно обращение",
                "Подбор адреса под состав семьи",
                "Единое сопровождение всей семьи",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#calculator" className="btn-primary">
                Рассчитать для семьи <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <LinkOutline to="/dlya-semi" label="Все условия для семьи" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-canvas p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-5">
                <span className="text-sm text-ink-500">Один человек</span>
                <span className="font-display text-2xl font-semibold tabular-nums text-ink">от 100 000 ₽</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <span className="text-sm text-ink-500">Семья (2+ чел.)</span>
                <span className="font-display text-2xl font-semibold tabular-nums text-accent">−20%</span>
              </div>
              <p className="border-t border-line pt-5 text-xs leading-relaxed text-muted">
                Расчёт предварительный и не является публичной офертой. Итоговые условия фиксируются в договоре до
                начала оказания услуг.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07 — Порядок оплаты */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">07 / Порядок оплаты</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Условия и оплата</h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Порядок оплаты обсуждается заранее и фиксируется вместе с остальными условиями договора.
            </p>
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paymentSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.06} className="h-full rounded-lg border border-line bg-surface p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08 — FAQ */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">08 / Вопросы о цене</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Вопросы о стоимости
            </h2>
          </Reveal>
          <FaqList items={faqs} idPrefix="ceny-faq" />
        </div>
      </section>

      {/* 09 — Калькулятор */}
      <div id="calculator" className="scroll-mt-24 bg-canvas">
        <section className="pt-16 md:pt-24">
          <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
            <Reveal className="flex items-center gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">09 / Расчёт стоимости</span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.06} className="mt-5 max-w-3xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Рассчитайте стоимость для вашего случая
              </h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Выберите тип регистрации, регион, срок и количество человек — калькулятор покажет ориентировочную
                сумму. Для семьи (2+ чел.) применяется скидка 20%.
              </p>
            </Reveal>
          </div>
        </section>
        <Pricing />
      </div>

      {/* CTA */}
      <section id="consultation" className="scroll-mt-24 border-t border-white/10 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow eyebrow-dark">Консультация</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Уточним стоимость для вашей ситуации
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — специалист уточнит количество человек, ситуацию с жильём и расскажет, из чего
              складывается стоимость. от 100 000 ₽ за одного человека, для семьи (2+ чел.) — скидка 20%.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-canvas/60 sm:grid-cols-2">
              {["Стоимость до начала работ", "Условия в договоре", "Без скрытых платежей", "Без обещаний результата"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                    {item}
                  </li>
                )
              )}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-canvas/50">
              Отправляя форму, вы соглашаетесь на обработку персональных данных. Перед обращением ознакомьтесь с{" "}
              <a className="text-accent-soft underline underline-offset-2 hover:text-white" href="/privacy">
                политикой конфиденциальности
              </a>
              .
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <LeadForm source="ceny-page" serviceType="permanent" region="Москва" compact title="Оставить номер для связи" />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <div className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex max-w-wrap items-start gap-3 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            ООО «РегистрацияПРО», ИНН 7700000000, Москва. Мы не государственное учреждение, решение принимает ГУВМ
            МВД России. 100 000 ₽ — стоимость услуги по организации оформления, это не государственная пошлина.
            Цены на сайте указаны как ориентировочные («от») и не являются публичной офертой; итоговая стоимость
            фиксируется в договоре. Мы не обещаем результат, точные сроки и не даём гарантий принятия решения.
            Услуги по фиктивной регистрации не оказываются (ст. 322.2 УК РФ).
          </p>
        </div>
      </div>
    </div>
  )
}

function LinkOutline({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="btn-outline">
      {label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  )
}
