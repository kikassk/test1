import { useRef } from "react"
import { Link } from "react-router-dom"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { ArrowDown, ArrowUpRight, Check } from "lucide-react"
import { Reveal } from "../../anim/motion"
import { LeadForm } from "../LeadForm"

const assurances = ["Условия до начала работы", "Проверка требований", "Понятный список документов"]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 56])

  // Мягкое световое пятно, следующее за курсором (только десктоп, без reduce-motion)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const glowX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 })
  const glowY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 })

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduceMotion || e.pointerType !== "mouse") return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    pointerX.set(e.clientX - rect.left)
    pointerY.set(e.clientY - rect.top)
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={onPointerMove}
      className="relative overflow-hidden bg-ink pb-20 pt-32 text-canvas md:pb-28 md:pt-40 lg:pb-40"
    >
      {/* Световое пятно за курсором */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-[520px] w-[520px] rounded-full opacity-60"
          style={{
            x: glowX,
            y: glowY,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(closest-side, rgba(229,206,183,0.16), rgba(229,206,183,0.05) 55%, transparent 75%)",
          }}
        />
      )}
      <div
        className="pointer-events-none absolute -right-52 -top-72 h-[760px] w-[760px] rounded-full border border-white/[0.08]"
        aria-hidden="true"
      >
        <motion.div
          className="absolute inset-12 rounded-full border border-accent/25"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={reduceMotion ? undefined : { duration: 72, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-28 rounded-full border border-white/[0.06]" />
      </div>
      <div className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full halo opacity-70 animate-warm-pulse" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 0.72, 0.2, 1] }}
          className="mb-10 flex items-center gap-4 md:mb-14"
        >
          <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-canvas/65">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-accent animate-pulse-ring" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Регистрация в Москве
          </span>
          <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
          <span className="hidden text-[10px] uppercase tracking-[0.18em] text-canvas/40 sm:inline">
            Порядок. Документы. Сопровождение.
          </span>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative z-10 lg:col-span-7">
            <h1 className="max-w-[850px] font-display text-[11vw] leading-[0.92] tracking-[-0.035em] text-canvas sm:text-[8vw] lg:text-[5.4vw] xl:text-[72px]">
              <motion.span
                initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 30% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.8, ease: [0.22, 0.72, 0.2, 1] }}
                className="block"
              >
                Регистрация
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 30% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 0.72, 0.2, 1] }}
                className="block text-gradient"
              >
                без лишней
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 30% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 0.72, 0.2, 1] }}
                className="block"
              >
                неопределённости
              </motion.span>
            </h1>

            <Reveal delay={0.38}>
              <p className="mt-7 max-w-[610px] text-base leading-relaxed text-canvas/70 sm:text-lg">
                Разберём требования, подготовим понятный план и поможем пройти каждый этап. Состав услуги, сроки и стоимость согласуем до начала работы.
              </p>
            </Reveal>

            <Reveal delay={0.48} className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/order"
                className="btn-primary !bg-accent text-white inline-flex items-center gap-2"
                data-lead="hero"
              >
                <span>Рассчитать условия</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/dlya-semi"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3.5 text-sm font-semibold text-canvas transition-colors hover:border-accent-soft/70 hover:text-accent-soft"
              >
                Оформление для семьи
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.58} className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {assurances.map((item) => (
                <span key={item} className="inline-flex items-center gap-2 text-xs text-canvas/65">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-accent-soft/35 text-accent-soft">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="relative lg:col-span-5 lg:pb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, clipPath: "inset(8% 0 0 0 round 48% 48% 14px 14px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0 0 round 48% 48% 14px 14px)" }}
              transition={{ duration: 1, delay: 0.16, ease: [0.22, 0.72, 0.2, 1] }}
              className="hero-arch relative aspect-[4/3] overflow-hidden border border-white/15 bg-ink-700 shadow-pop sm:aspect-[16/11] lg:aspect-[4/5]"
            >
              <motion.img
                src="/img/hero.jpg"
                alt="Светлая гостиная в тёплых природных оттенках"
                width={1600}
                height={1195}
                loading="eager"
                style={{ y: reduceMotion ? 0 : photoY }}
                className="absolute inset-0 h-[115%] w-full object-cover photo-warm will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <span className="max-w-[190px] text-xs leading-relaxed text-white/85">
                  Персональный разбор вашей ситуации
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 animate-bob">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </motion.div>

            <div className="absolute -left-4 top-[18%] hidden h-20 w-20 rounded-full border border-accent-soft/45 lg:block" aria-hidden="true">
              <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 rounded-full bg-accent-soft" />
            </div>
            <motion.div
              className="absolute -right-3 top-8 rounded-sm bg-accent px-4 py-3 text-white shadow-card sm:right-4 lg:right-[-30px]"
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="block font-display text-4xl leading-none">20%</span>
              <span className="mt-1 block max-w-[120px] text-[9px] font-semibold uppercase tracking-[0.12em]">
                скидка для семьи от двух человек
              </span>
            </motion.div>

            <Reveal delay={0.54} className="relative z-10 mt-5 sm:mx-auto sm:max-w-[480px] lg:absolute lg:-bottom-14 lg:left-[-5.5rem] lg:mt-0 lg:w-[340px]">
              <LeadForm source="hero" compact title={null} className="shadow-pop" />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.7} className="mt-16 border-t border-white/15 pt-6 lg:mt-24">
          <div className="flex flex-col gap-4 text-xs leading-relaxed text-canvas/55 sm:flex-row sm:items-end sm:justify-between">
            <p>Москва и Московская область · условия фиксируются до начала работы</p>
            <p className="max-w-lg">
              Мы не государственное учреждение. Решение о регистрации принимает
              уполномоченный орган — ГУВМ МВД России.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
