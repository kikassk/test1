import { Link } from "react-router-dom"
import { ArrowUpRight, Cookie, FileText, Globe, Mail, RefreshCw, ShieldCheck } from "lucide-react"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"

const sections = [
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Публичный сайт",
    body: [
      "В текущей версии публичный сайт не устанавливает cookie и не использует localStorage или sessionStorage для посетителей. Серверная сессия посетителя для отправки обращения не создаётся.",
      "Не подключены аналитические и рекламные счётчики, пиксели и системы отслеживания звонков. Баннер управления cookie в этой версии не используется.",
    ],
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Формы и технические сведения",
    body: [
      "UTM-параметры читаются только из текущего адреса страницы при отправке формы; они не сохраняются в браузере между посещениями.",
      "Выбранный сценарий, количество человек и введённый телефон находятся в оперативной памяти текущей страницы.",
      "Для защиты от повторной отправки создаётся случайный идентификатор запроса, который не сохраняется в cookie или хранилище браузера.",
      "Сервер использует криптографические отпечатки сетевого адреса и обращения для ограничения запросов и повторов. Подробнее об обработке — в Политике конфиденциальности.",
    ],
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Внешние переходы",
    body: [
      "Переходы в мессенджеры и социальные сети выполняются только по вашему действию. Эти сервисы могут обрабатывать технические данные по собственным правилам.",
      "На странице нет встроенных карт, виджетов мессенджеров и автоматически загружаемых внешних трекеров.",
    ],
  },
  {
    icon: <RefreshCw className="w-5 h-5" />,
    title: "Изменения и связь",
    body: [
      "Если на сайт будут добавлены аналитика или иные технологии хранения, сведения на этой странице и необходимые настройки согласия будут пересмотрены до их включения.",
      "По вопросам технических данных обращайтесь к оператору: ООО «РегистрацияПРО», ИНН 7700000000, Москва. Телефон: +7 (495) 000-00-00.",
    ],
  },
]

export default function CookiePage() {
  return (
    <div className="min-h-screen bg-canvas pb-20">
      <section className="paper-panel relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Cookie" }]} />
          <Reveal className="mt-10 max-w-3xl">
            <span className="eyebrow">
              <Cookie className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Информация для посетителей
            </span>
            <h1 className="mt-6 font-display text-4xl font-normal leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              <SplitText text="Использование cookie и технических данных" stagger={0.06} />
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
              На этой странице — полное описание того, какие технические данные использует сайт. Мы пишем это открыто,
              чтобы у вас не было ложных ожиданий.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-wrap px-5 pt-12 sm:px-8 lg:px-12">
        <Reveal delay={0.1} className="mb-10 border-l-2 border-accent rounded-r-lg bg-accent/[0.04] p-6 sm:p-8 max-w-4xl">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-surface text-accent">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="mb-3 font-display text-xl font-semibold text-ink">Мы минимизируем технические данные</h2>
              <p className="text-sm leading-relaxed text-ink-500 sm:text-base">
                Сайт не устанавливает cookie для посетителей и не использует хранилища браузера. Мы не подключаем
                аналитические и рекламные счётчики. Мы не государственное учреждение, решение по регистрации принимает
                ГУВМ МВД России.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="max-w-4xl space-y-px overflow-hidden rounded-lg border border-line bg-line">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="bg-surface">
              <section className="p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                    {s.icon}
                  </span>
                  <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{s.title}</h2>
                  <span className="ml-auto font-display text-2xl font-semibold tabular-nums text-line-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="space-y-3">
                  {s.body.map((p, pi) => (
                    <li key={pi} className="flex items-start gap-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            { to: "/privacy", label: "Политика 152-ФЗ", desc: "Обработка персональных данных" },
            { to: "/consent", label: "Согласие", desc: "Согласие на обработку данных" },
            { to: "/contacts", label: "Контакты", desc: "Реквизиты и связь с нами" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group rounded-lg border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-center gap-2 font-display font-semibold text-ink transition-colors group-hover:text-accent">
                {l.label}
                <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </div>
              <div className="mt-1 text-xs text-muted">{l.desc}</div>
            </Link>
          ))}
        </Reveal>

        <Reveal delay={0.25} className="mt-10 max-w-4xl text-xs leading-relaxed text-muted">
          Информация на этой странице носит справочный характер и не является юридической консультацией или публичной
          офертой. Актуальные редакции документов размещены на соответствующих страницах сайта.
        </Reveal>
      </div>

      {/* CTA */}
      <section id="consultation" className="mt-16 scroll-mt-24 border-t border-white/10 bg-ink py-16 text-canvas md:py-24">
        <div className="mx-auto grid max-w-wrap gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow eyebrow-dark">Консультация</span>
            <h2 className="mt-5 font-display text-3xl font-normal tracking-tight text-canvas sm:text-4xl">
              Есть вопрос по оформлению?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-canvas/65">
              Оставьте номер — специалист уточнит вашу ситуацию и расскажет, с чего начать. Цена услуги от 100 000 ₽
              за одного человека, для семьи (2+ чел.) — скидка 20%.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-canvas/50">
              Отправляя форму, вы соглашаетесь на обработку персональных данных. Перед обращением ознакомьтесь с{" "}
              <a className="text-accent-soft underline underline-offset-2 hover:text-white" href="/privacy">
                политикой конфиденциальности
              </a>
              .
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <LeadForm source="cookie-page" serviceType="permanent" region="Москва" compact title="Оставить номер для связи" />
          </Reveal>
        </div>
      </section>

      {/* Юр. дисклаймер */}
      <div className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex max-w-wrap items-start gap-3 px-5 text-xs leading-relaxed text-muted sm:px-8 lg:px-12">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            ООО «РегистрацияПРО», ИНН 7700000000, Москва, +7 (495) 000-00-00. Мы не государственное учреждение,
            решение принимает ГУВМ МВД России. 100 000 ₽ — стоимость услуги по организации оформления, это не
            государственная пошлина. Услуги по фиктивной регистрации не оказываются (ст. 322.2 УК РФ).
          </p>
        </div>
      </div>
    </div>
  )
}
