import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center px-4 pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 0.72, 0.2, 1] }}
        className="text-center max-w-md"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
          Ошибка 404
        </span>
        <div className="font-display font-semibold text-7xl text-ink mb-4 tabular-nums">404</div>
        <h1 className="font-display font-semibold text-2xl text-ink mb-3">Страница не найдена</h1>
        <p className="text-ink-500 mb-8 leading-relaxed">
          Возможно, страница была перемещена или удалена. Вернитесь на главную
          или посмотрите каталог услуг.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="btn-primary">
            <span>На главную</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link to="/services" className="btn-outline">
            Каталог услуг
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
