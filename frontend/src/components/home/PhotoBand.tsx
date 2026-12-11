import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Reveal, SplitText } from "../../anim/motion"

/**
 * Фото-полоса на всю ширину: тёплое фото с параллаксом и коротким тезисом.
 * Служит «перебивкой» между текстовыми секциями.
 */
export function PhotoBand() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <section
      ref={ref}
      aria-label="Как выглядит наша работа"
      className="relative overflow-hidden border-t border-line bg-ink"
    >
      <div className="absolute inset-0 bg-line/40" aria-hidden="true" />
      <div className="absolute inset-0 animate-kenburns" aria-hidden="true">
        <motion.img
          src="/img/services.jpg"
          alt="Москва: вид на Москву-реку и город"
          width={2400}
          height={1200}
          loading="lazy"
          style={{ y }}
          className="absolute inset-0 w-full h-[125%] object-cover photo-warm will-change-transform"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/20" aria-hidden="true" />

      <div className="relative mx-auto max-w-wrap px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <Reveal className="flex items-center gap-4 mb-8 max-w-3xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
            10 / Москва и регионы
          </span>
          <span className="h-px flex-1 bg-white/25" aria-hidden="true" />
        </Reveal>

        <h2 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[56px] leading-[1.04] text-white max-w-4xl">
          <SplitText text="СПОКОЙНО, ПО ЗАКОНУ," stagger={0.016} />
          <br className="hidden sm:block" />{" "}
          <span className="em-on-dark">без суеты</span>
        </h2>

        <Reveal delay={0.25} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 max-w-3xl">
          {[
            "Договор до начала работ",
            "Проверка документов до подачи",
            "Сопровождение до результата",
          ].map((t) => (
            <span key={t} className="inline-flex items-center gap-2.5 text-sm text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
