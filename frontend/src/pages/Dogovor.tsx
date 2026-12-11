import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileSignature,
  ShieldCheck,
  Users,
} from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"

const contractTerms = [
  {
    title: "Состав услуги",
    text: "Что именно входит в нашу работу по выбранному варианту оформления.",
  },
  {
    title: "Стоимость",
    text: "Согласованная стоимость услуги и связанные с ней условия оплаты.",
  },
  {
    title: "Порядок действий",
    text: "Основные этапы работы и последовательность дальнейших шагов.",
  },
  {
    title: "Обязанности сторон",
    text: "Что делаем мы и что потребуется от клиента.",
  },
]

const signingSteps = [
  { title: "Консультация", text: "Обсуждаем вашу ситуацию и отвечаем на основные вопросы." },
  { title: "Подбор варианта", text: "Определяем подходящий сценарий оформления и условия." },
  { title: "Согласование", text: "Уточняем состав услуги, стоимость и порядок действий." },
  { title: "Подписание договора", text: "Фиксируем согласованные условия сотрудничества." },
  { title: "Оформление", text: "Переходим к дальнейшим этапам по согласованному порядку." },
]

const ourObligations = [
  "Подбираем подходящий вариант оформления",
  "Объясняем условия до начала работы",
  "Фиксируем согласованные условия",
  "Помогаем с подготовкой к дальнейшим этапам",
  "Остаёмся на связи в процессе работы",
]

const clientObligations = [
  "Предоставить необходимые документы и данные",
  "Сообщить достоверную информацию по вашей ситуации",
  "Отвечать на вопросы, необходимые для оформления",
  "Быть на связи на согласованных этапах",
  "Выполнять согласованные действия по процессу",
]

const beforeStart = [
  { title: "Какой вариант рассматриваем", text: "" },
  { title: "Что входит в нашу работу", text: "" },
  { title: "Сколько это стоит", text: "" },
  { title: "Что будет происходить дальше", text: "" },
]

const faqs = [
  {
    question: "Обязательно ли заключается договор?",
    answer:
      "Мы работаем по договору и фиксируем согласованные условия до начала оформления.",
  },
  {
    question: "Что входит в договор?",
    answer:
      "В договоре фиксируются согласованные условия сотрудничества: состав услуги, стоимость и порядок дальнейших действий. Конкретные формулировки зависят от выбранного варианта.",
  },
  {
    question: "Как происходит оплата?",
    answer:
      "Порядок оплаты обсуждается до начала работы и фиксируется вместе с остальными условиями. Точную схему объясним применительно к вашей ситуации.",
  },
  {
    question: "Можно ли заранее ознакомиться с договором?",
    answer:
      "Да. До начала работы можно ознакомиться с условиями и задать вопросы. Актуальный пример договора предоставляем по запросу до начала оформления.",
  },
  {
    question: "Одинаковый ли договор для всех?",
    answer:
      "Основная структура может быть общей, но конкретные условия зависят от ситуации и выбранного варианта оформления.",
  },
  {
    question: "Можно ли расторгнуть договор?",
    answer:
      "Условия прекращения сотрудничества определяются договором. Перед подписанием можно задать вопросы по соответствующим положениям.",
  },
  {
    question: "Что будет после подписания договора?",
    answer:
      "После согласования и подписания переходим к дальнейшим этапам оформления по заранее обсуждённому порядку.",
  },
  {
    question: "Гарантирует ли договор результат?",
    answer:
      "Нет. Договор фиксирует условия нашей работы, но решение принимает ГУВМ МВД России — мы не государственное учреждение и не можем гарантировать решение или точный срок.",
  },
]

