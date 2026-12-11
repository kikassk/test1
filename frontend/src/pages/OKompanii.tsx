import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Handshake,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"

const principles = [
  {
    title: "Без скрытых условий",
    text: "Заранее объясняем основные условия работы и стоимость.",
  },
  {
    title: "Индивидуальный подход",
    text: "Сначала разбираемся в вашей ситуации, потом предлагаем вариант.",
  },
  {
    title: "Работаем по договору",
    text: "Фиксируем согласованные условия и порядок работы.",
  },
  {
    title: "Сопровождаем на всех этапах",
    text: "Остаёмся на связи в процессе оформления.",
  },
]

const directions = [
  {
    title: "Для взрослых",
    text: "Подберём подходящий вариант и объясним порядок оформления.",
    to: "/dokumenty",
    label: "Для взрослых",
  },
  {
    title: "Для семьи",
    text: "Рассмотрим вариант сразу для нескольких членов семьи. Для семьи (2+ чел.) — скидка 20%.",
    to: "/dlya-semi",
    label: "Для семьи",
  },
  {
    title: "Для ребёнка",
    text: "Учтём возраст ребёнка и семейную ситуацию.",
    to: "/dokumenty",
    label: "Для ребёнка",
  },
  {
    title: "Без собственного жилья",
    text: "Подберём вариант с участием собственника.",
    to: "/services",
    label: "Без своего жилья",
  },
]

const workflow = [
  { title: "Консультация", text: "Уточняем вашу ситуацию и отвечаем на вопросы." },
  { title: "Подбор варианта", text: "Предлагаем подходящий сценарий и адрес." },
  { title: "Проверка и согласование", text: "Уточняем данные и согласовываем необходимые условия." },
  { title: "Договор", text: "Фиксируем стоимость и согласованные условия работы." },
  { title: "Оформление", text: "Помогаем подготовиться и пройти дальнейшие этапы." },
  { title: "Результат", text: "Завершаем согласованный процесс оформления." },
]

const whyUs = [
  { title: "Понятные консультации", text: "Говорим простым языком и отвечаем на вопросы до начала работы." },
  { title: "Реальные варианты под ситуацию", text: "Не предлагаем один и тот же сценарий всем подряд." },
  { title: "Прозрачные условия", text: "Основные условия и стоимость обсуждаем заранее." },
  { title: "Сопровождение на всех этапах", text: "Клиент понимает, что происходит дальше." },
  { title: "Бережное отношение к данным", text: "Бережно относимся к персональным данным (152-ФЗ)." },
  { title: "Разные жизненные ситуации", text: "Один человек, семья, ребёнок, отсутствие собственного жилья." },
]

const faqs = [
  {
    question: "Как проходит первая консультация?",
    answer:
      "Сначала уточняем вашу ситуацию, количество человек и задачу, после чего рассказываем, какие варианты можно рассмотреть и что понадобится дальше.",
  },
  {
    question: "Вы работаете по договору?",
    answer:
      "Да. Согласованные условия работы и стоимость фиксируются до начала оформления.",
  },
  {
    question: "Какие документы понадобятся?",
    answer:
      "Список зависит от ситуации. Базовые перечни собраны в разделе «Документы», а точный комплект подскажем после первичного разговора.",
  },
  {
    question: "Можно ли обратиться для оформления всей семьи?",
    answer:
      "Да. У нас есть отдельный семейный сценарий для нескольких заявителей; для семьи (2+ чел.) действует скидка 20%.",
  },
  {
    question: "Можно ли обратиться, если своей квартиры в Москве нет?",
    answer:
      "Да, можно рассмотреть оформление с участием собственника подходящего жилого адреса.",
  },
  {
    question: "Сколько занимает оформление?",
    answer:
      "Срок зависит от выбранного варианта, готовности документов и регламента ведомства. Ориентиры обсуждаем после первичного разбора; точный срок гарантировать нельзя.",
  },
  {
    question: "Как формируется стоимость?",
    answer:
      "Стоимость зависит от выбранного варианта, количества человек и конкретной ситуации. Основные условия обсуждаем до начала работы; цена услуги начинается от 100 000 ₽ за одного человека и не является государственной пошлиной.",
  },
]

