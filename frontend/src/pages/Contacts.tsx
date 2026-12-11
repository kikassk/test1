import { Phone, Mail, MapPin, Clock, Building2, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"
import { LeadForm } from "../components/LeadForm"

const cards = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Адрес офиса",
    body: <>г. Москва, ул. Примерная, д. 1, офис 101</>,
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Телефон",
    body: (
      <a href="tel:+74950000000" className="hover:text-accent transition-colors">
        +7 (495) 000-00-00
      </a>
    ),
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email",
    body: (
      <a href="mailto:info@registrationpro.ru" className="hover:text-accent transition-colors">
        info@registrationpro.ru
      </a>
    ),
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "График работы",
    body: (
      <>
        Пн–Пт: 9:00 — 19:00
        <br />
        Сб: 10:00 — 16:00 · Вс: выходной
      </>
    ),
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: "Реквизиты",
    body: <>ООО «РегистрацияPRO» · ИНН 7700000000 · ОГРН 1000000000000</>,
  },
]

export default function Contacts() {
  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Контакты" }]} />

        <Reveal className="mb-12 mt-8 max-w-3xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Контакты
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="Как с нами связаться" stagger={0.012} />
          </h1>
          <p className="text-ink-500 mt-5 leading-relaxed">
            Выберите удобный способ связи или отправьте заявку. Мы уточним вашу задачу и подскажем, с чего начать.
          </p>
        </Reveal>

        {/* Фото-полоса */}
        <Reveal delay={0.15} className="mb-10 relative overflow-hidden rounded-2xl border border-line bg-line/40 aspect-[21/9]">
          <img
            src="/img/services.jpg"
            alt="Москва: Москва-река и город"
            width={1600}
            height={686}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover photo-warm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden="true" />
          <p className="absolute bottom-5 left-6 right-6 text-white/90 text-sm sm:text-base font-medium">
            Москва и регионы РФ · работаем дистанционно и очно
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Контактные карточки */}
          <div className="lg:col-span-5 space-y-3">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <div className="group flex items-start gap-4 bg-surface border border-line rounded-2xl p-5 transition-all duration-300 hover:border-line-strong hover:shadow-lift">
                  <div className="w-10 h-10 bg-canvas border border-line rounded-xl flex items-center justify-center shrink-0 text-accent transition-colors duration-300 group-hover:bg-ink group-hover:text-white group-hover:border-ink">
                    {c.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink mb-1 text-sm sm:text-base">
                      {c.title}
                    </h3>
                    <div className="text-ink-500 text-sm leading-relaxed">{c.body}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Форма */}
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <LeadForm source="contacts" title="Напишите нам" />
            </Reveal>
          </div>
        </div>

        {/* Реквизиты для оплаты */}
        <Reveal delay={0.2} className="mt-16 pt-12 border-t border-line max-w-4xl">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ink mb-6 flex items-center gap-3">
            <Building2 className="w-6 h-6 text-accent" aria-hidden="true" />
            Реквизиты для оплаты
          </h2>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-3 text-sm text-ink-500 bg-surface border border-line rounded-2xl p-6">
            <p><strong className="text-ink">Наименование:</strong> ООО «РегистрацияPRO»</p>
            <p><strong className="text-ink">ИНН:</strong> 7700000000</p>
            <p><strong className="text-ink">КПП:</strong> 770001001</p>
            <p><strong className="text-ink">ОГРН:</strong> 1000000000000</p>
            <p><strong className="text-ink">Р/с:</strong> 40702810400000000012</p>
            <p><strong className="text-ink">БИК:</strong> 044525225</p>
            <p><strong className="text-ink">К/с:</strong> 30101810400000000225</p>
            <p><strong className="text-ink">Банк:</strong> ПАО «Банк», г. Москва</p>
            <p className="sm:col-span-2">
              <strong className="text-ink">Юр. адрес:</strong> 123456, г. Москва,
              ул. Примерная, д. 1, стр. 1
            </p>
            <p className="sm:col-span-2 text-muted text-xs">
              Реквизиты приведены для примера на тестовом сайте и подлежат
              замене на фактические данные организации.
            </p>
          </div>

          <div className="mt-6 border-l-2 border-accent bg-accent/[0.04] rounded-r-lg p-6">
            <p className="text-sm text-ink-500 leading-relaxed">
              <strong className="text-accent">Важно:</strong> мы не являемся
              государственным учреждением. Оказываем консультационные и
              посреднические услуги в области оформления регистрации.
              Окончательное решение принимает ГУВМ МВД России. Мы не даём
              гарантий 100% результата и не оказываем услуги по фиктивной
              регистрации (ст. 322.2 УК РФ).
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/order" className="btn-primary">
              <span>Рассчитать стоимость</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a href="tel:+74950000000" className="btn-outline">
              <Phone className="w-4 h-4" aria-hidden="true" />
              +7 (495) 000-00-00
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
