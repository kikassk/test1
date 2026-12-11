import { Check } from "lucide-react"
import { Reveal, SplitText } from "../../anim/motion"

const standards = [
  {
    title: "Сначала проверка",
    text: "Разбираем основания и требования, прежде чем обсуждать возможный порядок оформления.",
  },
  {
    title: "Без скрытых условий",
    text: "Объём услуги, стоимость и договорные условия согласуются до начала работы.",
  },
  {
    title: "Документы по ситуации",
    text: "Не предлагаем универсальный список там, где перечень зависит от состава семьи и основания проживания.",
  },
  {
    title: "Честно о результате",
    text: "Не обещаем сроки или решение ведомства, на которые не можем влиять.",
  },
]

export function WorkStandards() {
  return (
    <section className="relative border-t border-line bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            09 / Принципы работы
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <Reveal className="mb-10 max-w-3xl">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            <SplitText text="ПОНЯТНЫЕ УСЛОВИЯ БЕЗ НЕОБОСНОВАННЫХ ОБЕЩАНИЙ" stagger={0.012} />
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-500">
            Помогаем с подготовкой и сопровождением, а полномочия по принятию решения остаются у государственного органа.
          </p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="h-full rounded-lg border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong">
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent/25 bg-accent/10 text-accent">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
