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
    <Reveal className={`relative ${className}`}>
      {/* Крупный «призрачный» номер секции — уходит вверх быстрее текста */}
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-8 right-0 hidden select-none font-display font-semibold leading-none tracking-tighter sm:block ${
          dark ? "text-white/[0.07]" : "text-ink/[0.055]"
        } text-[8rem] lg:text-[10rem]`}
        initial={reduceMotion ? false : { opacity: 0, y: 46 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1, ease: [0.22, 0.72, 0.2, 1] }}
      >
        {num}
      </motion.span>

      <div className={`relative flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
        <motion.span
          className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}
          initial={reduceMotion ? false : { opacity: 0, y: 10, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 0.72, 0.2, 1] }}
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
            animate={reduceMotion ? undefined : { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] }}
            transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {num} / {label}
        </motion.span>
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
        className={`relative mt-7 font-display font-semibold text-[2.35rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] ${
          dark ? "text-white" : "text-ink"
        } ${align === "center" ? "mx-auto max-w-3xl" : "max-w-4xl"}`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`relative mt-5 max-w-2xl leading-relaxed ${
            dark ? "text-white/60" : "text-ink-500"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {sub}
        </p>
      )}
    </Reveal>
  )
}
