import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  ShieldCheck,
  Users,
} from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"

const steps = [
  {
    title: "Знакомимся с вашей ситуацией",
    text: "Уточняем, кому нужна регистрация, сколько человек и есть ли у вас своё жильё в Москве.",
  },
  {
    title: "Подбираем подходящий адрес",
    text: "Ищем вариант под вашу ситуацию и заранее обсуждаем основные условия.",
  },
  {
    title: "Проверяем и согласовываем",
    text: "Проверяем данные по адресу и согласуем порядок действий с собственником, если его участие требуется.",
  },
  {
    title: "Договор и документы",
    text: "Фиксируем условия работы и подсказываем, что необходимо подготовить.",
  },
  {
    title: "Переходим к оформлению",
    text: "Сопровождаем дальнейшие действия до завершения оформления.",
  },
]

const afterApplication = [
  {
    title: "Вы оставляете номер",
    text: "Никаких длинных анкет на старте — достаточно контакта для обратной связи.",
  },
  {
    title: "Мы задаём несколько вопросов",
    text: "Коротко разбираемся в ситуации: количество человек, документы, вопрос с жильём.",
  },
  {
    title: "Подбираем подходящий вариант",
    text: "Предлагаем сценарий, который подходит под ваши обстоятельства.",
  },
  {
    title: "Называем порядок и стоимость",
    text: "Сначала разбираемся в ситуации — потом предлагаем конкретный вариант и цену.",
  },
]

const documents = [
  { title: "Паспорт", text: "Документ, удостоверяющий личность заявителя." },
  { title: "Заявление / данные для оформления", text: "Подскажем, как заполнить и что проверить." },
  { title: "Документы по ситуации", text: "Основание для регистрации и необходимые согласия." },
  { title: "Документы со стороны собственника", text: "Если оформление проходит по его квартире." },
  { title: "Дополнительные документы", text: "Если понадобятся для конкретного случая." },
]

const timingFactors = [
  { title: "Подбор и согласование адреса", text: "Срок зависит от того, насколько быстро найден и согласован подходящий вариант." },
  { title: "Готовность документов", text: "Чем раньше собран комплект, тем раньше можно перейти к оформлению." },
  { title: "Конкретная ситуация заявителя", text: "Состав документов и порядок действий различаются от случая к случаю." },
]

const resultItems = [
  "Подходящий адрес в Москве",
  "Понятные условия до начала оформления",
  "Подготовленный комплект по вашей ситуации",
  "Сопровождение до завершения процесса",
]

const faqs = [
  {
    question: "С чего начать оформление?",
    answer:
      "Оставьте номер на сайте или позвоните нам. Сначала уточним вашу ситуацию, количество человек и вопрос с жильём, после чего расскажем дальнейший порядок.",
  },
  {
    question: "Что делать, если у меня нет своей квартиры в Москве?",
    answer:
      "Подберём подходящий вариант с собственником и заранее согласуем основные условия оформления. Своё жильё для обращения к нам не обязательно.",
  },
  {
    question: "Нужно ли присутствие собственника?",
    answer:
      "Участие собственника зависит от конкретного этапа и способа оформления. Порядок заранее обсудим по выбранному варианту.",
  },
  {
    question: "Какие документы понадобятся?",
    answer:
      "Список зависит от ситуации. Базовые документы показаны на этой странице, а полный перечень собран в разделе «Документы».",
  },
  {
    question: "Сколько занимает оформление?",
    answer:
      "Срок зависит от адреса, готовности документов и конкретной ситуации, а также от регламента ведомства. Ориентиры обсуждаем после первичного разбора; точный срок государственного органа гарантировать нельзя.",
  },
  {
    question: "Можно ли оформить регистрацию всей семье?",
    answer:
      "Да, можем рассмотреть оформление нескольких членов семьи. Для семьи (2+ чел.) действует скидка 20%, на сайте есть отдельный раздел с семейными условиями.",
  },
  {
    question: "Когда становится известна стоимость?",
    answer:
      "После того как понимаем вашу ситуацию, количество человек и подходящий вариант оформления. Стоимость согласуем и зафиксируем в договоре до начала работ.",
  },
]

