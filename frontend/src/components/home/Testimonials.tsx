import { Check } from "lucide-react"
import { Reveal, SplitText, Stagger, StaggerItem, Tilt } from "../../anim/motion"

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
    <section className="relative border-t border-line bg-blush py-16 md:py-24 sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            09 / Принципы работы
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <Reveal className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              <SplitText text="ПОНЯТНЫЕ УСЛОВИЯ БЕЗ НЕОБОСНОВАННЫХ ОБЕЩАНИЙ" stagger={0.012} />
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink-500">
              Помогаем с подготовкой и сопровождением, а полномочия по принятию решения <span className="em">остаются у государственного органа</span>.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-line/40 aspect-[16/10]">
              <img
                src="/img/documents.jpg"
                alt="Документы и ручка на столе"
                width={1600}
                height={1067}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover photo-warm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-base font-semibold text-white">Условия фиксируем до начала работ</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" gap={0.09}>
          {standards.map((item) => (
            <StaggerItem key={item.title}>
              <Tilt max={6} className="h-full">
              <article className="group relative h-full overflow-hidden glass rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lift radius-tr-lg">
                <span
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-accent">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
              </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
