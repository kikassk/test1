import { Stagger, StaggerItem, CountUp } from "../../anim/motion"

type Stat = {
  to: number
  suffix?: string
  prefix?: string
  label: string
  note?: string
}

const stats: Stat[] = [
  {
    to: 100000,
    suffix: " ₽",
    label: "базовая стоимость услуги",
    note: "не госпошлина",
  },
  {
    to: 20,
    suffix: "%",
    label: "семейная скидка с двух человек",
    note: "автоматически в расчёте",
  },
  {
    to: 4,
    label: "шага от расчёта до подачи",
    note: "понятный порядок действий",
  },
  {
    to: 14,
    label: "статей в базе знаний",
    note: "документы, сроки, порядок",
  },
]

/**
 * Полоса ключевых цифр: счётчики оживают при попадании во вьюпорт.
 */
export function StatsBand() {
  return (
    <section
      aria-label="Ключевые цифры"
      className="relative border-t border-line bg-surface py-14 md:py-16"
    >
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Stagger className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {stats.map((s, i) => (
            <StaggerItem
              key={s.label}
              className={`group lg:px-8 ${
                i % 2 === 1 ? "sm:border-l sm:border-line" : ""
              } ${i >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""} ${
                i > 0 ? "lg:border-l lg:border-line" : "lg:pl-0"
              }`}
            >
              <span className="block font-display text-4xl font-semibold tabular-nums text-ink transition-colors duration-300 group-hover:text-accent sm:text-5xl">
                <CountUp to={s.to} duration={1.4} suffix={s.suffix ?? ""} prefix={s.prefix ?? ""} />
              </span>
              <span className="mt-3 block max-w-[220px] text-sm leading-snug text-ink-500">
                {s.label}
              </span>
              {s.note && (
                <span className="mt-1.5 block text-[11px] uppercase tracking-[0.14em] text-muted">
                  {s.note}
                </span>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