export default function Oformlenie() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-canvas pb-20">
      {/* Hero */}
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-16 hidden h-[520px] w-[520px] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-14 top-16 hidden h-[340px] w-[340px] rounded-full dotted-ring opacity-25 lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Как оформляем" }]} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">
                  <ClipboardList className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  01 / Как оформляем
                </span>
                <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <SplitText text="Как проходит оформление регистрации" stagger={0.06} />
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
                  Берём на себя весь путь: подберём подходящий адрес, согласуем условия с собственником и поможем
                  пройти оформление. Помогаем с подготовкой документов, а решение принимает ГУВМ МВД России.
                </p>
                <ul className="mt-8 grid gap-3 text-sm text-ink-500 sm:grid-cols-3">
                  {["Подбираем подходящий адрес", "Работаем с собственником", "Помогаем на всех этапах"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#consultation" className="btn-primary">
                    Обсудить оформление <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#steps" className="btn-outline">
                    Этапы оформления <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="hero-arch relative aspect-[4/3] overflow-hidden border border-line bg-canvas shadow-soft">
                <img
                  src="/img/documents.jpg"
                  alt="Документы и ручка на столе"
                  width={1600}
                  height={1067}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover photo-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-canvas/90 px-3 py-2 text-xs font-medium text-ink backdrop-blur">
                    <FileCheck2 className="h-4 w-4 text-accent" aria-hidden="true" />
                    Условия до начала работ
                  </span>
                  <span className="hidden rounded-sm bg-accent px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:inline">
                    5 шагов
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Основные этапы */}
      <section id="steps" className="scroll-mt-24 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">02 / Основные этапы</span>
            <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Пять шагов оформления
            </h2>
            <p className="mt-4 leading-relaxed text-canvas/65">
              Процесс состоит из нескольких понятных шагов. Мы сопровождаем вас на каждом этапе и заранее объясняем,
              что будет происходить дальше.
            </p>
          </Reveal>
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
          <Reveal delay={0.1} className="mt-8 max-w-4xl rounded-lg border border-white/15 bg-white/5 p-5 text-sm leading-relaxed text-canvas/70">
            Стоимость и порядок оплаты согласуем заранее и фиксируем в договоре. Мы не государственное учреждение,
            решение принимает ГУВМ МВД России.
          </Reveal>
        </div>
      </section>

      {/* 03 — После обращения */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">03 / После обращения</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Что будет после вашей заявки
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Никаких длинных анкет на старте. Сначала коротко разберём вашу ситуацию и поймём, какой вариант вам
              подходит.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {afterApplication.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <a href="#consultation" className="btn-primary">
              Обсудить мою ситуацию <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link to="/ceny" className="btn-outline">
              Стоимость оформления <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 04 — Что подготовить */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">04 / Что подготовить</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Какие документы понадобятся
              </h2>
              <p className="mt-4 leading-relaxed text-ink-500">
                Точный список зависит от вашей ситуации. До оформления подскажем, что подготовить именно вам.
              </p>
              <Link to="/dokumenty" className="btn-outline mt-6 inline-flex">
                Полный список документов <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <div className="lg:col-span-8">
              <div className="divide-y divide-line border-y border-line">
                {documents.map((item, index) => (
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

      {/* 05 — Ваша ситуация */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">05 / Ваша ситуация</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Своё жильё или без своего жилья
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Поможем разобраться с оформлением и в ситуации, когда квартира в Москве у вас есть, и когда своего
              жилья нет.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-lg border border-line bg-canvas p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Если есть своё жильё</span>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">
                  Разберём документы по адресу и подскажем дальнейший порядок оформления.
                </p>
                <Link to="/dokumenty" className="btn-outline mt-6 inline-flex">
                  Что понадобится <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="h-full rounded-lg border border-line bg-canvas p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Если своего жилья нет</span>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">
                  Подберём подходящий вариант с собственником, проверим условия и согласуем порядок оформления.
                </p>
                <Link to="/services" className="btn-outline mt-6 inline-flex">
                  Оформление с собственником <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 — Работа с собственником */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">06 / Работа с собственником</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Как проходит работа с собственником
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Когда собственного жилья в Москве нет, ключевой этап — подобрать подходящий адрес и заранее согласовать
              условия с собственником.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              До начала оформления вы понимаете, какой вариант выбран и что происходит дальше.
            </p>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-7">
            {[
              "Подбираем вариант",
              "Проверяем данные по адресу",
              "Согласуем условия",
              "Фиксируем договорённости и переходим к оформлению",
            ].map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 0.06} className="flex gap-5 py-5 sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <span className="self-center font-display text-lg text-ink">{item}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 — Сроки */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">07 / Сроки</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Сколько занимает оформление
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Срок зависит от готовности документов и регламента ведомства. После разбора вашей ситуации заранее
              объясним порядок действий и ориентиры по срокам.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {timingFactors.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full rounded-lg border border-line bg-canvas p-6">
                  <span className="font-display text-2xl tabular-nums text-accent/70">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-6 text-sm leading-relaxed text-muted">
            Мы не обещаем оформление «за 1 день» и не даём гарантий точных сроков — их определяет государственный орган.
          </Reveal>
        </div>
      </section>

      {/* 08 — Результат */}
      <section className="border-b border-line py-16 md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">08 / Результат</span>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Что вы получаете в результате
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Не набор инструкций, а понятный пройденный процесс с заранее согласованным вариантом оформления. От
              первого звонка до готового оформления — один понятный маршрут.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
              <ul className="space-y-4">
                {resultItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-500">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-canvas">
                      <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 09 — FAQ */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">09 / Подробности процесса</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Частые вопросы об оформлении
            </h2>
          </Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              const panelId = `oformlenie-faq-${index}`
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
              Остались вопросы по оформлению?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте телефон — расскажем, как будет проходить оформление именно в вашей ситуации и что понадобится
              подготовить.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-canvas/60 sm:grid-cols-3">
              {["Ответим на вопросы", "Объясним порядок действий", "Рассчитаем стоимость"].map((item) => (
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
            <LeadForm source="oformlenie-page" serviceType="permanent" region="Москва" compact title="Получить консультацию" />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <div className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex max-w-wrap items-start gap-3 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            ООО «РегистрацияПРО», ИНН 7700000000, Москва. Мы не государственное учреждение, решение принимает ГУВМ
            МВД России. 100 000 ₽ — стоимость услуги по организации оформления, это не государственная пошлина (цена
            указана как ориентировочная, «от»). Мы не обещаем результат, точные сроки и не даём гарантий. Услуги по
            фиктивной регистрации не оказываются (ст. 322.2 УК РФ).
          </p>
        </div>
      </div>
    </div>
  )
}
