import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Reveal } from "../anim/motion"

const sections = [
  {
    title: "1. Общие положения",
    text: [
      "Настоящее согласие даётся мной, субъектом персональных данных, в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» на обработку моих персональных данных.",
      "Согласие предоставляется оператору персональных данных — ООО «РегистрацияPRO» (далее — Оператор).",
    ],
  },
  {
    title: "2. Какие данные обрабатываются",
    text: [
      "Фамилия, имя, отчество; номер телефона; адрес электронной почты (при указании); регион, тип и количество участников заявки; содержание сообщения и иные данные, которые я указываю добровольно при заполнении форм на сайте.",
    ],
  },
  {
    title: "3. Цели обработки",
    text: [
      "Связь со мной по указанным контактным данным для консультации, расчёта стоимости и организации оформления документов; выполнение обязательств по договору оказания услуг.",
    ],
  },
  {
    title: "4. Способы обработки",
    text: [
      "Сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение), извлечение, использование, обезличивание, блокирование, удаление, уничтожение персональных данных с применением средств автоматизации и без них.",
      "Передача данных возможна подрядчикам Оператора, привлекаемым для выполнения работ по организации оформления, а также уполномоченным государственным органам — в случаях, предусмотренных законодательством РФ.",
    ],
  },
  {
    title: "5. Срок действия",
    text: [
      "Согласие действует до достижения целей обработки либо до отзыва согласия. Отозвать согласие можно направив письмо на info@registrationpro.ru.",
    ],
  },
  {
    title: "6. Подтверждение",
    text: [
      "Я подтверждаю, что ознакомлен(а) с настоящим согласием, целями и правами обработки, и даю согласие добровольно, своей волей и в своём интересе.",
    ],
  },
]

export default function Consent() {
  return (
    <div className="bg-canvas min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            На главную
          </Link>

          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Документы
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink max-w-3xl">
            Согласие на обработку персональных данных
          </h1>
          <p className="text-sm text-muted mt-5 max-w-2xl leading-relaxed">
            Дата редакции: 1 января 2026 г. Настоящий документ является
            приложением к Политике конфиденциальности.
          </p>
        </Reveal>

        <div className="mt-12 max-w-3xl space-y-8">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <section className="border-t border-line pt-6">
                <h2 className="font-display font-semibold text-xl text-ink mb-3">
                  {s.title}
                </h2>
                {s.text.map((p, j) => (
                  <p key={j} className="text-ink-500 leading-relaxed mb-3">
                    {p}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}

          <Reveal className="border-t border-line pt-6">
            <p className="text-sm text-muted leading-relaxed">
              Вопросы по обработке персональных данных:{" "}
              <a href="mailto:info@registrationpro.ru" className="text-accent underline underline-offset-2">
                info@registrationpro.ru
              </a>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
