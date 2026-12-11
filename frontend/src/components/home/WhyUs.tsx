import { Link } from "react-router-dom"
import { ArrowUpRight, MapPin, Handshake, FileSignature } from "lucide-react"
import { Reveal, Stagger, StaggerItem, Tilt, Parallax } from "../../anim/motion"
import { SectionHead } from "./SectionHead"

const reasons = [
  {
    num: "01",
    icon: MapPin,
    title: "Проверка условий",
    desc: "Уточним основание проживания и требования к помещению до перехода к оформлению.",
  },
  {
    num: "02",
    icon: Handshake,
    title: "Согласия заранее",
    desc: "Если в вашем случае нужно согласие собственника, объясним порядок и необходимые документы.",
  },
  {
    num: "03",
    icon: FileSignature,
    title: "Понятные условия",
    desc: "До начала работы согласуем состав услуги, стоимость и договорные условия.",
  },
]

export function WhyUs() {
  return (
    <section id="about" className="relative scroll-mt-24 bg-canvas py-6 md:py-10">
      <div className="mx-auto max-w-wrap px-3 sm:px-5 lg:px-6">
        <div className="rounded-5xl border border-line/80 bg-surface px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <SectionHead
            num="02"
            label="Почему к нам"
            title={
              <>
                Понятный порядок <span className="em">на каждом этапе</span>
              </>
            }
            sub="Сначала разбираем ситуацию и требования, затем согласуем документы, стоимость и порядок действий."
          />

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {/* Фото */}
            <Reveal className="lg:col-span-5">
              <Tilt max={5} className="h-full">
              <div className="relative h-full min-h-[320px] overflow-hidden border border-line bg-line/40 radius-photo">
                <Parallax speed={0.08} className="absolute inset-0">
                <img
                  src="/img/trust.jpg"
                  alt="Документы и условия до начала работы"
                  width={1600}
                  height={1059}
                  loading="lazy"
                  className="absolute inset-0 h-[118%] w-full object-cover photo-warm"
                />
                </Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    Фиксируем условия
                  </span>
                  <p className="mt-1 font-display text-xl font-semibold text-white">
                    Согласуем до начала работ
                  </p>
                </div>
              </div>
              </Tilt>
            </Reveal>

            {/* Преимущества */}
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1" gap={0.1}>
              {reasons.map((r, i) => (
                <StaggerItem key={r.title} className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
                  <div className="group relative flex h-full items-start gap-5 overflow-hidden rounded-4xl border border-line/80 bg-canvas/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:bg-canvas hover:shadow-lift sm:p-7">
                    <span
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(420px circle at 85% 0%, rgba(229,206,183,.45), transparent 65%)",
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-700 ease-out group-hover:w-full"
                      aria-hidden="true"
                    />
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-ink transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                      <r.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="relative min-w-0">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-accent">{r.title}</h3>
                        <span className="ml-auto font-display text-xs font-semibold tabular-nums text-line-strong transition-colors duration-300 group-hover:text-accent">
                          {r.num}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{r.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Reveal delay={0.2} className="mt-8">
            <Link
              to="/order"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              Подобрать вариант
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
