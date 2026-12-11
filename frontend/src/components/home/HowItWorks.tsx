import { useRef } from "react"
import { MessageSquareText, FolderCheck, Send, Handshake, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { motion, useScroll, useSpring } from "framer-motion"
import { Reveal, SplitText } from "../../anim/motion"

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
    <section id="how" className="scroll-mt-24 border-y border-white/10 bg-ink py-16 text-canvas md:py-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            06 / Порядок действий
          </span>
          <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
        </Reveal>

        <Reveal className="mb-10 grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-canvas sm:text-4xl lg:col-span-7 lg:text-5xl">
            <SplitText text="Путь от первого вопроса до подачи документов" stagger={0.08} />
          </h2>
          <p className="max-w-xl leading-relaxed text-canvas/65 lg:col-span-5 lg:justify-self-end">
            Разделяем процесс на понятные шаги и заранее отмечаем, что зависит от вас, а что — от требований государственного органа.
          </p>
        </Reveal>

        <ol ref={listRef} className="relative max-w-5xl border-l border-white/15 pl-6 sm:pl-10">
          {/* Прогресс-линия: заполняется по мере прохождения шагов */}
          <motion.span
            className="absolute -left-px top-0 h-full w-0.5 origin-top bg-gradient-to-b from-accent-soft via-accent to-accent-soft"
            style={{ scaleY: lineProgress }}
            aria-hidden="true"
          />
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative border-b border-white/10 last:border-b-0">
                <motion.span
                  className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full border-2 border-accent-soft bg-ink sm:-left-[51px]"
                  initial={{ scale: 0.6, opacity: 0.4 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  aria-hidden="true"
                />
                <Reveal delay={index * 0.06} className="grid gap-3 py-6 sm:grid-cols-[100px_1fr] sm:gap-8">
                  <span className="font-display text-2xl tabular-nums text-accent-soft">0{index + 1}</span>
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-accent-soft">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-normal text-canvas">{step.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-canvas/60">{step.desc}</p>
                      <p className="mt-3 text-xs font-medium text-accent-soft">{step.note}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>

        <Reveal delay={0.25} className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-normal text-canvas">Нужен персональный порядок действий?</h3>
            <p className="mt-1 text-sm leading-relaxed text-canvas/55">
              Заполните короткую форму — уточним задачу и подскажем, с чего начать.
            </p>
          </div>
          <Link to="/order" className="btn-primary shrink-0 !bg-accent" data-lead="how-cta">
            <span>Перейти к заявке</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
