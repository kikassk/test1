import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Check, ChevronDown, FileCheck2, Leaf, MapPin, Users } from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"
import { PeopleGroup, PeopleSelector, peopleGroupMinimumCount } from "../components/PeopleSelector"
import { SectionHead } from "../components/home/SectionHead"

const BASE_PRICE = 100000

const steps = [
  {
    title: "Обсуждаем ситуацию",
    text: "Уточняем вашу задачу, состав семьи и основные пожелания.",
  },
  {
    title: "Подбираем вариант",
    text: "Рассматриваем подходящие варианты в Новой Москве с учётом вашей ситуации.",
  },
  {
    title: "Проверяем и согласовываем",
    text: "Проверяем доступные документы и согласовываем условия оформления.",
  },
  {
    title: "Подготавливаем документы",
    text: "Помогаем собрать необходимый комплект для дальнейшего оформления.",
  },
  {
    title: "Сопровождаем процесс",
    text: "Подсказываем дальнейшие действия и остаёмся на связи на согласованных этапах.",
  },
]

const advantages = [
  {
    title: "Современный жилой фонд",
    text: "Новые дома, жилые комплексы и благоустроенные территории.",
  },
  {
    title: "Городская инфраструктура",
    text: "Школы, детские сады, поликлиники, магазины и другие городские объекты.",
  },
  {
    title: "Транспортная доступность",
    text: "Развивающаяся дорожная и общественная транспортная инфраструктура.",
  },
  {
    title: "Разные варианты жилья",
    text: "В зависимости от доступности можно рассматривать разные типы жилых объектов.",
  },
  {
    title: "Зелёные жилые районы",
    text: "Парки, прогулочные пространства и новые благоустроенные дворы.",
  },
]

const serviceItems = [
  "Консультация и разбор ситуации",
  "Подбор подходящего варианта",
  "Проверка документов и условий",
  "Помощь с подготовкой документов",
  "Сопровождение по этапам оформления",
  "Ответы на вопросы в процессе",
]

const addressCards = [
  {
    title: "Жилые комплексы",
    text: "Современные жилые дома и комплексы в районах Новой Москвы.",
  },
  {
    title: "Отдельные квартиры",
    text: "Варианты в жилых помещениях, подходящих под согласованные условия.",
  },
  {
    title: "Разные форматы",
    text: "Подбор зависит от состава заявителей и конкретной ситуации.",
  },
  {
    title: "Проверка перед оформлением",
    text: "До начала дальнейших действий проверяем доступные документы и условия.",
  },
]

const audienceCards = [
  {
    title: "Для одного человека",
    text: "Если нужна постоянная регистрация в Москве для работы, переезда или личных задач.",
  },
  {
    title: "Для семьи",
    text: "Если оформление требуется нескольким членам семьи — для двух и более человек скидка 20%.",
  },
  {
    title: "Для переезда в Москву",
    text: "Если планируете жить, работать или решать бытовые задачи в столице.",
  },
  {
    title: "Без собственной квартиры",
    text: "Если своей недвижимости в Москве нет — рассмотрим вариант с собственником.",
  },
]

const faqs = [
  {
    question: "Чем Новая Москва отличается от старой Москвы?",
    answer:
      "Новая Москва — это территории, входящие в состав Москвы: Троицкий и Новомосковский административные округа (ТиНАО). Здесь рассматривается именно московская регистрация, а не регистрация в Московской области.",
  },
  {
    question: "Можно ли оформить постоянную прописку в Новой Москве без своей квартиры?",
    answer:
      "Такой сценарий можно обсудить. Сначала разбираем ситуацию и рассматриваем подходящий вариант с участием собственника. Решение принимает ГУВМ МВД России.",
  },
  {
    question: "Какие документы понадобятся?",
    answer:
      "Базовый список зависит от состава заявителей и ситуации. После первичного разбора дадим перечень именно для вашего случая.",
  },
  {
    question: "Можно ли оформить прописку для семьи?",
    answer:
      "Да, семейный сценарий рассматривается отдельно. Для семьи от двух человек действует скидка 20% на услугу по организации оформления.",
  },
  {
    question: "Сколько стоит прописка в Новой Москве?",
    answer:
      "Базовая стоимость услуги — от 100 000 ₽ за одного человека. Это не госпошлина: 100 000 ₽ — стоимость услуги по организации оформления. Итог зависит от ситуации и выбранного варианта.",
  },
  {
    question: "Сколько времени занимает оформление?",
    answer:
      "Срок зависит от подбора и согласования варианта, документов и особенностей ситуации. Точный порядок уточняем после консультации; точную дату и решение ведомства гарантировать нельзя.",
  },
  {
    question: "Можно ли оформить ребёнка?",
    answer:
      "Да, но детский сценарий имеет свои особенности по документам и участию родителей. Их разберём отдельно в вашей ситуации.",
  },
  {
    question: "Вы гарантируете результат?",
    answer:
      "Нет. Мы не государственное учреждение и не принимаем решений за ГУВМ МВД России. Помогаем с подготовкой и организацией оформления, но не обещаем результат, сроки и решение ведомства.",
  },
]

