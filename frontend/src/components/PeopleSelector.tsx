import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export const peopleGroupOptions = [
  { label: "1", value: "1", minimumCount: 1, caption: "человек" },
  { label: "2", value: "2", minimumCount: 2, caption: "человека" },
  { label: "3–4", value: "3-4", minimumCount: 3, caption: "человека" },
  { label: "5+", value: "5+", minimumCount: 5, caption: "человек" },
] as const

export type PeopleGroup = (typeof peopleGroupOptions)[number]["value"]

export function peopleGroupMinimumCount(group: PeopleGroup): number {
  return peopleGroupOptions.find((option) => option.value === group)?.minimumCount ?? 1
}

type Props = {
  value: PeopleGroup
  onChange: (v: PeopleGroup) => void
  className?: string
}

/** Селектор «сколько человек»: 1 / 2 / 3–4 / 5+ с aria-pressed */
export function PeopleSelector({ value, onChange, className = "" }: Props) {
  const [hover, setHover] = useState<PeopleGroup | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <div
      role="group"
      aria-label="Сколько человек оформляете"
      className={`inline-flex items-center gap-1 p-1 bg-canvas border border-line rounded-md ${className}`}
    >
      {peopleGroupOptions.map((o) => {
        const active = value === o.value
        return (
          <motion.button
            key={o.label}
            type="button"
            aria-pressed={active}
            aria-label={`${o.label} ${o.caption}`}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            onMouseEnter={() => setHover(o.value)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onChange(o.value)}
            className={`px-4 py-2 rounded-[4px] text-sm font-medium transition-all duration-300 ${
              active
                ? "bg-ink text-white"
                : "text-ink-500 hover:text-ink hover:bg-surface"
            }`}
          >
            {o.label}
          </motion.button>
        )
      })}
      <span className="pl-2 pr-3 text-xs text-muted hidden sm:block" aria-live="polite">
        {hover !== null
          ? peopleGroupOptions.find((o) => o.value === hover)?.caption
          : peopleGroupOptions.find((o) => o.value === value)?.caption}
      </span>
    </div>
  )
}
