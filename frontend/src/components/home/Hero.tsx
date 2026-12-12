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
import { Reveal, CountUp, Magnetic, Tilt, Float } from "../../anim/motion"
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
      className="relative overflow-hidden pb-20 pt-24 text-ink md:pb-28 md:pt-28 lg:pb-40 lg:pt-32"
      style={{
        background:
          "radial-gradient(circle at 84% 18%, rgba(216,189,149,.42), transparent 34%), linear-gradient(132deg, #FBF8F2 0%, #F2E8D9 58%, #EADBC6 100%)",
      }}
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
              "radial-gradient(closest-side, rgba(255,255,255,0.85), rgba(255,255,255,0.35) 55%, transparent 75%)",
          }}
        />
      )}
      <div
        className="pointer-events-none absolute -right-52 -top-72 h-[760px] w-[760px] rounded-full border border-ink/[0.07]"
        aria-hidden="true"
      >
        <motion.div
          className="absolute inset-12 rounded-full border border-accent/25"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={reduceMotion ? undefined : { duration: 72, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-28 rounded-full border border-ink/[0.05]" />
      </div>
      <div className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full halo opacity-70 animate-warm-pulse" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 0.72, 0.2, 1] }}
          className="mb-7 flex items-center gap-4 md:mb-9"
        >
          <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-500">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-accent animate-pulse-ring" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            01 / Регистрация в Москве
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          <span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted sm:inline">
            Порядок. Документы. Сопровождение.
          </span>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative z-10 lg:col-span-7">
            <h1 className="max-w-[850px] font-display text-[11vw] leading-[0.92] tracking-[-0.035em] text-ink sm:text-[8vw] lg:text-[5.4vw] xl:text-[72px]">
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
                className="block"
              >
                <span className="em">Прописка в Москве</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 30% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 0.72, 0.2, 1] }}
                className="block"
              >
                на законных основаниях!
              </motion.span>
            </h1>

            <Reveal delay={0.38}>
              <p className="mt-7 max-w-[610px] text-base leading-relaxed text-ink-500 sm:text-lg">
                Разберём требования, подготовим понятный план и поможем пройти каждый этап. Состав услуги, сроки и стоимость согласуем до начала работы.
              </p>
            </Reveal>

            <Reveal delay={0.42} className="mt-9 flex items-center gap-5 border-t border-line-strong/50 pt-6">
              <div className="min-w-0">
                <span className="block whitespace-nowrap font-display text-[2.6rem] font-semibold leading-none tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  <CountUp to={100000} prefix="от " suffix=" ₽" />
                </span>
              </div>
              <span className="max-w-[160px] text-[11px] leading-relaxed text-muted">
                за одного человека<br />для семей — скидка 20%
              </span>
            </Reveal>

            <Reveal delay={0.48} className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <Link
                  to="/order"
                  className="btn-primary !bg-ink text-white inline-flex items-center gap-2"
                  data-lead="hero"
                >
                  <span>Подобрать условия</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Magnetic>
              <Link
                to="/ceny"
                className="group inline-flex items-center gap-1.5 border-b border-ink/40 pb-1 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Цены и условия
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.58} className="mt-9 flex flex-wrap gap-2">
              {assurances.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong/50 bg-white/55 px-3.5 py-2 text-[11px] font-semibold text-ink-700 backdrop-blur-sm transition-colors duration-300 hover:border-accent/50 hover:text-accent"
                >
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="relative lg:col-span-5 lg:pb-12">
            <Tilt max={6} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, clipPath: "inset(8% 0 0 0 round 48% 48% 14px 14px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0 0 round 48% 48% 14px 14px)" }}
              transition={{ duration: 1, delay: 0.16, ease: [0.22, 0.72, 0.2, 1] }}
              className="relative aspect-[4/3] overflow-hidden border border-white/70 bg-line/40 sm:aspect-[16/11] lg:aspect-[4/5]"
              style={{
                borderRadius: "44px 44px 150px 44px",
                boxShadow: "16px 18px 0 rgba(201,177,145,.38)",
              }}
            >
              <motion.img
                src="/img/hero.jpg"
                alt="Люксовая гостиная с люстрой в тёплых оттенках"
                width={1600}
                height={1068}
                loading="eager"
                style={{ y: reduceMotion ? 0 : photoY }}
                className="absolute inset-0 h-[115%] w-full object-cover photo-warm will-change-transform animate-kenburns"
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
            </Tilt>

            <Float range={9} duration={7} className="absolute -left-4 top-[18%] hidden h-20 w-20 rounded-full border border-accent-soft/45 lg:block">
              <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 rounded-full bg-accent-soft" aria-hidden="true" />
            </Float>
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

            <Reveal delay={0.54} className="relative z-10 mt-6 w-full max-w-[420px] lg:max-w-none">
              <LeadForm source="hero" compact title={null} className="shadow-pop" />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.7} className="mt-16 border-t border-line pt-6 lg:mt-24">
          <div className="flex flex-col gap-4 text-xs leading-relaxed text-muted sm:flex-row sm:items-end sm:justify-between">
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
