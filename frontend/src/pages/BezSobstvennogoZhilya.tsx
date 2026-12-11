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
    title: "Обсуждаем вашу ситуацию",
    text: "Уточняем, есть ли у вас адрес в Москве и кому нужна регистрация.",
  },
  {
    title: "Рассматриваем варианты",
    text: "Предлагаем жилой адрес с учётом состава семьи и ваших пожеланий.",
  },
  {
    title: "Проверяем и согласовываем",
    text: "Объясняем условия выбранного адреса и участие собственника.",
  },
  {
    title: "Договор и документы",
    text: "Фиксируем условия и подсказываем, что необходимо подготовить.",
  },
  {
    title: "Переходим к оформлению",
    text: "Сопровождаем дальнейшие этапы по согласованному порядку.",
  },
]

const ownerSteps = [
  {
    title: "Находим точку старта",
    text: "Выясняем, какой вариант возможен без вашей квартиры в Москве.",
  },
  {
    title: "Объясняем варианты",
    text: "Рассказываем об адресе и условиях его использования.",
  },
  {
    title: "Уточняем ваш выбор",
    text: "Обсуждаем, подходит ли вариант вам и вашей семье.",
  },
  {
    title: "Переходим к оформлению",
    text: "Когда условия понятны и согласованы, двигаемся дальше.",
  },
]

const addressCards = [
  {
    title: "Жилой адрес",
    text: "Квартира или жилой дом, подходящие для рассматриваемого варианта оформления.",
  },
  {
    title: "Москва",
    text: "Подбираем вариант именно в пределах Москвы согласно условиям услуги.",
  },
  {
    title: "Под вашу ситуацию",
    text: "Учитываем количество человек и особенности оформления.",
  },
  {
    title: "Проверяем перед началом",
    text: "До дальнейших действий уточняем данные и условия по выбранному варианту.",
  },
]

const checks = [
  "Данные по адресу",
  "Документы и информацию по квартире",
  "Условия участия собственника",
  "Что входит в договор и нашу работу",
]

const documents = [
  "Паспорт и данные заявителя",
  "Заявление и данные для оформления",
  "Документы со стороны собственника",
  "Документы по квартире",
  "Дополнительные документы по ситуации",
]

