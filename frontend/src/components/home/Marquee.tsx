import { useReducedMotion } from "framer-motion"

type Props = {
  items: string[]
  /** Тёмная (ink) или светлая (canvas) полоса */
  tone?: "dark" | "light"
  /** Второй ряд в обратном направлении */
  dual?: boolean
  className?: string
}

/**
 * Кинетическая бегущая строка: ключевые слова движутся в бесшовном цикле.
 * Контент дублируется дважды, анимация translateX(-50%) даёт петлю без рывка.
 */
export function Marquee({ items, tone = "dark", dual = false, className = "" }: Props) {
  const reduceMotion = useReducedMotion()
  const dark = tone === "dark"

  const row = (reverse: boolean, key: string) => (
    <div
      key={key}
      className={`flex w-max shrink-0 items-center ${
        reduceMotion ? "" : reverse ? "animate-marquee-reverse" : "animate-marquee"
      } group-hover:[animation-play-state:paused]`}
      aria-hidden={key === "b"}
    >
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center">
          {items.map((item) => (
            <span key={`${copy}-${item}`} className="flex items-center">
              <span
                className={`whitespace-nowrap px-6 font-display text-2xl lowercase tracking-tight sm:text-3xl lg:text-4xl ${
                  dark ? "text-canvas/85" : "text-ink/85"
                } ${item.startsWith("~") ? "italic text-accent" : ""}`}
              >
                {item.startsWith("~") ? item.slice(1) : item}
              </span>
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-accent" : "bg-accent"}`}
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      ))}
    </div>
  )

  return (
    <section
      aria-label="Ключевые направления"
      className={`relative overflow-hidden border-y py-5 sm:py-6 ${
        dark ? "border-white/10 bg-ink" : "border-line bg-surface"
      } ${className}`}
    >
      <div className="group marquee-mask flex flex-col gap-3">
        {row(false, "a")}
        {dual && row(true, "b")}
      </div>
    </section>
  )
}
