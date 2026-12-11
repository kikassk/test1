import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Baby, Check, ChevronDown, FileCheck2, Users } from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"
import { PeopleGroup, PeopleSelector, peopleGroupMinimumCount } from "../components/PeopleSelector"
import { SectionHead } from "../components/home/SectionHead"

const BASE_PRICE = 100000

const steps = [
  {
    title: "Обсуждаем ситуацию",
    text: "Уточняем возраст ребёнка, состав семьи и особенности оформления.",
  },
  {
    title: "Подбираем адрес",
    text: "Рассматриваем подходящий жилой вариант в Москве с учётом вашей ситуации.",
  },
  {
    title: "Проверяем и согласовываем",
    text: "Уточняем данные по адресу и необходимые условия оформления.",
  },
  {
    title: "Документы и договор",
    text: "Разбираем документы ребёнка и родителей и фиксируем согласованные условия.",
  },
  {
    title: "Переходим к оформлению",
    text: "Помогаем пройти дальнейшие этапы по согласованному порядку.",
  },
]

const childDocuments = [
  "Свидетельство о рождении",
  "Паспорт ребёнка, если он уже получен",
  "Заявление и данные для оформления",
  "Дополнительные документы по ситуации",
]

const parentDocuments = [
  "Паспорт родителя или законного представителя",
  "Заявление и данные для оформления",
  "Документы по выбранному основанию",
  "Дополнительные документы при необходимости",
]

const ageCases = [
  {
    title: "Ребёнок младшего возраста",
    text: "Документы ребёнка и документы родителя или законного представителя.",
  },
  {
    title: "Если у ребёнка уже есть паспорт",
    text: "Учитываем паспорт ребёнка и остальные документы по ситуации.",
  },
  {
    title: "Индивидуальная ситуация",
    text: "Если есть особенности семейного сценария, обсуждаем их заранее до начала оформления.",
  },
]

const audienceCards = [
  {
    title: "Только ребёнок",
    text: "Если постоянная регистрация нужна несовершеннолетнему — разберём документы ребёнка и участие родителей.",
  },
  {
    title: "Ребёнок и родители",
    text: "Если оформляется вся семья, рассмотрим общий вариант и подберём условия сразу под несколько человек.",
  },
  {
    title: "Для школы и учёбы",
    text: "Объясним, какие вопросы обычно связаны с регистрацией при устройстве ребёнка в образовательное учреждение.",
  },
  {
    title: "Переезд в Москву",
    text: "Если семья переезжает в столицу, проверим условия заранее и обозначим порядок действий.",
  },
]

const faqs = [
  {
    question: "С какого возраста можно оформить постоянную прописку ребёнку?",
    answer:
      "Порядок оформления зависит от возраста ребёнка и семейной ситуации. Сначала уточним ваш случай и подскажем, какие документы понадобятся. Решение принимает ГУВМ МВД России.",
  },
  {
    question: "Какие документы нужны для ребёнка?",
    answer:
      "Базовый список зависит от возраста. Обычно учитываются документы ребёнка, данные родителя или представителя и документы по выбранному адресу. Точный перечень дадим после консультации.",
  },
  {
    question: "Нужно ли участие обоих родителей?",
    answer:
      "Это зависит от конкретной семейной ситуации и порядка оформления. До начала работы объясним, чьё участие и какие документы понадобятся именно в вашем случае.",
  },
  {
    question: "Можно ли оформить ребёнка по адресу одного из родителей?",
    answer:
      "Рассмотрим вашу ситуацию и выбранный адрес и объясним возможный порядок оформления. Возможность и условия зависят от документов и требований к жилому помещению.",
  },
  {
    question: "Сколько стоит прописка ребёнка?",
    answer:
      "Стоимость услуги по организации оформления — от 100 000 ₽ за одного человека. Для семьи от двух человек действует скидка 20%. Итоговые условия зависят от выбранного варианта и ситуации.",
  },
  {
    question: "Обязательно ли согласие собственника?",
    answer:
      "Если оформление связано с адресом собственника, его участие и необходимые согласования зависят от выбранного варианта. Порядок обсуждаем заранее.",
  },
  {
    question: "Сколько занимает оформление?",
    answer:
      "Срок зависит от согласования адреса, возраста ребёнка, готовности документов и особенностей вашей ситуации. Точную дату и решение государственного органа гарантировать нельзя.",
  },
  {
    question: "Вы гарантируете результат?",
    answer:
      "Нет. Мы не государственное учреждение и не принимаем решений за ГУВМ МВД России. Мы помогаем с подготовкой и организацией оформления, но не обещаем результат, сроки и решение ведомства.",
  },
]

