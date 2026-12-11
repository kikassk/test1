import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, FileText, Check } from "lucide-react"
import { Reveal, SplitText, Tilt, BlurIn } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"

type Extended = {
  key: string
  title: string
  desc: string
  docs: string[]
  terms: string
  type: string
  /** Своя цена карточки; undefined → «Индивидуально» */
  priceFrom?: number
}

const catalog: Extended[] = [
  {
    key: "temp-90",
    title: "Временная регистрация до 90 дней",
    type: "temporary",
    priceFrom: 3000,
    desc: "Разберём основание пребывания, требования к документам и возможный порядок обращения.",
    docs: ["Паспорт", "Документ, подтверждающий право пользования", "Согласие собственника"],
    terms: "Сроки определяются регламентом госоргана",
  },
  {
    key: "temp-1y",
    title: "Временная регистрация до 1 года",
    type: "temporary",
    priceFrom: 5000,
    desc: "Уточним, какие документы нужны для выбранного срока и как подготовить их к подаче.",
    docs: ["Паспорт", "Договор аренды или согласие собственника", "Заявление"],
    terms: "Сроки определяются регламентом госоргана",
  },
  {
    key: "temp-3y",
    title: "Временная регистрация до 3 лет",
    type: "temporary",
    priceFrom: 7000,
    desc: "Проверим применимые условия, документы и порядок подачи для длительного пребывания.",
    docs: ["Паспорт", "Правоустанавливающие документы на помещение", "Согласие собственника"],
    terms: "Сроки определяются регламентом госоргана",
  },
  {
    key: "permanent",
    title: "Постоянная регистрация",
    type: "permanent",
    priceFrom: 100000,
    desc: "Помогаем разобраться с документами для обращения по месту жительства. Решение принимает уполномоченный орган.",
    docs: ["Паспорт со отметкой о снятии с учёта", "Заявление по форме №6", "Документ, подтверждающий право на вселение", "Выписка из ЕГРН (при необходимости)"],
    terms: "Решение принимает ГУВМ МВД России",
  },
  {
    key: "migration",
    title: "Миграционный учёт иностранных граждан",
    type: "temporary",
    desc: "Разъясним перечень сведений и порядок действий, применимый к конкретной ситуации иностранного гражданина.",
    docs: ["Паспорт иностранного гражданина", "Уведомление о прибытии", "Документ принимающей стороны"],
    terms: "Сроки установлены законодательством РФ",
  },
  {
    key: "child",
    title: "Регистрация ребёнка",
    type: "temporary",
    desc: "Разберём требования к документам ребёнка и родителей с учётом возраста и основания проживания.",
    docs: ["Свидетельство о рождении", "Паспорт родителя", "Документ на помещение"],
    terms: "Зависит от ситуации и полноты документов",
  },
  {
    key: "docs",
    title: "Сбор и проверка документов",
    type: "temporary",
    desc: "Помогаем определить, какие документы, сведения и согласия могут потребоваться для подачи.",
    docs: ["Паспорт", "Сведения о помещении"],
    terms: "Сроки сбора зависят от ведомств",
  },
  {
    key: "consult",
    title: "Консультация жилищного специалиста",
    type: "permanent",
    desc: "Уточнение исходных данных, перечня документов и возможного порядка действий.",
    docs: ["Описание ситуации", "Копии имеющихся документов"],
    terms: "Состав услуги и стоимость согласуются до начала работы",
  },
  {
    key: "gosuslugi",
    title: "Помощь с подачей через Госуслуги",
    type: "temporary",
    desc: "Помогаем подготовить сведения для электронной подачи и разобраться с дальнейшими шагами.",
    docs: ["Подтверждённая учётная запись на Госуслугах", "Пакет документов в электронном виде"],
    terms: "Зависит от нагрузки портала и госоргана",
  },
]

export default function Services() {
  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Услуги" }]} />

        <Reveal className="mb-12 mt-8 max-w-3xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Каталог · 09 позиций
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="Услуги и сопровождение" stagger={0.012} />
          </h1>
          <p className="text-ink-500 mt-5 max-w-xl leading-relaxed">
            Помогаем сориентироваться в требованиях, подготовить документы и <span className="em">выбрать дальнейший порядок действий</span>. Условия и ориентировочную стоимость уточняем до начала работы.
          </p>
        </Reveal>

        {/* Фото-полоса */}
        <BlurIn delay={0.1} className="mb-10 relative overflow-hidden rounded-2xl border border-line bg-line/40 aspect-[21/9]">
          <img
            src="/img/included.jpg"
            alt="Папки с документами"
            width={1600}
            height={1132}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover photo-warm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" aria-hidden="true" />
          <p className="absolute bottom-5 left-6 right-6 text-white/90 text-sm sm:text-base font-medium">
            Подбираем пакет документов под вашу ситуацию
          </p>
        </BlurIn>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {catalog.map((item, i) => {
            const price = item.priceFrom
            return (
              <Reveal key={item.key} delay={(i % 3) * 0.07} className="h-full">
                <Tilt max={5} className="h-full">
                <article className="group h-full flex flex-col bg-surface border border-line rounded-2xl p-6 sm:p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {price !== undefined ? (
                      <span className="font-display font-semibold text-sm text-accent whitespace-nowrap tabular-nums">
                        от {price.toLocaleString("ru-RU")} ₽
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted whitespace-nowrap">
                        Индивидуально
                      </span>
                    )}
                  </div>

                  <h2 className="font-display font-semibold text-lg text-ink mb-3 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-ink-500 leading-relaxed mb-5 flex-1">
                    {item.desc}
                  </p>

                  <div className="pt-5 border-t border-line">
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-2.5">
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" /> Документы
                    </div>
                    <ul className="space-y-1.5">
                      {item.docs.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-ink-500">
                          <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 text-[11px] text-muted">{item.terms}</div>
                  </div>
                </article>
                </Tilt>
              </Reveal>
            )
          })}
        </div>

        {/* Дисклаймер + CTA */}
        <Reveal delay={0.2} className="mt-14 grid lg:grid-cols-2 gap-4">
          <div className="border border-accent/30 bg-accent/[0.04] rounded-2xl p-7">
            <h3 className="font-display font-semibold text-xl text-ink mb-3">
              Мы не государственное учреждение
            </h3>
            <p className="text-sm text-ink-500 leading-relaxed">
              Оказываем консультационные и посреднические услуги по подготовке и
              подаче документов. Окончательное решение о регистрации принимает
              ГУВМ МВД России. Гарантий результата не даём — так же, как и не
              оказываем услуги по фиктивной регистрации (ст. 322.2 УК РФ).
            </p>
          </div>

          <div className="bg-blush text-ink rounded-2xl p-7 flex flex-col justify-between gap-6 border border-line">
            <div>
              <h3 className="font-display font-semibold text-xl mb-3">
                Не знаете, что выбрать?
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                Оставьте телефон — получите ориентировочный расчёт и
                персональный чек-лист документов под вашу ситуацию.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/order" className="btn-primary !bg-accent px-6 py-3 text-sm inline-flex items-center gap-2">
                Рассчитать <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="/contacts" className="btn-outline px-6 py-3 text-sm">
                Связаться
              </Link>
              <Link to="/dlya-semi" className="btn-outline px-6 py-3 text-sm">
                Для семьи
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-10">
          <Link
            to="/order"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink pb-1 hover:text-accent hover:border-accent transition-colors"
            data-lead="services-bottom"
          >
            Рассчитать стоимость для моей ситуации
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </div>
  )
}
