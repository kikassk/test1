import { Reveal } from "../../anim/motion"
import { SectionHead } from "./SectionHead"

type Shot = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  className: string
  figureClass: string
}

/**
 * Премиум-галерея на главной: сетка тёплых фото объектов и видов из квартир.
 * Тёмная подложка подчёркивает «люксовый» характер секции.
 */
const shots: Shot[] = [
  {
    src: "/img/premium-city-view.jpg",
    alt: "Интерьер квартиры с панорамным видом на город в сумерках",
    caption: "Панорама города из квартиры",
    width: 1600,
    height: 2133,
    className: "sm:col-span-2 lg:col-span-4 lg:row-span-2",
    figureClass: "h-full min-h-[320px] sm:min-h-[440px]",
  },
  {
    src: "/img/luxury-penthouse.jpg",
    alt: "Панорамная гостиная пентхауса с кожаными диванами",
    caption: "Гостиная пентхауса",
    width: 1600,
    height: 1200,
    className: "lg:col-span-8",
    figureClass: "h-[240px] sm:h-[300px]",
  },
  {
    src: "/img/premium-rooftop.jpg",
    alt: "Премиум-терраса на крыше с бассейном и зоной отдыха",
    caption: "Терраса с бассейном",
    width: 1600,
    height: 1067,
    className: "lg:col-span-4",
    figureClass: "h-[220px] sm:h-[260px]",
  },
  {
    src: "/img/luxury-living-2.jpg",
    alt: "Элегантная светлая гостиная с дизайнерской мебелью",
    caption: "Светлая гостиная",
    width: 1600,
    height: 1114,
    className: "lg:col-span-4",
    figureClass: "h-[220px] sm:h-[260px]",
  },
  {
    src: "/img/premium-skyline.jpg",
    alt: "Вечерний вид на город с подсвеченными небоскрёбами",
    caption: "Вечерний вид из окна",
    width: 1600,
    height: 1067,
    className: "lg:col-span-7",
    figureClass: "h-[240px] sm:h-[300px]",
  },
  {
    src: "/img/luxury-dining.jpg",
    alt: "Премиум-столовая с панорамными окнами и видом на город",
    caption: "Столовая с видом на город",
    width: 1600,
    height: 1068,
    className: "lg:col-span-5",
    figureClass: "h-[240px] sm:h-[300px]",
  },
]

export function PremiumGallery() {
  return (
    <section className="relative border-t border-line bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-wrap px-3 sm:px-5 lg:px-6">
        <SectionHead
          num="04"
          label="Премиум-объекты"
          tone="dark"
          title={
            <>
              Интерьеры и виды, <span className="em-on-dark">с которыми мы работаем</span>
            </>
          }
          sub="Тёплые панорамные квартиры, гостиные с дизайнерской мебелью и вечерний город — атмосфера, в которой хочется жить."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {shots.map((shot, i) => (
            <Reveal key={shot.src} delay={Math.min(i * 0.06, 0.3)} className={shot.className}>
              <figure className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 ${shot.figureClass}`}>
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover photo-warm transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">
                    Премиум
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-white">{shot.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-white/50">
            Фото носят иллюстративный характер и показывают уровень жилья, с которым мы работаем.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
