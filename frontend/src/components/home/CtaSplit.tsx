import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Phone } from "lucide-react"
import { Reveal, SplitText, Magnetic, Parallax } from "../../anim/motion"
import { LeadForm } from "../LeadForm"

/**
 * Финальный CTA: фото + лид-форма, контакт телефоном.
 */
export function CtaSplit() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const photoY = useTransform(scrollYProgress, [0, 1], [-40, 40])

  return (
    <section ref={ref} className="relative bg-milk overflow-hidden border-t border-line">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Левая часть — заголовок и контакты */}
          <div className="lg:col-span-6">
            <Reveal className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                12 / Консультация
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </Reveal>

            <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
              <SplitText text="ОБСУДИМ ВАШУ СИТУАЦИЮ" stagger={0.02} />
              <br />
              <span className="em">И СЛЕДУЮЩИЕ ШАГИ</span>
            </h2>

            <Reveal delay={0.2}>
              <p className="mt-6 text-ink-500 leading-relaxed max-w-lg">
                Оставьте телефон. Уточним вашу задачу, расскажем о возможном порядке действий и объясним, какие документы стоит подготовить.
              </p>
            </Reveal>

            <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
              <Magnetic strength={0.22}>
                <a href="tel:+74950000000" className="btn-outline inline-flex" data-lead="cta-phone">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  +7 (495) 000-00-00
                </a>
              </Magnetic>
            </Reveal>

            {/* Фото */}
            <Reveal delay={0.35} className="mt-10 relative overflow-hidden rounded-2xl border border-line aspect-[16/9] bg-line/40">
              <Parallax speed={0.06} className="absolute inset-0">
                <motion.img
                  src="/img/lead.jpg"
                  alt="Уютная гостиная с диваном"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  style={{ y: photoY }}
                  className="absolute inset-0 w-full h-[120%] object-cover photo-warm will-change-transform"
                />
              </Parallax>
            </Reveal>

            <p className="mt-6 text-[11px] text-muted leading-relaxed max-w-lg">
              Консультация не является публичной офертой. Мы не государственное
              учреждение; решение о регистрации принимает ГУВМ МВД России.
            </p>
          </div>

          {/* Правая часть — форма */}
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28">
            <LeadForm source="cta" title="Оставить заявку" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
