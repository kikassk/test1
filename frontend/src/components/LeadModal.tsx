import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { LeadForm } from "./LeadForm"

let listener: ((source: string) => void) | null = null

/** Открыть модалку заявки из любого обработчика */
export function openLeadModal(source = "modal") {
  listener?.(source)
}

/**
 * Глобальная модалка-лид по образцу референса:
 * открывается по клику на [data-lead] (кроме ведущих на /order),
 * ловит Esc, блокирует скролл, возвращает фокус.
 */
export function LeadModal() {
  const [source, setSource] = useState<string | null>(null)
  const [lastFocus, setLastFocus] = useState<Element | null>(null)

  useEffect(() => {
    listener = openLeadModal
    return () => {
      listener = null
    }
  }, [])

  // Глобальный перехват кликов по [data-lead]
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-lead]")
      if (!target) return
      const href = target.getAttribute("href") || ""
      // Не перехватываем навигацию на квиз — там форма своя,
      // и кнопки отправки внутри уже открытых форм
      if (href.startsWith("/order")) return
      if (href.startsWith("tel:") || href.startsWith("mailto:")) return
      if (target.closest("form")) return
      if (target.getAttribute("type") === "submit") return
      e.preventDefault()
      setSource(target.dataset.lead || "modal")
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  // Пока модалка открыта: Esc + блокировка скролла
  useEffect(() => {
    if (!source) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSource(null)
    }
    document.addEventListener("keydown", onKey)
    document.body.classList.add("lead-modal-open")
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.classList.remove("lead-modal-open")
      document.body.style.overflow = prevOverflow
    }
  }, [source])

  // Закрытие: вернуть фокус на элемент, открывший модалку
  useEffect(() => {
    if (source) {
      setLastFocus(document.activeElement)
    } else if (lastFocus instanceof HTMLElement) {
      lastFocus.focus()
      setLastFocus(null)
    }
  }, [source]) // eslint-disable-line react-hooks/exhaustive-deps

  const open = source !== null

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 0.72, 0.2, 1] }}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Оставить заявку"
        >
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={() => setSource(null)}
            aria-hidden="true"
          />

          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 0.72, 0.2, 1] }}
            className="form-panel relative z-10 w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-pop max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setSource(null)}
              aria-label="Закрыть"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full border border-line bg-surface flex items-center justify-center text-ink-500 hover:text-ink hover:border-line-strong transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="p-5 sm:p-7">
              <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                Заявка · {source}
              </span>
              <LeadForm source={source ?? "modal"} title="Оставить заявку" embedded />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
