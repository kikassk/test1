import { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Reveal } from "../../anim/motion"

type Props = {
  num: string
  label: string
  title: ReactNode
  sub?: ReactNode
  className?: string
  tone?: "light" | "dark"
  align?: "left" | "center"
}

/**
 * Единый заголовок секции: пилюля-надзаголовок с номером, крупный заголовок,
 * подзаголовок. Держит ритм всех секций главной.
 */
export function SectionHead({ num, label, title, sub, className = "", tone = "light", align = "left" }: Props) {
  const dark = tone === "dark"
  const reduceMotion = useReducedMotion()
  return (
    <Reveal className={className}>
      <div className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
        <span className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
          {num} / {label}
        </span>
        {align !== "center" && (
          <motion.span
            className={`h-px flex-1 origin-left ${dark ? "bg-white/15" : "bg-line"}`}
            initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 0.72, 0.2, 1] }}
            aria-hidden="true"
          />
        )}
      </div>
      <h2
        className={`mt-7 font-display font-semibold text-[2.35rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] ${
          dark ? "text-white" : "text-ink"
        } ${align === "center" ? "mx-auto max-w-3xl" : "max-w-4xl"}`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-5 max-w-2xl leading-relaxed ${
            dark ? "text-white/60" : "text-ink-500"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {sub}
        </p>
      )}
    </Reveal>
  )
}
