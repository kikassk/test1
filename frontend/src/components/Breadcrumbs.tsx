import { Link } from "react-router-dom"
import { ChevronRight, Home } from "lucide-react"

export type Crumb = { label: string; to?: string }

/**
 * Хлебные крошки: schema.org BreadcrumbList + визуальная цепочка.
 * Последний элемент — текущая страница (aria-current="page").
 */
export function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  if (items.length === 0) return null

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.to ? { item: `https://registrationpro.ru${c.to}` } : {}),
    })),
  }

  return (
    <nav aria-label="Хлебные крошки" className={className}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3 h-3 text-line-strong" aria-hidden="true" />}
              {c.to && !last ? (
                <Link
                  to={c.to}
                  className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                >
                  {i === 0 && <Home className="w-3 h-3" aria-hidden="true" />}
                  {c.label}
                </Link>
              ) : (
                <span className="text-ink-500" aria-current={last ? "page" : undefined}>
                  {c.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
