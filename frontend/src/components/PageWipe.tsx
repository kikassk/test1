import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

/**
 * Page-transition: светлая «бумажная» шторка перекрывает экран
 * при смене маршрута и уезжает вверх.
 */
export function PageWipe() {
  const location = useLocation()
  const [wipe, setWipe] = useState(false)
  const mounted = useRef(false)

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    setWipe(true)
    const t = setTimeout(() => setWipe(false), 900)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <AnimatePresence>
      {wipe && (
        <motion.div
          key="wipe"
          className="fixed inset-0 z-[80] pointer-events-none bg-ink"
          initial={{ y: "100%" }}
          animate={{ y: ["100%", "0%", "0%", "-100%"] }}
          transition={{
            duration: 0.9,
            times: [0, 0.4, 0.5, 1],
            ease: [0.76, 0, 0.24, 1],
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="font-display font-semibold text-white text-4xl tracking-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 1.1] }}
              transition={{ duration: 0.9, times: [0, 0.35, 0.55, 1] }}
            >
              Р
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