function familyQuote(count: number) {
  const total = BASE_PRICE * count
  const discount = count >= 2 ? Math.round(total * 0.2) : 0
  return { total, discount, final: total - discount }
}

export default function PropiskaRebenka() {
  const [people, setPeople] = useState<PeopleGroup>("1")
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const count = peopleGroupMinimumCount(people)
  const quote = useMemo(() => familyQuote(count), [count])

  return (
    <div className="min-h-screen bg-canvas pb-20">
      {/* 01 / Hero */}
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Прописка ребёнка" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  01 / Прописка ребёнка
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Постоянная прописка ребёнка в Москве" stagger={0.08} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Поможем подготовить постоянную регистрацию ребёнку в Москве: разберём документы ребёнка и родителей, объясним порядок действий и условия. Решение принимает ГУВМ МВД России.
                </p>
                <div className="mt-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-line bg-canvas px-5 py-4">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted">Стоимость услуги</span>
                  <span className="font-display text-3xl tabular-nums text-ink">от 100 000 ₽</span>
                  <span className="text-sm text-ink-500">за человека</span>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Уточнить условия для ребёнка <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#process" className="btn-outline">
                    Как это работает <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Учитываем возраст ребёнка", "Подбираем подходящий адрес", "Помогаем с документами"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="hero-arch relative aspect-[4/3] overflow-hidden border border-line bg-canvas shadow-card">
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
                    <Baby className="h-4 w-4 text-accent" aria-hidden="true" />
                    Сначала уточняем возраст ребёнка
                  </span>
                  <span className="hidden rounded-sm bg-accent px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:inline">
                    Для семьи 2+ — скидка 20%
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 / Этапы */}
      <section id="process" className="scroll-mt-24 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="02"
            label="Как проходит оформление"
            tone="dark"
            title="Этапы оформления прописки ребёнка"
            sub="Сначала разбираем вашу ситуацию, затем подбираем подходящий вариант и объясняем, какие действия и документы понадобятся."
            className="mb-10"
          />
          <ol className="relative max-w-4xl border-l border-white/15 pl-6 sm:pl-10">
            {steps.map((step, index) => (
              <li key={step.title} className="relative border-b border-white/10 last:border-b-0">
                <span className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full border-2 border-accent-soft bg-ink sm:-left-[51px]" aria-hidden="true" />
                <Reveal delay={index * 0.06} className="grid gap-2 py-6 sm:grid-cols-[100px_1fr] sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent-soft">0{index + 1}</span>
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

      {/* 03 / Документы */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHead
              num="03"
              label="Какие документы нужны"
              title="Документы для оформления ребёнка"
              sub="Список зависит от возраста ребёнка и вашей семейной ситуации. После короткого разговора подскажем точный перечень — ниже ориентир, а не исчерпывающий список."
            />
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
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { title: "Для ребёнка", items: childDocuments },
              { title: "Для родителей", items: parentDocuments },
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

      {/* 04 / Стоимость */}
      <section id="price" className="scroll-mt-24 border-y border-line bg-canvas py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              04 / Стоимость оформления
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Сколько стоит прописка ребёнка
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Стоимость зависит от выбранного адреса, возраста ребёнка и вашей ситуации. Выберите количество человек, чтобы увидеть предварительный расчёт: для двух и более человек применяется скидка 20%.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              100 000 ₽ — стоимость услуги по организации оформления, не госпошлина. Госпошлина и иные платежи оплачиваются отдельно по установленным тарифам.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-ink p-6 text-canvas shadow-pop sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-normal text-canvas">Москва · постоянная регистрация</h3>
                  <p className="mt-1 text-sm text-canvas/60">Предварительная стоимость для ребёнка и семьи</p>
                </div>
                <div className="rounded-md border border-line bg-surface p-1">
                  <PeopleSelector value={people} onChange={setPeople} />
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-6" aria-live="polite">
                <div>
                  <span className="block text-xs font-medium uppercase tracking-wide text-canvas/55">Ориентировочно от</span>
                  <span className="mt-1 block font-display text-4xl font-normal tabular-nums text-canvas">
                    {quote.final.toLocaleString("ru-RU")} ₽
                  </span>
                  {quote.discount > 0 && (
                    <span className="mt-1 block text-sm font-medium text-accent-soft">
                      Скидка 20% · до скидки {quote.total.toLocaleString("ru-RU")} ₽
                    </span>
                  )}
                </div>
                <a href="#consultation" className="btn-primary !bg-accent">
                  Узнать точную стоимость <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-canvas/45">
                Расчёт предварительный и не является публичной офертой. Условия фиксируются в договоре до начала оказания услуг.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05 / Возраст и участие родителей */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="05"
            label="Особенности по возрасту"
            title="Учитываем возраст ребёнка и участие родителей"
            sub="Набор документов и порядок действий может отличаться в зависимости от возраста и семейной ситуации. Поэтому сначала уточняем обстоятельства и объясняем, кто участвует в оформлении."
          />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {ageCases.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <div className="flex-1 sm:grid sm:grid-cols-[260px_1fr] sm:items-baseline sm:gap-6">
                    <h3 className="font-display text-xl font-normal text-ink">{item.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500 sm:mt-0">{item.text}</p>
                  </div>
                  <Baby className="hidden h-5 w-5 text-accent sm:block" aria-hidden="true" />
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-8 rounded-lg border border-line bg-surface p-6">
            <p className="text-sm font-semibold text-ink">До начала работ согласуем:</p>
            <ul className="mt-4 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
              {["кто участвует в оформлении", "перечень документов", "стоимость и порядок оплаты"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 06 / Для кого */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="06"
            label="Для кого подойдёт"
            title="Если прописка нужна ребёнку и родителям"
            sub="Оформление для нескольких членов семьи рассмотрим отдельно: подберём вариант с учётом количества человека и состава семьи."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audienceCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6 shadow-card">
                  <Users className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12} className="mt-8 flex flex-wrap items-center gap-6 rounded-lg border border-accent/25 bg-accent/5 p-6">
            <div>
              <span className="font-display text-4xl tabular-nums text-accent">20%</span>
              <span className="ml-3 text-sm font-medium text-ink">скидка для семьи от двух человек</span>
            </div>
            <a href="#price" className="btn-outline">
              Рассчитать условия <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal className="mb-8">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              07 / Частые вопросы
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Вопросы о прописке ребёнка
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Ответим на самые частые вопросы. Если не нашли нужный ответ, оставьте заявку — разберём вашу ситуацию.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `rebenok-faq-${index}`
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

      {/* CTA + LeadForm */}
      <section id="consultation" className="scroll-mt-24 border-t border-white/10 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow eyebrow-dark">Консультация</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Обсудим оформление прописки ребёнка
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — уточним возраст ребёнка, вашу семейную ситуацию и расскажем, какие документы нужно подготовить. Мы не государственное учреждение; решение принимает ГУВМ МВД России.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-canvas/50">
              Отправляя форму, вы соглашаетесь на обработку персональных данных. Перед обращением ознакомьтесь с{" "}
              <a className="text-accent-soft underline underline-offset-2 hover:text-white" href="/privacy">
                политикой конфиденциальности
              </a>
              .
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <LeadForm
              source="propiska-rebenka"
              peopleCount={count}
              peopleGroup={people}
              serviceType="permanent"
              compact
              title="Оставить номер для связи"
            />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <section className="border-t border-line bg-canvas py-10">
        <div className="mx-auto max-w-wrap space-y-2 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <p>Мы не государственное учреждение. Решение по регистрации принимает ГУВМ МВД России.</p>
          <p>
            100 000 ₽ — стоимость услуги по организации оформления, не госпошлина. Госпошлина и иные официальные платежи оплачиваются отдельно по установленным тарифам.
          </p>
          <p>
            Мы не обещаем результат, сроки и решение государственного органа. Информация на странице носит справочный характер и не является публичной офертой.
          </p>
          <p>ООО «РегистрацияПРО» · Москва · +7 (495) 000-00-00</p>
        </div>
      </section>
    </div>
  )
}
