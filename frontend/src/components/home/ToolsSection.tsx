import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Sparkles, ListChecks, ArrowUpRight, ScanSearch } from "lucide-react"
import { Reveal, SplitText, Tilt } from "../../anim/motion"

/**
 * Инструменты: квиз-расчёт, трекер заявки, чек-лист документов.
 */
export function ToolsSection() {
  return (
    <section id="quiz" className="relative bg-surface py-20 md:py-28 overflow-hidden scroll-mt-24 border-t border-line sec-round-t">
      <div className="relative mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-4 mb-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            05 / Инструменты
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </Reveal>

        <Reveal className="mb-12 max-w-3xl">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="ПОПРОБУЙТЕ САМИ" stagger={0.018} />
          </h2>
          <p className="mt-5 text-ink-500 max-w-xl leading-relaxed">
            Расчёт, трекер и чек-лист — <span className="em">бесплатно и без регистрации</span>.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-4">
          {/* Расчёт — большая панель */}
          <Reveal className="lg:col-span-7">
            <Tilt max={4} className="h-full">
            <Link
              to="/order"
              className="group shine block h-full relative overflow-hidden rounded-2xl bg-milk text-ink border border-line p-8 lg:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-pop"
            >
              {/* Пульсирующее тёплое свечение в углу */}
              <span
                className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-70 animate-warm-pulse"
                style={{ background: "radial-gradient(closest-side, rgba(229,206,183,.75), transparent)" }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full opacity-50 animate-warm-pulse"
                style={{ background: "radial-gradient(closest-side, rgba(255,255,255,.9), transparent)", animationDelay: "2.5s" }}
                aria-hidden="true"
              />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl border border-line-strong/60 bg-white/70 text-accent flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-3">
                  Расчёт · 1 минута
                </div>
                <h3 className="font-display font-semibold text-3xl lg:text-4xl mb-4">
                  Расчёт стоимости
                  <br />и план действий
                </h3>
                <p className="text-ink-500 max-w-md leading-relaxed mb-8">
                  Укажите количество человек и телефон — покажем стоимость
                  с семейной скидкой и перезвоним в рабочее время.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium border-b border-accent/50 pb-1 text-accent group-hover:border-accent transition-colors">
                  Рассчитать стоимость
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </Link>
            </Tilt>
          </Reveal>

          {/* Трекер и чек-лист */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Reveal delay={0.08}>
              <Tilt max={5}>
              <Link
                to="/track"
                id="tracker"
                className="group block relative overflow-hidden rounded-2xl bg-surface border border-line p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-canvas border border-line text-ink flex items-center justify-center transition-all duration-500 group-hover:rotate-6 group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                    <ScanSearch className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-accent">
                    по ссылке-доступу
                  </span>
                </div>
                <h3 className="font-display font-semibold text-xl text-ink mb-2 transition-colors duration-300 group-hover:text-accent">
                  Трекер заявки
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  Ссылка для отслеживания появляется после отправки заявки —
                  по ней вы видите этап: от получения до подачи в госорган.
                </p>

                <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <motion.div
                      key={n}
                      className={`h-1 flex-1 rounded-full ${n < 3 ? "bg-accent" : "bg-line"}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 * n, duration: 0.4, ease: [0.22, 0.72, 0.2, 1] }}
                      style={{ originX: 0 }}
                    />
                  ))}
                </div>
              </Link>
              </Tilt>
            </Reveal>

            <Reveal delay={0.16}>
              <Tilt max={5}>
              <Link
                to="/checklist"
                className="group block relative overflow-hidden rounded-2xl bg-surface border border-line p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
              >
                {/* Акцентная подложка проявляется при наведении */}
                <span
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl bg-canvas border border-line text-ink flex items-center justify-center transition-all duration-500 group-hover:rotate-6 group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                    <ListChecks className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted opacity-0 transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="relative mt-5 font-display font-semibold text-xl text-ink transition-colors duration-300 group-hover:text-accent">
                  Чек-лист документов
                </h3>
                <p className="relative mt-2 text-sm text-ink-500 leading-relaxed">
                  Отметьте, что уже есть на руках — получите персональный список
                  недостающего и сроки.
                </p>
              </Link>
              </Tilt>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2} className="mt-8 text-xs text-muted leading-relaxed max-w-2xl">
          Инструменты носят справочный характер и не заменяют консультацию
          специалиста. Расчёт не является публичной офертой.
        </Reveal>
      </div>
    </section>
  )
}