const faqs = [
  {
    question: "Можно ли оформить постоянную прописку в Москве без своей квартиры?",
    answer:
      "Можно рассмотреть вариант оформления с участием собственника подходящего жилого адреса. Сначала уточним вашу ситуацию и подберём подходящий вариант. Решение принимает ГУВМ МВД России.",
  },
  {
    question: "Как выбирается адрес?",
    answer:
      "Подбираем вариант в Москве с учётом количества человек и условий оформления, после чего обсуждаем его с вами. Мы не обещаем конкретный адрес без предварительной проверки условий.",
  },
  {
    question: "Какие документы нужны?",
    answer:
      "Понадобятся документы заявителя и документы по выбранному адресу. Точный список зависит от ситуации — его дадим после первичного разбора.",
  },
  {
    question: "Нужно ли участие собственника?",
    answer:
      "В этом сценарии собственник участвует в оформлении в соответствии с выбранным вариантом. Порядок взаимодействия заранее обсуждаем.",
  },
  {
    question: "Можно ли подобрать адрес в любом районе Москвы?",
    answer:
      "Доступные варианты зависят от текущих адресов и условий собственников. При подборе учитываем ваши пожелания, насколько это возможно.",
  },
  {
    question: "Можно ли оформить всю семью?",
    answer:
      "Да, можно рассмотреть оформление нескольких членов семьи. Для двух и более человек действует скидка 20%; условия рассчитываются с учётом количества человек.",
  },
  {
    question: "Когда станет известна стоимость?",
    answer:
      "После того как понимаем вашу ситуацию, количество человек и подходящий вариант адреса. Базовая стоимость услуги — от 100 000 ₽ за одного человека, это не госпошлина.",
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

export default function BezSobstvennogoZhilya() {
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
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Без своего жилья" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  01 / Нет своего жилья
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Прописка в Москве без собственного жилья" stagger={0.08} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Нет своей квартиры в Москве? Рассмотрим жилой адрес с собственником и объясним, с чего начать оформление. Разберём вашу ситуацию и заранее покажем порядок действий.
                </p>
                <div className="mt-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-line bg-canvas px-5 py-4">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted">Стоимость услуги</span>
                  <span className="font-display text-3xl tabular-nums text-ink">от 100 000 ₽</span>
                  <span className="text-sm text-ink-500">за человека</span>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Обсудить мою ситуацию <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#process" className="btn-outline">
                    Как это работает <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Подберём подходящий адрес", "Работаем с собственником", "Помогаем на всех этапах"].map((item) => (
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
                    <Home className="h-4 w-4 text-accent" aria-hidden="true" />
                    Сначала проверяем условия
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
            label="Как решается вопрос"
            tone="dark"
            title="Как оформить прописку без своего жилья"
            sub="Начните с рассказа о своей ситуации. Объясним, какие варианты можно рассмотреть без собственной квартиры в Москве."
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

      {/* 03 / Работа с собственником */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-4">
            <SectionHead
              num="03"
              label="Работаем с собственником"
              title="Как проходит работа с собственником"
              sub="Если своего адреса нет, можно рассмотреть жильё с участием собственника. До выбора варианта объясним условия и дальнейшие шаги."
            />
            <div className="mt-6 rounded-lg border border-line bg-canvas p-5 text-sm leading-relaxed text-ink-500">
              Вы заранее понимаете, какой вариант выбран и что будет происходить дальше.
            </div>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {ownerSteps.map((item, index) => (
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

      {/* 04 / Адреса */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <SectionHead
            num="04"
            label="Какой адрес подбираем"
            title="Какие адреса рассматриваем"
            sub="Подбираем реальные жилые варианты в Москве под вашу ситуацию и количество человек. Наличие и условия уточняем при обращении."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addressCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-surface p-6 shadow-card">
                  <KeyRound className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-10 rounded-lg border border-line bg-ink p-6 text-canvas sm:p-8">
            <p className="font-display text-lg text-canvas">Что проверяем перед оформлением</p>
            <p className="mt-2 text-sm text-canvas/60">Сначала разбираемся с вариантом и условиями — потом переходим к оформлению.</p>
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

      {/* 05 / Документы */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHead
              num="05"
              label="Какие документы нужны"
              title="Документы для оформления"
              sub="Точный список зависит от вашей ситуации. До начала оформления подскажем, что понадобится от вас и со стороны собственника."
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
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="h-full rounded-lg border border-line bg-canvas p-6">
              <FileCheck2 className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">Перечень по ситуации</h3>
              <ul className="mt-4 space-y-3">
                {documents.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-500">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg border border-accent/25 bg-accent/5 p-5 text-sm leading-relaxed text-ink-500">
                Не передавайте оригиналы документов и персональные данные через открытые каналы до согласования безопасного порядка обмена.
              </div>
            </div>
          </Reveal>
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
              Сколько стоит прописка без своего жилья
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Стоимость зависит от выбранного адреса, количества человек и вашей ситуации. Для двух и более человек применяется скидка 20%.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              100 000 ₽ — стоимость услуги по организации оформления, не госпошлина. Госпошлина и иные платежи оплачиваются отдельно.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-ink p-6 text-canvas shadow-pop sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-normal text-canvas">Москва · адрес с собственником</h3>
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
                  Рассчитать условия <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
            label="Для семьи и детей"
            title="Можно оформить всю семью"
            sub="Если постоянная регистрация нужна нескольким членам семьи, подберём вариант с учётом количества человек и состава семьи."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Один человек", text: "Если регистрация нужна взрослому для работы, переезда или личных задач." },
              { title: "Пара или семья", text: "Подбираем вариант сразу под несколько человек и сопровождаем единый процесс." },
              { title: "Родители и дети", text: "Разберём документы взрослых и несовершеннолетних отдельно." },
              { title: "Без своей квартиры", text: "Именно для этого сценария и предназначен этот вариант оформления." },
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
              Вопросы о прописке без своего жилья
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Ответим на самые частые вопросы. Если не нашли нужный ответ, оставьте заявку — разберём вашу ситуацию.
            </p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `bez-zhilya-faq-${index}`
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
            <span className="eyebrow eyebrow-dark">Бесплатная консультация</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Подберём адрес и расскажем, как оформить прописку
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — уточним вашу ситуацию, количество человек и расскажем, какие варианты можно рассмотреть. Мы не государственное учреждение; решение принимает ГУВМ МВД России.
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
              source="bez-sobstvennogo-zhilya"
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
