import { useRef, ReactNode, useEffect, useState } from "react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useScroll,
  useTransform as useTransform2,
} from "framer-motion"

type RevealProps = {
  children: ReactNode
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  className?: string
  duration?: number
  once?: boolean
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  duration = 0.7,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const offsets = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { x: -24, y: 0 },
    right: { x: 24, y: 0 },
    none: { x: 0, y: 0 },
  }

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 12% 0)", scale: 0.985, ...offsets[direction] }}
      whileInView={reduceMotion
        ? { opacity: 1 }
        : { opacity: 1, clipPath: "inset(0 0 0% 0)", scale: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: reduceMotion ? 0 : duration, delay: reduceMotion ? 0 : delay, ease: [0.22, 0.72, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.08,
  as: Tag = "span",
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: "span" | "h1" | "h2" | "h3" | "p"
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduceMotion = useReducedMotion()
  const words = text.split(" ")
  const MotionTag = motion[Tag] as typeof motion.span

  return (
    <MotionTag ref={ref as never} className={className} aria-label={text}>
      {words.map((word, index) => (
        // padding + отрицательный margin: маска шире строки, чтобы
        // overflow-hidden не срезал верхушки/низ выносных элементов
        <span
          key={index}
          className="inline-block overflow-hidden align-bottom pt-[0.16em] pb-[0.18em] -mt-[0.16em] -mb-[0.18em]"
        >
          <motion.span
            className="inline-block"
            aria-hidden="true"
            initial={reduceMotion ? false : { y: "112%", opacity: 0, rotateX: 12 }}
            animate={reduceMotion || inView ? { y: "0%", opacity: 1, rotateX: 0 } : {}}
            transition={{
              duration: reduceMotion ? 0 : 0.72,
              delay: reduceMotion ? 0 : delay + index * stagger,
              ease: [0.22, 0.72, 0.2, 1],
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </MotionTag>
  )
}

export function CountUp({
  to,
  duration = 1.6,
  suffix = "",
  prefix = "",
  className = "",
}: {
  to: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)
  const animated = useRef(false)

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setValue(to)
      animated.current = true
      return
    }

    const from = animated.current ? value : 0
    animated.current = true
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + (to - from) * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to, duration, reduceMotion])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString("ru-RU")}
      {suffix}
    </span>
  )
}

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 200, damping: 15, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 200, damping: 15, mass: 0.4 })

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={(event) => {
        if (reduceMotion) return
        const bounds = ref.current?.getBoundingClientRect()
        if (!bounds) return
        mx.set((event.clientX - bounds.left - bounds.width / 2) * strength)
        my.set((event.clientY - bounds.top - bounds.height / 2) * strength)
      }}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function Tilt({
  children,
  className = "",
  max = 8,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sry = useSpring(ry, { stiffness: 150, damping: 18 })

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onMouseMove={(event) => {
        if (reduceMotion) return
        const bounds = ref.current?.getBoundingClientRect()
        if (!bounds) return
        const x = (event.clientX - bounds.left) / bounds.width - 0.5
        const y = (event.clientY - bounds.top) / bounds.height - 0.5
        ry.set(x * max * 2)
        rx.set(-y * max * 2)
      }}
      onMouseLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function Parallax({
  children,
  speed = 0.15,
  className = "",
}: {
  children: ReactNode
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform2(scrollYProgress, [0, 1], [speed * 100, -speed * 100])

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

/** Контейнер для каскадного (stagger) въезда дочерних элементов. */
export function Stagger({
  children,
  className = "",
  delay = 0,
  gap = 0.08,
  amount = 0.3,
}: {
  children: ReactNode
  className?: string
  delay?: number
  gap?: number
  amount?: number
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduceMotion ? 0 : gap, delayChildren: reduceMotion ? 0 : delay } },
      }}
    >
      {children}
    </motion.div>
  )
}

/** Элемент для Stagger: мягкое появление с лёгким размытием. */
export function StaggerItem({
  children,
  className = "",
  y = 26,
}: {
  children: ReactNode
  className?: string
  y?: number
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: [0.22, 0.72, 0.2, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/** Появление с размытием — для блоков, которые не нуждаются в сдвиге. */
export function BlurIn({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: "blur(10px)", scale: 1.02 }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 0.72, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Независимо «дышащий» блок — лёгкое парение вверх-вниз. */
export function Float({
  children,
  className = "",
  range = 10,
  duration = 6,
}: {
  children: ReactNode
  className?: string
  range?: number
  duration?: number
}) {
  const reduceMotion = useReducedMotion()
  if (reduceMotion) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      animate={{ y: [-range, range, -range] }}
      transition={{ duration, ease: "easeInOut", repeat: Infinity }}
    >
      {children}
    </motion.div>
  )
}

/** Счётчик с «прокруткой» цифр и форматированием (100 000 ₽). */
export function useElementProgress(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  return scrollYProgress
}
