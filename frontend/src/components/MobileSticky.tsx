import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Phone } from "lucide-react"

/**
 * Липкая нижняя панель на мобильных: «Рассчитать стоимость» + звонок.
 * Появляется после прокрутки, скрывается у формы и в футере.
 */
export function MobileSticky({ source = "sticky" }: { source?: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const doc = document.documentElement
      const nearBottom = y + window.innerHeight > doc.scrollHeight - 240
      // Не показываем, если открыт модал или первая лид-форма на экране
      const modalOpen = document.body.classList.contains("lead-modal-open")
      const formNear = Array.from(document.querySelectorAll("[data-lead-form]")).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top < window.innerHeight && r.bottom > 0
      })
      setVisible(y > 520 && !nearBottom && !modalOpen && !formNear)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 0.72, 0.2, 1] }}
          className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-line bg-surface/95 backdrop-blur-md"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex items-stretch gap-2 px-4 py-3">
            <a
              href="tel:+74950000000"
              className="btn-outline flex items-center justify-center px-4 shrink-0"
              aria-label="Позвонить"
              data-lead={`${source}-phone`}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link to="/order" className="btn-primary flex-1" data-lead={source}>
              <span>Рассчитать стоимость</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
