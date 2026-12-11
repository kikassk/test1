import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Check, ChevronDown, FileCheck2, Home, KeyRound, Users } from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"
import { PeopleGroup, PeopleSelector, peopleGroupMinimumCount } from "../components/PeopleSelector"
import { SectionHead } from "../components/home/SectionHead"

const BASE_PRICE = 100000

const steps = [
  {
    title: "Обсуждаем ситуацию",
    text: "Уточняем состав заявителей и вопросы к собственнику жилья.",
  },
  {
    title: "Участие собственника",
    text: "Обсуждаем адрес и готовность владельца участвовать в оформлении.",
  },
  {
    title: "Согласование сторон",
    text: "Сверяем данные по жилью и порядок действий заявителя и владельца.",
  },
  {
    title: "Договор и документы",
    text: "Фиксируем договорённости и уточняем документы обеих сторон.",
  },
  {
    title: "Переходим к оформлению",
    text: "Сопровождаем дальнейшие действия на согласованных этапах.",
  },
]

const ownerRole = [
  {
    title: "Согласовывает выбранный вариант",
    text: "Подтверждает адрес и условия, которые обсуждались заранее.",
  },
  {
    title: "Предоставляет данные по квартире",
    text: "Передаёт необходимые сведения и документы на жилое помещение.",
  },
  {
    title: "Участвует на требуемых этапах",
    text: "Присутствует или даёт согласия там, где это требуется по процедуре.",
  },
  {
    title: "Подтверждает согласованные условия",
    text: "Фиксирует договорённости до перехода к оформлению.",
  },
]

const addressCards = [
  {
    title: "Жилой адрес",
    text: "Рассматриваем жилые варианты, подходящие для конкретной ситуации.",
  },
  {
    title: "Москва",
    text: "Подбор ведётся в пределах Москвы согласно доступным вариантам.",
  },
  {
    title: "Под вашу ситуацию",
    text: "Учитываем количество человек и особенности оформления.",
  },
  {
    title: "Проверяем перед началом",
    text: "Уточняем данные по адресу и условия участия собственника.",
  },
]

const checks = [
  "Данные по адресу",
  "Информацию и документы по квартире",
  "Условия участия собственника",
  "Что зафиксировано в договоре",
]

const applicantDocuments = [
  "Паспорт и данные заявителя",
  "Заявление и данные для оформления",
  "Дополнительные документы по ситуации",
]

const ownerDocuments = [
  "Данные собственника",
  "Документы и данные по квартире",
  "Необходимые согласования",
  "Дополнительные документы по выбранному варианту",
]