export default function OKompanii() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-canvas pb-20">
      {/* Hero */}
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "О компании" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  01 / О компании
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Помогаем пройти оформление регистрации в Москве" stagger={0.05} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Специализируемся на регистрации в Москве и помогаем пройти весь путь: от разбора вашей ситуации и
                  подбора подходящего варианта до документов и дальнейшего оформления. Мы не государственное
                  учреждение, решение принимает ГУВМ МВД России.
                </p>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Понятно объясняем условия", "Работаем по договору", "Сопровождаем на всех этапах"].map((item) => (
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
                  <a href="#principles" className="btn-outline">
                    Наш подход <ArrowDown className="h-4 w-4" aria-hidden="true" />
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
                    <Handshake className="h-4 w-4 text-accent" aria-hidden="true" />
                    Условия фиксируем заранее
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Принципы */}
      <section id="principles" className="scroll-mt-24 border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">02 / Наша принципиальная позиция</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Честная работа и прозрачные условия
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Мы стараемся объяснять всё простым языком: какой вариант можно рассмотреть, что потребуется от вас, как
              будет проходить оформление и сколько это стоит. Не обещаем то, чего нельзя подтвердить заранее.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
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

      {/* 03 — Специализация */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">03 / Наша специализация</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Помогаем в разных жизненных ситуациях
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Работаем с разными ситуациями: когда регистрация нужна одному человеку, всей семье, ребёнку или когда
              собственной квартиры в Москве нет. Сначала разбираем задачу, затем предлагаем подходящий сценарий.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {directions.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <Link
                  to={item.to}
                  className="group flex h-full flex-col rounded-lg border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </span>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{item.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">
                    {item.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Как мы работаем */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">04 / Как мы работаем</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Простой и понятный процесс
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Мы сопровождаем вас поэтапно и заранее объясняем, что будет происходить дальше.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-8">
            <Link to="/oformlenie" className="btn-outline inline-flex">
              Подробнее об оформлении <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 05 — Договор и условия */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">05 / Договор и условия</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Работаем по договору
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              До начала оформления фиксируем согласованные условия работы: состав услуги, стоимость и порядок
              дальнейших действий. Это делает процесс понятным для обеих сторон и позволяет заранее понимать, за что
              вы платите.
            </p>
            <Link to="/dogovor" className="btn-outline mt-6 inline-flex">
              Подробнее о договоре <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
              <ul className="space-y-4">
                {["Состав услуги фиксируется до начала работ", "Стоимость согласуется заранее", "Порядок оплаты описан в договоре", "Обязанности сторон прописаны понятным языком"].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-500">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-muted">
                100 000 ₽ — стоимость услуги по организации оформления, это не государственная пошлина. Итоговая
                стоимость зависит от ситуации и подтверждается после консультации.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06 — Почему к нам обращаются + реквизиты */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">06 / Почему к нам обращаются</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {whyUs.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.04}>
                  <div className="h-full rounded-lg border border-line bg-canvas p-5">
                    <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="h-full rounded-lg border border-line bg-ink p-6 text-canvas">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
                  Сведения о компании
                </span>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-canvas/50">Организация</dt>
                    <dd className="mt-1 font-display text-lg text-canvas">ООО «РегистрацияПРО»</dd>
                  </div>
                  <div>
                    <dt className="text-canvas/50">ИНН</dt>
                    <dd className="mt-1 font-display text-lg tabular-nums text-canvas">7700000000</dd>
                  </div>
                  <div>
                    <dt className="text-canvas/50">Телефон</dt>
                    <dd className="mt-1 font-display text-lg tabular-nums text-canvas">
                      <a href="tel:+74950000000" className="hover:text-accent-soft">
                        +7 (495) 000-00-00
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-canvas/50">Город</dt>
                    <dd className="mt-1 font-display text-lg text-canvas">Москва</dd>
                  </div>
                </dl>
                <a href="tel:+74950000000" className="btn-primary mt-6 inline-flex !bg-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Позвонить
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 — FAQ */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">07 / Ответы на главные вопросы</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Частые вопросы о нашей работе
            </h2>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `company-faq-${index}`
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
              Обсудим вашу ситуацию
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — расскажем, какие варианты можно рассмотреть именно в вашем случае и как будет проходить
              оформление.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-canvas/60 sm:grid-cols-3">
              {["Ответим на вопросы", "Подберём подходящий вариант", "Объясним порядок"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Users className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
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
            <LeadForm source="o-kompanii-page" serviceType="permanent" region="Москва" compact title="Получить консультацию" />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <div className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex max-w-wrap items-start gap-3 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            ООО «РегистрацияПРО», ИНН 7700000000, Москва, +7 (495) 000-00-00. Мы не государственное учреждение,
            решение принимает ГУВМ МВД России. 100 000 ₽ — стоимость услуги по организации оформления, это не
            государственная пошлина; для семьи (2+ чел.) — скидка 20%. Цены указаны как ориентировочные («от») и не
            являются публичной офертой. Мы не обещаем результат, точные сроки и не даём гарантий. Услуги по фиктивной
            регистрации не оказываются (ст. 322.2 УК РФ).
          </p>
        </div>
      </div>
    </div>
  )
}
