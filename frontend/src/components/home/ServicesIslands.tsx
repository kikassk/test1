import { Link } from "react-router-dom"
import { ArrowUpRight, User, Users, Baby, Home, Sparkles, MapPin } from "lucide-react"
import { Reveal, Stagger, StaggerItem, Magnetic } from "../../anim/motion"
import { SectionHead } from "./SectionHead"

type Item = {
  num: string
  title: string
  desc: string
  to: string
  icon: React.ReactNode
}

const items: Item[] = [
  {
    num: "01",
    title: "Для себя",
    desc: "Разберём основание, документы и порядок подачи. Стоимость зависит от региона и ситуации.",
    to: "/order",
    icon: <User className="h-5 w-5" />,
  },
  {
    num: "02",
    title: "Для всей семьи",
    desc: "Посмотрите семейный сценарий, предварительный расчёт и требования к документам.",
    to: "/dlya-semi",
    icon: <Users className="h-5 w-5" />,
  },
  {
    num: "03",
    title: "Дети",
    desc: "Прописка ребёнка: какие документы нужны и как оформляют детей.",
    to: "/checklist",
    icon: <Baby className="h-5 w-5" />,
  },
  {
    num: "04",
    title: "Без своей квартиры",
    desc: "Разъясним, какие основания и согласия могут потребоваться в вашей ситуации.",
    to: "/order",
    icon: <Home className="h-5 w-5" />,
  },
  {
    num: "05",
    title: "Возможности",
    desc: "Что даёт московская прописка: возможности и ограничения постоянной регистрации.",
    to: "/blog",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    num: "06",
    title: "Переезд в Москву",
    desc: "Как оформить постоянный московский адрес после переезда.",
    to: "/services",
    icon: <MapPin className="h-5 w-5" />,
  },
]

export function ServicesIslands() {
  return (
    <section id="services" className="relative scroll-mt-24 bg-canvas py-16 md:py-24 sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <SectionHead
          num="03"
          label="Для кого оформляем"
          title={
            <>
              Подготовка документов <span className="em">под вашу ситуацию</span>
            </>
          }
          sub="Выберите направление и изучите порядок действий, документы и предварительные условия."
        />

        <Stagger className="mt-10 divide-y divide-line border-y border-line" gap={0.06} amount={0.15}>
          {items.map((item) => (
            <StaggerItem key={item.num} y={18}>
              <Link
                to={item.to}
                className="group relative flex items-center gap-4 overflow-hidden py-5 transition-colors duration-300 hover:bg-surface/60 sm:gap-6 sm:py-6"
              >
                {/* Заливка строки слева направо при наведении */}
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-accent/12 via-accent/5 to-transparent transition-all duration-700 ease-out group-hover:w-full"
                  aria-hidden="true"
                />
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-all duration-500 group-hover:rotate-12 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-card">
                  {item.icon}
                </span>
                <div className="relative min-w-0 flex-1">
                  <h3 className="relative inline-block font-display text-xl font-normal text-ink transition-transform duration-500 group-hover:translate-x-1 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-500 group-hover:after:w-full">{item.title}</h3>
                  <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-500 transition-transform duration-500 group-hover:translate-x-1">{item.desc}</p>
                </div>
                <span className="relative hidden font-display text-sm tabular-nums text-muted transition-colors duration-300 group-hover:text-accent sm:block">
                  {item.num}
                </span>
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent text-accent transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-4xl border border-dashed border-line-strong bg-surface/40 px-6 py-6 sm:flex-row sm:items-center sm:px-8 radius-br-lg">
            <div className="flex items-center gap-4">
              <div className="hidden h-20 w-28 shrink-0 overflow-hidden rounded-2xl border border-line sm:block">
                <img
                  src="/img/moscow-premium.jpg"
                  alt="Современный жилой комплекс"
                  width={1600}
                  height={1068}
                  loading="lazy"
                  className="h-full w-full object-cover photo-warm"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink">Не нашли свой вариант?</p>
                <p className="mt-1 text-sm text-ink-500">Опишите задачу — поможем понять, какие вопросы нужно проверить.</p>
              </div>
            </div>
            <Magnetic strength={0.25}>
              <Link to="/order" className="btn-primary shrink-0" data-lead="situations">
                <span>Задать вопрос</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
