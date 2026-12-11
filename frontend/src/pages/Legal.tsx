import { Link } from "react-router-dom"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { ShieldCheck, Scale, AlertTriangle, Info, ArrowUpRight } from "lucide-react"

const sections = [
  {
    icon: <Info className="w-5 h-5" />,
    title: "Кто мы",
    body: [
      "Мы — коммерческая организация, оказывающая консультационные и посреднические услуги по подготовке и подаче документов. Мы не являемся государственным учреждением, не наделены полномочиями по принятию решений о регистрации и не представляем органы государственной власти.",
      "Полное наименование и реквизиты организации указаны в разделе «Контакты» и в публичной оферте.",
    ],
  },
  {
    icon: <Scale className="w-5 h-5" />,
    title: "Что мы делаем",
    body: [
      "Консультируем по вопросам оформления временной регистрации по месту пребывания и постоянной регистрации по месту жительства.",
      "Помогаем собрать комплект документов, проверяем их комплектность и корректность до подачи.",
      "Сопровождаем подачу заявления в уполномоченный государственный орган: ГУВМ МВД России, МФЦ или через портал Госуслуг.",
      "Оказываем помощь при постановке иностранных граждан на миграционный учёт по прибытии, а также при подготовке документов, связанных с РВП и ВНЖ.",
      "Помогаем с подготовкой справок и сопутствующих документов (формы 7/9, согласия собственников, выписки).",
    ],
  },
  {
    icon: <AlertTriangle className="w-5 h-5" />,
    title: "Чего мы НЕ делаем",
    body: [
      "Не оказываем услуги по фиктивной регистрации — регистрации без намерения фактического проживания. Такая деятельность признаётся преступлением по статье 322.2 УК РФ и влечёт уголовную ответственность.",
      "Не выдаём, не подделываем и не способствуем подделке официальных документов и отметок.",
      "Не гарантируем 100% результат, сроки и «одобрение»: решение о регистрации принимает исключительно уполномоченный государственный орган на основании законодательства Российской Федерации.",
      "Не обещаем оформление «за 1 день» и не используем формулировки, противоречащие регламентам государственных органов.",
      "Не представляем государственные органы и не создаём впечатления о принадлежности к ним.",
    ],
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Как устроена работа",
    body: [
      "1. Вы оставляете заявку на сайте или заполняете форму расчёта — это не является публичной офертой.",
      "2. Специалист связывается с вами в рабочее время, уточняет ситуацию и сообщает перечень документов и ориентировочную стоимость.",
      "3. Условия, стоимость и объём работ фиксируются в договоре оказания услуг.",
      "4. Мы проверяем документы и помогаем с подачей заявления в государственный орган.",
      "5. Сопровождаем вас до принятия решения государственным органом.",
    ],
  },
  {
    icon: <Info className="w-5 h-5" />,
    title: "О сроках и ценах",
    body: [
      "Сроки оформления определяются регламентами государственных органов и зависят от региона, типа регистрации, способа подачи и полноты документов. Назвать точную дату заранее невозможно, и мы не даём таких обещаний.",
      "Цены на сайте указаны как ориентировочные («от») и не являются публичной офертой. Итоговая стоимость зависит от ситуации и подтверждается после консультации; изменения возможны только по соглашению сторон и фиксируются в договоре.",
      "Оплата по договору производится в порядке и в размерах, предусмотренных договором и публичной офертой.",
    ],
  },
]

export default function Legal() {
  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Правовая информация" }]} />

        <Reveal className="mb-12 mt-8 max-w-3xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Правовая информация
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="ЧЕСТНО О ГЛАВНОМ" stagger={0.02} />
          </h1>
          <p className="text-ink-500 mt-5 leading-relaxed">
            На этой странице — полное описание того, кто мы, что мы можем и чего
            не делаем. Мы пишем это открыто, чтобы у вас не было ложных
            ожиданий.
          </p>
        </Reveal>

        {/* Главный дисклаймер */}
        <Reveal delay={0.1} className="mb-12 border-l-2 border-accent bg-accent/[0.04] rounded-r-lg p-6 sm:p-8 max-w-4xl">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-surface border border-accent/30 text-accent flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-xl text-ink mb-3">
                Мы не государственное учреждение
              </h2>
              <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
                Решение о регистрации принимает уполномоченный государственный
                орган — ГУВМ МВД России. Мы оказываем содействие в подготовке и
                подаче документов законным путём и не даём гарантий результата,
                так как он зависит от решения госоргана. Услуги по фиктивной
                регистрации не оказываются (ст. 322.2 УК РФ).
              </p>
            </div>
          </div>
        </Reveal>

        {/* Секции */}
        <div className="space-y-px bg-line border border-line rounded-2xl overflow-hidden max-w-4xl">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="bg-surface">
              <section className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 rounded-xl bg-canvas border border-line text-accent flex items-center justify-center shrink-0">
                    {s.icon}
                  </span>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl text-ink">
                    {s.title}
                  </h2>
                  <span className="ml-auto font-display font-semibold text-2xl text-line-strong tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="space-y-3">
                  {s.body.map((p, pi) => (
                    <li key={pi} className="flex items-start gap-3 text-sm sm:text-base text-ink-500 leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        {/* Ссылки на документы */}
        <Reveal delay={0.2} className="mt-12 grid sm:grid-cols-3 gap-4 max-w-4xl">
          {[
            { to: "/offer", label: "Публичная оферта", desc: "Условия оказания услуг" },
            { to: "/privacy", label: "Политика 152-ФЗ", desc: "Обработка персональных данных" },
            { to: "/contacts", label: "Реквизиты", desc: "Наименование и контакты" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="font-display font-semibold text-ink group-hover:text-accent transition-colors flex items-center gap-2">
                {l.label}
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </div>
              <div className="text-xs text-muted mt-1">{l.desc}</div>
            </Link>
          ))}
        </Reveal>

        <Reveal delay={0.25} className="mt-12 max-w-4xl text-xs text-muted leading-relaxed">
          Информация на сайте носит справочный характер и не является
          юридической консультацией или публичной офертой. Актуальные редакции
          документов размещены на соответствующих страницах сайта.
        </Reveal>
      </div>
    </div>
  )
}
