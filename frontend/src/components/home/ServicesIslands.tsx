import { Link } from "react-router-dom"
import { ArrowUpRight, User, Users, Baby, Home, Sparkles, MapPin } from "lucide-react"
import { Reveal } from "../../anim/motion"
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
    <section id="services" className="relative scroll-mt-24 bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <SectionHead
          num="03"
          label="Для кого оформляем"
          title={
            <>
              Подготовка документов <span className="text-accent">под вашу ситуацию</span>
            </>
          }
          sub="Выберите направление и изучите порядок действий, документы и предварительные условия."
        />

        <div className="mt-10 divide-y divide-line border-y border-line">
          {items.map((item, i) => (
            <Reveal key={item.num} delay={i * 0.04}>
              <Link
                to={item.to}
                className="group flex items-center gap-4 py-5 transition-colors duration-300 hover:bg-surface/50 sm:gap-6 sm:py-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                  {item.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-normal text-ink">{item.title}</h3>
                  <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-500">{item.desc}</p>
                </div>
                <span className="hidden font-display text-sm tabular-nums text-muted sm:block">
                  {item.num}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-4xl border border-dashed border-line-strong bg-surface/40 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-display text-lg font-semibold text-ink">Не нашли свой вариант?</p>
              <p className="mt-1 text-sm text-ink-500">Опишите задачу — поможем понять, какие вопросы нужно проверить.</p>
            </div>
            <Link to="/order" className="btn-primary shrink-0" data-lead="situations">
              <span>Задать вопрос</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
