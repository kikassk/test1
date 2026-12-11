import { useState } from "react"
import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, ArrowUpRight, Plus } from "lucide-react"
import { Reveal, Stagger, StaggerItem } from "../anim/motion"

const services = [
  { label: "Временная регистрация", to: "/services" },
  { label: "Постоянная регистрация", to: "/services" },
  { label: "Прописка ребёнка", to: "/propiska-rebenka" },
  { label: "Без своего жилья", to: "/bez-sobstvennogo-zhilya" },
  { label: "От собственника", to: "/ot-sobstvennika" },
  { label: "Новая Москва", to: "/novaya-moskva" },
  { label: "Для семьи", to: "/dlya-semi" },
]

const legal = [
  { label: "Публичная оферта", to: "/offer" },
  { label: "Политика конфиденциальности", to: "/privacy" },
  { label: "Согласие на обработку ПДн", to: "/consent" },
  { label: "Правовая информация", to: "/legal" },
  { label: "Cookie-файлы", to: "/cookie" },
  { label: "Реквизиты", to: "/contacts" },
]

const company = [
  { label: "Оформление для семьи", to: "/dlya-semi" },
  { label: "О компании", to: "/o-kompanii" },
  { label: "Стоимость", to: "/ceny" },
  { label: "Как оформляем", to: "/oformlenie" },
  { label: "Документы", to: "/dokumenty" },
  { label: "Договор", to: "/dogovor" },
  { label: "Статьи", to: "/blog" },
  { label: "Чек-лист документов", to: "/checklist" },
  { label: "Трекер заявки", to: "/track" },
]

function FooterColumn({
  title,
  id,
  open,
  onToggle,
  children,
}: {
  title: string
  id: string
  open: string | null
  onToggle: (id: string) => void
  children: React.ReactNode
}) {
  const isOpen = open === id
  return (
    <div>
      <button
        onClick={() => onToggle(id)}
        className="md:pointer-events-none flex items-center justify-between w-full md:w-auto text-xs font-semibold uppercase tracking-[0.16em] text-ink mb-4 md:mb-5"
        aria-expanded={isOpen}
      >
        {title}
        <Plus
          className={`w-4 h-4 md:hidden transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div className={`${isOpen ? "block" : "hidden"} md:block`}>{children}</div>
    </div>
  )
}

export function Footer() {
  const [openCol, setOpenCol] = useState<string | null>(null)
  const toggle = (id: string) => setOpenCol((cur) => (cur === id ? null : id))

  const linkCls =
    "text-sm text-ink-500 hover:text-ink hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-1 py-1"

  return (
    <footer className="relative bg-surface text-ink border-t border-line overflow-hidden">
      <div className="relative mx-auto max-w-wrap px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-10">
        <Stagger className="grid md:grid-cols-12 gap-8 md:gap-10 mb-14" gap={0.07}>
          <StaggerItem className="md:col-span-3">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-ink flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">Р</span>
              </div>
              <span className="font-display font-semibold text-lg text-ink">
                Регистрация<span className="text-accent">PRO</span>
              </span>
            </div>
            <p className="text-sm text-ink-500 leading-relaxed max-w-sm">
              Содействие в подготовке и подаче документов для оформления
              временной и постоянной регистрации. Работаем в рамках
              законодательства Российской Федерации.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href="tel:+74950000000"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> +7 (495) 000-00-00
              </a>
              <a
                href="mailto:info@registrationpro.ru"
                className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" /> info@registrationpro.ru
              </a>
            </div>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <FooterColumn title="Услуги" id="services" open={openCol} onToggle={toggle}>
              <ul className="space-y-1">
                {services.map((s) => (
                  <li key={s.to + s.label}>
                    <Link to={s.to} className={linkCls}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <FooterColumn title="Компания" id="company" open={openCol} onToggle={toggle}>
              <ul className="space-y-1">
                {company.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <FooterColumn title="Документы" id="legal" open={openCol} onToggle={toggle}>
              <ul className="space-y-1">
                {legal.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </StaggerItem>
        </Stagger>

        <Reveal className="border border-line bg-canvas rounded-2xl p-5 md:p-6 mb-10">
          <p className="text-sm text-ink-500 leading-relaxed">
            <strong className="text-ink">Важно:</strong> мы не являемся
            государственным учреждением и не наделены полномочиями по принятию
            решений о регистрации. Окончательное решение принимает уполномоченный
            государственный орган — ГУВМ МВД России. Мы не гарантируем 100%
            результат, так как он зависит от решения госоргана. Услуги по
            фиктивной регистрации не оказываются (ст. 322.2 УК РФ) — мы
            сопровождаем только законное оформление документов.
          </p>
        </Reveal>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-line text-xs text-muted">
          <p>
            © {new Date().getFullYear()} ООО «РегистрацияPRO». Все права защищены.
            <span className="block mt-1 md:mt-0 md:inline md:ml-4">
              Пн–Пт 9:00–19:00 · Сб 10:00–16:00
            </span>
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="hover:text-ink transition-colors">
              Политика конфиденциальности
            </Link>
            <Link to="/offer" className="hover:text-ink transition-colors">
              Оферта
            </Link>
            <Link
              to="/contacts"
              className="hover:text-ink transition-colors inline-flex items-center gap-1"
            >
              Реквизиты <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2 text-xs text-muted">
          <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
          <span>г. Москва, ул. Примерная, д. 1, офис 101</span>
        </div>
      </div>
    </footer>
  )
}