const faqs = [
  {
    question: "Обязательно ли участие собственника?",
    answer:
      "При оформлении по адресу собственника его участие требуется в соответствии с выбранным вариантом. Порядок заранее обсуждаем до начала оформления. Решение принимает ГУВМ МВД России.",
  },
  {
    question: "Какие документы нужны от собственника?",
    answer:
      "Понадобятся данные собственника и документы по выбранной квартире, а также необходимые согласования по ситуации. Точный список дадим после первичного разбора.",
  },
  {
    question: "Как выбирается адрес?",
    answer:
      "Подбираем доступный жилой вариант в Москве с учётом количества человек и особенностей оформления. Мы не обещаем конкретный адрес без проверки условий.",
  },
  {
    question: "Можно ли оформить несколько человек?",
    answer:
      "Да, можно рассмотреть оформление нескольких членов семьи. Для двух и более человек действует скидка 20%; условия зависят от количества заявителей и выбранного варианта.",
  },
  {
    question: "Сколько занимает оформление?",
    answer:
      "Срок зависит от согласования адреса, документов и вашей ситуации. Ориентиры называем после первичного разбора; точную дату и решение ведомства гарантировать нельзя.",
  },
  {
    question: "Нужно ли заранее встречаться с собственником?",
    answer:
      "Порядок взаимодействия зависит от выбранного варианта. Мы заранее объясним, как будет проходить этот этап и что понадобится от каждой стороны.",
  },
  {
    question: "Когда становится известна стоимость?",
    answer:
      "После того как понимаем вашу ситуацию, количество человек и подходящий вариант оформления. Базовая стоимость услуги — от 100 000 ₽ за одного человека, это не госпошлина.",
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

export default function OtSobstvennika() {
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
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "От собственника" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  01 / Оформление с собственником
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Постоянная прописка в Москве от собственника" stagger={0.08} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Разберём участие собственника: его документы, согласие и порядок взаимодействия. Согласуем условия по адресу до начала оформления — решение принимает ГУВМ МВД России.
                </p>
                <div className="mt-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-line bg-canvas px-5 py-4">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted">Стоимость услуги</span>
                  <span className="font-display text-3xl tabular-nums text-ink">от 100 000 ₽</span>
                  <span className="text-sm text-ink-500">за человека</span>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Обсудить оформление <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#process" className="btn-outline">
                    Как это работает <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Подбираем подходящий вариант", "Проверяем адрес и условия", "Сопровождаем на всех этапах"].map((item) => (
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
                    <KeyRound className="h-4 w-4 text-accent" aria-hidden="true" />
                    Условия согласуем заранее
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
            title="Оформление с собственником по шагам"
            sub="Вы и собственник заранее понимаете, какие документы и согласия понадобятся, кто участвует и как фиксируются договорённости."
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

      {/* 03 / Роль собственника */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="03"
            label="Роль собственника"
            title="Какую роль играет собственник"
            sub="Владелец предоставляет данные о жилье и необходимые согласия. Мы уточняем его участие на каждом этапе и заранее объясняем, что потребуется от каждой стороны."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ownerRole.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6 shadow-card">
                  <KeyRound className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span className="mt-3 block font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-10 rounded-lg border border-line bg-ink p-6 text-canvas sm:p-8">
            <p className="font-display text-lg text-canvas">Что проверяем до начала оформления</p>
            <p className="mt-2 text-sm text-canvas/60">Сначала проверяем вариант и договариваемся об условиях — потом переходим к оформлению.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {checks.map((item, index) => (
                <div key={item} className="flex items-start gap-3 border-t border-white/15 pt-3 text-sm text-canvas/75">
                  <span className="font-display tabular-nums text-accent-soft">0{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 / Адреса */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="04"
            label="Какие адреса рассматриваем"
            title="Подбираем жилые варианты в Москве"
            sub="Подбор ведётся с учётом вашей ситуации и количества человек. Наличие и конкретные условия уточняем при обращении."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addressCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-surface p-6 shadow-card">
                  <Home className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Документы и договор */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHead
              num="05"
              label="Документы и согласования"
              title="Документы и договор с собственником"
              sub="До начала оформления объясним, что понадобится от вас и со стороны собственника, а согласованные условия зафиксируем заранее в договоре."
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
              { title: "Со стороны заявителя", items: applicantDocuments },
              { title: "Со стороны собственника", items: ownerDocuments },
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
                Стоимость и основные условия работы фиксируются в договоре до начала оформления. Не передавайте оригиналы документов через открытые каналы до согласования безопасного порядка обмена.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 / Стоимость */}
      <section id="price" className="scroll-mt-24 border-y border-line bg-canvas py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              06 / Стоимость
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Сколько стоит оформление
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Стоимость зависит от выбранного варианта, количества человек и вашей ситуации. Для двух и более человек применяется скидка 20%.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              100 000 ₽ — стоимость услуги по организации оформления, не госпошлина. Госпошлина и иные платежи оплачиваются отдельно.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-ink p-6 text-canvas shadow-pop sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-normal text-canvas">Москва · адрес от собственника</h3>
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

      {/* 07 / Для кого */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="07"
            label="Оформление для семьи"
            title="Можно оформить всю семью"
            sub="Если постоянная регистрация нужна нескольким членам семьи, подберём вариант с учётом количества человек и состава семьи."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Один человек", text: "Если регистрация нужна взрослому для работы, переезда или личных задач." },
              { title: "Пара или семья", text: "Подбираем вариант сразу под несколько человек и сопровождаем единый процесс." },
              { title: "Родители и дети", text: "Разберём документы взрослых и несовершеннолетних отдельно." },
              { title: "Прописка ребёнка", text: "Детский сценарий имеет свои особенности по документам и участию родителей." },
            ].map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-surface p-6 shadow-card">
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
      <section className="border-t border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal className="mb-8">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              08 / Частые вопросы
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Вопросы об оформлении с собственником
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Ответим на самые частые вопросы. Если не нашли нужный ответ, оставьте заявку — разберём вашу ситуацию.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `sobstvennik-faq-${index}`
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
              Обсудим оформление с собственником
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — уточним вашу ситуацию, количество человек и расскажем, как может проходить оформление. Мы не государственное учреждение; решение принимает ГУВМ МВД России.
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
              source="ot-sobstvennika"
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