export default function Dogovor() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-canvas pb-20">
      {/* Hero */}
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Договор и условия" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <FileSignature className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  01 / Договор и условия
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Работа по договору: условия сотрудничества" stagger={0.06} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  До начала оформления согласуем основные условия работы: что входит в услугу, сколько она стоит и
                  какой порядок действий будет дальше. Вы заранее понимаете, за что платите и что будет происходить
                  на каждом этапе.
                </p>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Понятные условия", "Фиксируем стоимость", "Согласуем порядок работы"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Получить консультацию <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#terms" className="btn-outline">
                    Из чего состоит договор <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="hero-arch relative aspect-[4/3] overflow-hidden border border-line bg-canvas shadow-soft">
                <img
                  src="/img/benefits.jpg"
                  alt="Договор и ручка на столе"
                  width={1600}
                  height={1200}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover photo-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-canvas/90 px-3 py-2 text-xs font-medium text-ink backdrop-blur">
                    <FileSignature className="h-4 w-4 text-accent" aria-hidden="true" />
                    Стоимость и условия — до начала работ
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Что фиксируется */}
      <section id="terms" className="scroll-mt-24 border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">02 / Что фиксируется в договоре</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Основные условия сотрудничества
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              До начала работы обсуждаем ключевые условия простым языком. После согласования они фиксируются в
              договоре.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {contractTerms.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-6 max-w-3xl rounded-lg border border-accent/25 bg-accent-soft p-5 text-sm leading-relaxed text-ink-500">
            Финальная форма документа может зависеть от конкретной ситуации и выбранного варианта оформления. До
            начала работы можно ознакомиться с условиями и задать вопросы.
          </Reveal>
        </div>
      </section>

      {/* 03 — Как заключается договор */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">03 / Как заключается договор</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Простой и понятный процесс
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Сначала разбираем вашу ситуацию и согласовываем вариант. Договор появляется уже после того, что основные
              условия понятны обеим сторонам.
            </p>
          </Reveal>
          <ol className="relative max-w-4xl border-l border-line pl-6 sm:pl-10">
            {signingSteps.map((step, index) => (
              <li key={step.title} className="relative border-b border-line last:border-b-0">
                <span className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas sm:-left-[51px]" aria-hidden="true" />
                <Reveal delay={index * 0.06} className="grid gap-2 py-6 sm:grid-cols-[100px_1fr] sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-normal text-ink">{step.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={0.1} className="mt-8">
            <Link to="/oformlenie" className="btn-outline inline-flex">
              Как проходит оформление <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 04 — Обязанности сторон */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">04 / Обязанности сторон</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-lg border border-line bg-canvas p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Что делаем мы</span>
                <ul className="mt-5 space-y-4">
                  {ourObligations.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-500">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-surface">
                        <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-lg border border-line bg-canvas p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Что необходимо от вас</span>
                <ul className="mt-5 space-y-4">
                  {clientObligations.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-500">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-surface">
                        <Users className="h-3 w-3 text-accent" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 — Стоимость и оплата */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">05 / Стоимость и оплата</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Стоимость известна до начала оформления
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Сначала разбираем вашу ситуацию и выбранный вариант. После этого называем стоимость и фиксируем
              согласованные условия до начала дальнейшей работы.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/ceny" className="btn-primary">
                Подробнее о стоимости <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
              <span className="block text-xs font-medium uppercase tracking-wide text-ink-500">Цена услуги от</span>
              <p className="mt-2 font-display text-5xl font-normal tabular-nums text-ink">100 000 ₽</p>
              <p className="mt-1 text-sm text-ink-500">за одного человека · для семьи (2+ чел.) — скидка 20%</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink-500">
                {[
                  "Стоимость обсуждаем заранее",
                  "Согласованные условия фиксируем в договоре",
                  "Точная сумма зависит от вашей ситуации и выбранного варианта",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                100 000 ₽ — стоимость услуги по организации оформления, это не государственная пошлина. Расчёт
                предварительный и не является публичной офертой.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06 — До начала работы */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">06 / До начала работы</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              До начала оформления вы понимаете главное
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Договор нужен не для формальности — он фиксирует то, о чём мы договорились до начала работы.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {beforeStart.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — FAQ */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">07 / Ответы на вопросы</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Вопросы о договоре
            </h2>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `dogovor-faq-${index}`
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
                        <p className="max-w-3xl pb-5 pr-8 text-sm leading-relaxed text-ink-500">{item.answer}</p>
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
              Остались вопросы о договоре?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — объясним условия работы, ответим на вопросы по договору и расскажем, какой вариант
              оформления подходит в вашей ситуации.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-canvas/60 sm:grid-cols-3">
              {["Объясним условия", "Назовём стоимость", "Подскажем порядок"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                  {item}
                </li>
              ))}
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
            <LeadForm source="dogovor-page" serviceType="permanent" region="Москва" compact title="Задать вопрос по договору" />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <div className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex max-w-wrap items-start gap-3 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            ООО «РегистрацияПРО», ИНН 7700000000, Москва. Условия, стоимость и объём работ фиксируются в договоре до
            начала оказания услуг; расчёты на сайте носят ориентировочный характер и не являются публичной офертой.
            Мы не государственное учреждение, решение принимает ГУВМ МВД России. 100 000 ₽ — стоимость услуги по
            организации оформления, это не государственная пошлина. Мы не обещаем результат, точные сроки и не даём
            гарантий. Услуги по фиктивной регистрации не оказываются (ст. 322.2 УК РФ).
          </p>
        </div>
      </div>
    </div>
  )
}
