import { useRef } from "react"
import { MessageSquareText, FolderCheck, Send, Handshake, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { motion, useScroll, useSpring } from "framer-motion"
import { Reveal, SplitText, Magnetic } from "../../anim/motion"

const steps = [
  {
    icon: MessageSquareText,
    title: "Обсуждаем ситуацию",
    desc: "Уточняем вид регистрации, регион, состав семьи и другие обстоятельства, которые влияют на порядок действий.",
    note: "Сначала — вопросы и требования",
  },
  {
    icon: FolderCheck,
    title: "Составляем список",
    desc: "Определяем, какие документы и подтверждения нужно подготовить именно для вашего случая.",
    note: "Перечень зависит от основания",
  },
  {
    icon: Send,
    title: "Готовимся к подаче",
    desc: "Проверяем комплектность материалов и объясняем доступные способы обращения в уполномоченный орган.",
    note: "МВД · МФЦ · Госуслуги",
  },
  {
    icon: Handshake,
    title: "Сопровождаем процесс",
    desc: "Помогаем ориентироваться в согласованных этапах; решение и сроки рассмотрения определяет ведомство.",
    note: "Без обещаний результата",
  },
]

export function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  })
  const lineProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 })

  return (
    <section id="how" className="scroll-mt-24 border-y border-line bg-blush py-16 text-ink md:py-24 sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            06 / Порядок действий
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <Reveal className="mb-10 grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-ink sm:text-4xl lg:col-span-7 lg:text-5xl">
            <SplitText text="Путь от первого вопроса до подачи документов" stagger={0.08} />
          </h2>
          <p className="max-w-xl leading-relaxed text-ink-500 lg:col-span-5 lg:justify-self-end">
            Разделяем процесс на понятные шаги и заранее отмечаем, что зависит от вас, а что — <span className="em">от требований государственного органа</span>.
          </p>
        </Reveal>

        {/* Фото-полоса: вечерний город над списком шагов */}
        <Reveal className="mb-10">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-line/40 aspect-[21/9]">
            <img
              src="/img/premium-skyline.jpg"
              alt="Вечерний город: подсвеченные высотки"
              width={1600}
              height={1067}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover photo-warm"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">Москва</span>
              <p className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                От первого вопроса до подачи — без сюрпризов
              </p>
            </div>
          </div>
        </Reveal>

        <ol ref={listRef} className="relative max-w-5xl border-l border-line-strong/70 pl-6 sm:pl-10">
          {/* Прогресс-линия: заполняется по мере прохождения шагов */}
          <motion.span
            className="absolute -left-px top-0 h-full w-0.5 origin-top bg-gradient-to-b from-accent-soft via-accent to-accent-soft"
            style={{ scaleY: lineProgress }}
            aria-hidden="true"
          />
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="group relative border-b border-line last:border-b-0">
                <motion.span
                  className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full border-2 border-accent bg-blush sm:-left-[51px]"
                  initial={{ scale: 0.6, opacity: 0.4 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  aria-hidden="true"
                />
                <Reveal
                  delay={index * 0.09}
                  className="grid gap-3 rounded-2xl py-6 transition-colors duration-300 group-hover:bg-white/60 sm:grid-cols-[100px_1fr] sm:gap-8"
                >
                  <span className="font-display text-3xl tabular-nums text-accent transition-all duration-300 hover:animate-glow-soft hover:text-accent-hover group-hover:-translate-y-0.5">
                    0{index + 1}
                  </span>
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong/60 bg-white/70 text-accent transition-all duration-500 group-hover:rotate-6 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-card">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-normal text-ink">{step.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-500">{step.desc}</p>
                      <p className="mt-3 text-xs font-medium text-accent">{step.note}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>

        <Reveal delay={0.25} className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-line pt-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-normal text-ink">Нужен персональный порядок действий?</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-500">
              Заполните короткую форму — уточним задачу и подскажем, с чего начать.
            </p>
          </div>
          <Magnetic strength={0.22}>
            <Link to="/order" className="btn-primary shrink-0 !bg-accent" data-lead="how-cta">
              <span>Перейти к заявке</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