function familyQuote(count: number) {
  const total = BASE_PRICE * count
  const discount = count >= 2 ? Math.round(total * 0.2) : 0
  return { total, discount, final: total - discount }
}

export default function NovayaMoskva() {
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
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Новая Москва" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  01 / О Новой Москве
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Постоянная прописка в Новой Москве" stagger={0.08} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Поможем подобрать подходящий вариант постоянной регистрации в Новой Москве. Объясним условия, подготовим документы и сопроводим оформление. Решение принимает ГУВМ МВД России.
                </p>
                <div className="mt-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-line bg-canvas px-5 py-4">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted">Стоимость услуги</span>
                  <span className="font-display text-3xl tabular-nums text-ink">от 100 000 ₽</span>
                  <span className="text-sm text-ink-500">за человека</span>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Подобрать вариант <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#process" className="btn-outline">
                    Как это работает <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Подбираем подходящий вариант", "Консультируем по вашей ситуации", "Сопровождаем на этапах"].map((item) => (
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
                  alt="Современный жилой квартал"
                  width={1600}
                  height={1195}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover photo-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-canvas/90 px-3 py-2 text-xs font-medium text-ink backdrop-blur">
                    <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                    Новая Москва — часть города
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
            title="Этапы оформления прописки в Новой Москве"
            sub="Берём на себя организацию процесса и сопровождаем вас на каждом этапе — от первичного разбора ситуации до дальнейшего оформления."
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

      {/* 03 / Преимущества */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="03"
            label="Почему выбирают Новую Москву"
            title="Преимущества постоянной прописки в Новой Москве"
            sub="Новая Москва — это районы Москвы с современной жилой застройкой, новой инфраструктурой и развивающейся городской средой."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6 shadow-card">
                  <Leaf className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.28}>
              <div className="h-full rounded-lg border border-accent/25 bg-accent/5 p-6 text-sm leading-relaxed text-ink-500">
                Новая Москва — часть города Москвы, а не Московской области. Речь о Троицком и Новомосковском административных округах (ТиНАО). Здесь рассматриваем именно московскую регистрацию; конкретные условия зависят от выбранного жилого адреса.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 / Что входит в сопровождение */}
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHead
              num="04"
              label="Что входит в стоимость"
              title="Полное сопровождение оформления"
              sub="Мы берём на себя основные организационные вопросы и объясняем, что потребуется на каждом этапе. Ниже — состав услуги по организации оформления."
            />
            <Reveal delay={0.08} className="mt-6 overflow-hidden rounded-lg border border-line bg-surface">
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
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="h-full rounded-lg border border-line bg-surface p-6 sm:p-8">
              <FileCheck2 className="h-5 w-5 text-accent" aria-hidden="true" />
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {serviceItems.map((item) => (
                  <li key={item} className="flex gap-2 border-t border-line pt-3 text-sm leading-relaxed text-ink-500">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg border border-accent/25 bg-accent/5 p-5 text-sm leading-relaxed text-ink-500">
                100 000 ₽ — стоимость услуги по организации оформления, не госпошлина. Мы не государственное учреждение; решение принимает ГУВМ МВД России.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05 / Стоимость */}
      <section id="price" className="scroll-mt-24 border-y border-line bg-canvas py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              05 / Стоимость оформления
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Сколько стоит прописка в Новой Москве
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Стоимость зависит от выбранного варианта, состава заявителей и конкретной ситуации. Для двух и более человек применяется скидка 20%.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Точные условия обсуждаем после первичного разбора. Госпошлина и иные платежи оплачиваются отдельно по установленным тарифам.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-ink p-6 text-canvas shadow-pop sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-normal text-canvas">Новая Москва · постоянная регистрация</h3>
                  <p className="mt-1 text-sm text-canvas/60">Предварительная стоимость для группы</p>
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

      {/* 06 / Варианты адресов */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="06"
            label="Какие варианты рассматриваем"
            title="Варианты адресов в Новой Москве"
            sub="Наличие уточняем при обращении. Конкретный адрес и условия согласовываем индивидуально."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addressCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-surface p-6 shadow-card">
                  <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 / Кому подойдёт */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="07"
            label="Кому подойдёт"
            title="Постоянная прописка в Новой Москве для разных ситуаций"
            sub="Подберём сценарий с учётом вашей ситуации — от одного человека до всей семьи."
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
              08 / Частые вопросы
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Вопросы о прописке в Новой Москве
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Ответим на самые частые вопросы. Если не нашли нужный ответ, оставьте заявку — разберём вашу ситуацию.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `novaya-moskva-faq-${index}`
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
              Обсудим ваш вариант в Новой Москве
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — расскажем об условиях, доступных сценариях и подскажем, с чего начать оформление. Мы не государственное учреждение; решение принимает ГУВМ МВД России.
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
              source="novaya-moskva"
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
