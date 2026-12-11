import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { openLeadModal } from "./LeadModal"

const navLinks = [
  { label: "Для семьи", to: "/dlya-semi" },
  { label: "Услуги", to: "/#services" },
  { label: "Стоимость", to: "/ceny" },
  { label: "Как работает", to: "/#how" },
  { label: "Трекер", to: "/track" },
  { label: "Контакты", to: "/contacts" },
]

const articleLinks = [
  { label: "Все статьи", to: "/blog" },
  { label: "Что даёт московская прописка", to: "/blog/chto-daet-moskovskaya-propiska" },
  { label: "Постоянная и временная регистрация", to: "/blog/postoyannaya-i-vremennaya-propiska" },
  { label: "Прописка через Госуслуги", to: "/blog/propiska-cherez-gosuslugi" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [articlesOpen, setArticlesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setArticlesOpen(false)
  }, [location.pathname])

  const goSection = (hash: string) => {
    if (location.pathname !== "/") {
      navigate("/" + hash)
      setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 950)
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  /** Активный пункт: точное совпадение пути либо якорь видимой секции на главной */
  const [activeHash, setActiveHash] = useState("")

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHash("")
      return
    }
    const anchors = navLinks.filter((l) => l.to.startsWith("/#")).map((l) => l.to.slice(1))
    const onSpy = () => {
      const line = 160
      let current = ""
      for (const hash of anchors) {
        const el = document.querySelector(hash)
        if (!el) continue
        if (el.getBoundingClientRect().top <= line) current = hash
      }
      setActiveHash(current)
    }
    onSpy()
    window.addEventListener("scroll", onSpy, { passive: true })
    return () => window.removeEventListener("scroll", onSpy)
  }, [location.pathname])

  const isActive = (to: string) =>
    to.startsWith("/#") ? location.pathname === "/" && activeHash === to.slice(1) : location.pathname === to

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 0.72, 0.2, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-3.5"
      >
        <div
          className={`mx-auto max-w-wrap rounded-[22px] border border-line bg-[#FAF7F1]/92 backdrop-blur-xl transition-all duration-500 ${
            scrolled ? "shadow-lift" : "shadow-card"
          }`}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5 lg:px-6">
            <Link to="/" className="flex shrink-0 items-center gap-2.5 group" aria-label="Регистрация PRO — на главную">
              <motion.div
                whileHover={{ rotate: -8, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 320, damping: 16 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white"
              >
                <span className="font-display font-bold text-sm">Р</span>
              </motion.div>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-semibold tracking-tight text-ink">
                  Регистрация<span className="text-accent">PRO</span>
                </span>
                <span className="block text-[8px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Москва и область
                </span>
              </span>
            </Link>

            <nav className="hidden lg:flex min-w-0 items-center gap-5 xl:gap-7" aria-label="Основная навигация">
              {navLinks.slice(0, 3).map((l) => (
                <button
                  key={l.label}
                  onClick={() => (l.to.startsWith("/#") ? goSection(l.to.slice(1)) : navigate(l.to))}
                  className={`group relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-300 ${
                    isActive(l.to) ? "text-accent" : "text-ink-700 hover:text-accent"
                  }`}
                >
                  {isActive(l.to) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-accent/10"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      aria-hidden="true"
                    />
                  )}
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </button>
              ))}

              <div
                className="relative"
                onMouseEnter={() => setArticlesOpen(true)}
                onMouseLeave={() => setArticlesOpen(false)}
              >
                <button
                  onClick={() => setArticlesOpen((v) => !v)}
                  aria-expanded={articlesOpen}
                  aria-haspopup="true"
                  className="flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-ink-700 transition-colors duration-300 hover:text-accent"
                >
                  Статьи
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${articlesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {articlesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease: [0.22, 0.72, 0.2, 1] }}
                      className="absolute left-0 top-full pt-4 w-[300px]"
                    >
                      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-pop">
                        {articleLinks.map((a) => (
                          <Link
                            key={a.to}
                            to={a.to}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-ink-700 hover:bg-canvas hover:text-ink transition-colors border-b border-line last:border-0"
                          >
                            {a.label}
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(3).map((l) => (
                <button
                  key={l.label}
                  onClick={() => (l.to.startsWith("/#") ? goSection(l.to.slice(1)) : navigate(l.to))}
                  className={`group relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-300 ${
                    isActive(l.to) ? "text-accent" : "text-ink-700 hover:text-accent"
                  }`}
                >
                  {isActive(l.to) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-accent/10"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      aria-hidden="true"
                    />
                  )}
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              <a
                href="tel:+74950000000"
                className="hidden whitespace-nowrap text-[13px] font-semibold text-ink-700 transition-colors hover:text-accent xl:flex xl:items-center xl:gap-1.5"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                +7 (495) 000-00-00
              </a>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openLeadModal("header")}
                className="btn-primary shrink-0 whitespace-nowrap !bg-ink px-5 py-2.5 text-[12px]"
                data-lead="header"
              >
                <span className="hidden xl:inline">Связаться с нами</span>
                <span className="xl:hidden">Связаться</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            <button
              className="p-2 text-ink lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-canvas lg:hidden flex flex-col overflow-y-auto"
          >
            <div className="flex justify-between items-center px-5 py-5 border-b border-line">
              <span className="font-display font-semibold text-lg text-ink">
                Регистрация<span className="text-accent">PRO</span>
              </span>
              <button onClick={() => setIsOpen(false)} className="text-ink p-2" aria-label="Закрыть меню">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center gap-1 px-8 py-8" aria-label="Мобильная навигация">
              {[...navLinks, { label: "Расчёт стоимости", to: "/order" }].map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: [0.22, 0.72, 0.2, 1] }}
                >
                  <button
                    onClick={() =>
                      l.to.startsWith("/#") ? goSection(l.to.slice(1)) : navigate(l.to)
                    }
                    className="block w-full text-left font-display text-3xl font-semibold text-ink hover:text-accent transition-colors py-2"
                  >
                    {l.label}
                  </button>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * navLinks.length, duration: 0.4, ease: [0.22, 0.72, 0.2, 1] }}
                className="mt-4 pt-4 border-t border-line"
              >
                <span className="text-xs uppercase tracking-[0.16em] text-muted mb-2 block">Статьи</span>
                {articleLinks.map((a) => (
                  <Link
                    key={a.to}
                    to={a.to}
                    className="block text-lg text-ink-700 hover:text-accent transition-colors py-1.5"
                  >
                    {a.label}
                  </Link>
                ))}
              </motion.div>
            </nav>

            <div className="px-8 pb-10 space-y-4 border-t border-line pt-6">
              <a href="tel:+74950000000" className="flex items-center gap-2 text-ink-700 font-medium">
                <Phone className="w-4 h-4" aria-hidden="true" /> +7 (495) 000-00-00
              </a>
              <p className="text-xs text-muted leading-relaxed">
                Мы не государственное учреждение. Решение о регистрации принимает
                ГУВМ МВД России.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
