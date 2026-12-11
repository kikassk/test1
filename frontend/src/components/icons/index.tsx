import { ReactNode } from "react"

/**
 * Кастомный набор иконок под стилистику сайта (Ink + Emerald).
 * Единый язык: штрих 1.5px, скруглённые концы, currentColor,
 * лёгкая «акцентная точка» изумрудного цвета там, где это уместно.
 */

type IconProps = {
  className?: string
  size?: number
}

function Svg({
  children,
  className = "",
  size = 24,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

/* ─── Услуги / типы регистрации ─── */

/** Временная регистрация — дом с «окном-акцентом» */
export function IconHome(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" />
      <path d="M9.5 20.5v-6h5v6" />
      <circle cx="17.5" cy="6.5" r="1.6" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/** Постоянная регистрация — паспорт с печатью */
export function IconPassport(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4.5" y="3" width="15" height="18" rx="2.5" />
      <circle cx="12" cy="10" r="3" />
      <path d="M8.5 16.5h7" />
      <path d="M12 13v.01" />
      <path d="M16.8 5.2h.01" />
    </Svg>
  )
}

/** Миграционный учёт — глобус */
export function IconGlobe(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5S14.4 18.2 12 20.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z" />
      <circle cx="17.8" cy="6.2" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/** Регистрация ребёнка — улыбающееся лицо */
export function IconBaby(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9 10.5h.01" />
      <path d="M15 10.5h.01" />
      <path d="M9 14.5c1.8 1.6 4.2 1.6 6 0" />
      <path d="M12 3.5c.9 1 1.4 2.1 1.6 3.2" />
    </Svg>
  )
}

/* ─── Форма / навигация ─── */

/** Регион — гео-пин */
export function IconPin(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21c4-4.4 6-7.7 6-10.6A6 6 0 0 0 6 10.4C6 13.3 8 16.6 12 21z" />
      <circle cx="12" cy="10.4" r="2.3" />
    </Svg>
  )
}

/** Срок — часы */
export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </Svg>
  )
}

/** Календарь (сроки) */
export function IconCalendar(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/** Пользователь */
export function IconUser(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
    </Svg>
  )
}

/** Телефон */
export function IconPhone(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7.4 3.5h9.2a1.9 1.9 0 0 1 1.9 1.9v13.2a1.9 1.9 0 0 1-1.9 1.9H7.4a1.9 1.9 0 0 1-1.9-1.9V5.4a1.9 1.9 0 0 1 1.9-1.9z" />
      <path d="M10.6 17.4h2.8" />
    </Svg>
  )
}

/** Почта */
export function IconMail(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7.5 7.5 5.2 7.5-5.2" />
    </Svg>
  )
}

/** Искра — акцентный «блик» */
export function IconSparkle(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3.5c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8z" />
      <path d="M19 3.5v3" />
      <path d="M17.5 5h3" />
    </Svg>
  )
}

/** Галочка */
export function IconCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Svg>
  )
}

/** Стрелка влево */
export function IconArrowLeft(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </Svg>
  )
}

/** Стрелка вправо */
export function IconArrowRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Svg>
  )
}

/** Успех — салют из искр */
export function IconCelebrate(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 19.5 9 8.5l6.5 6.5z" />
      <path d="M14 4.5v2.6" />
      <path d="M18.4 6.1l-1.8 1.8" />
      <path d="M20 11h-2.6" />
      <path d="M17.6 16.1l-1.8-1.8" />
      <circle cx="12.6" cy="5.6" r="1.1" fill="currentColor" stroke="none" />
    </Svg>
  )
}

/** Статистика / цифра-акцент */
export function IconChart(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 19.5h16" />
      <path d="M7 16V11" />
      <path d="M12 16V6.5" />
      <path d="M17 16v-7" />
    </Svg>
  )
}
