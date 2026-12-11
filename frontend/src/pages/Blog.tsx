import { useEffect, useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Clock, Loader2 } from "lucide-react"
import { getBlog, PostListItem } from "../services/api"
import { Reveal, SplitText } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"

const covers = ["/img/blog1.jpg", "/img/blog2.jpg", "/img/blog3.jpg"]

export default function Blog() {
  const [posts, setPosts] = useState<PostListItem[] | null>(null)
  const [tag, setTag] = useState("Все")

  useEffect(() => {
    let cancelled = false
    getBlog()
      .then((res) => {
        if (!cancelled && Array.isArray(res.data)) {
          setPosts(res.data)
        }
      })
      .catch(() => {
        // Не подменяем ответ фейковыми статьями: показываем пустое состояние
        if (!cancelled) setPosts([])
      })
      .finally(() => {
        if (!cancelled) setPosts((prev) => prev ?? [])
      })
    return () => {
      cancelled = true
    }
  }, [])

  const tags = useMemo(() => {
    if (!posts) return ["Все"]
    return ["Все", ...Array.from(new Set(posts.map((p) => p.tag)))]
  }, [posts])

  const visible = useMemo(() => {
    if (!posts) return []
    return tag === "Все" ? posts : posts.filter((p) => p.tag === tag)
  }, [posts, tag])

  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Блог" }]} />

        <Reveal className="mb-10 mt-8 max-w-3xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent block mb-4">
            Блог · инструкции и разборы
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="Разбираем вопросы оформления" stagger={0.012} />
          </h1>
          <p className="text-ink-500 mt-5 max-w-xl leading-relaxed">
            Инструкции, чек-листы и разборы частых ситуаций. Материалы носят
            информационный характер и не являются юридической консультацией.
          </p>
        </Reveal>

        {/* Фильтр категорий */}
        {posts && (
          <Reveal delay={0.1} className="mb-8">
            <div
              role="tablist"
              aria-label="Категории статей"
              className="flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md w-fit"
            >
              {tags.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tag === t}
                  onClick={() => setTag(t)}
                  className={`px-4 py-2 rounded-[4px] text-sm font-medium transition-all duration-300 ${
                    tag === t
                      ? "bg-ink text-white"
                      : "text-ink-500 hover:text-ink hover:bg-canvas"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {!posts && (
          <div className="flex justify-center py-20 text-muted" role="status" aria-label="Загрузка">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}

        {posts && visible.length === 0 && (
          <div className="border border-dashed border-line-strong rounded-lg p-10 text-center text-ink-500">
            В категории «{tag}» пока нет статей.
          </div>
        )}

        {posts && visible.length > 0 && (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {visible.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  to={`/blog/${post.slug}`}
                  className={`group flex flex-col h-full bg-surface border border-line rounded-lg overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-lift ${
                    i === 0 ? "xl:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-line/40 ${
                      i === 0 ? "h-52" : "h-40"
                    }`}
                  >
                    <img
                      src={covers[i % covers.length]}
                      alt=""
                      width={800}
                      height={480}
                      loading="lazy"
                      className="w-full h-full object-cover photo-warm transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" aria-hidden="true" />
                    <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-[0.16em] bg-surface/95 text-ink px-2.5 py-1 rounded">
                      {post.tag}
                    </span>
                    <span
                      className="absolute bottom-2 right-4 font-display font-semibold text-5xl text-white/30 select-none"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2
                      className={`font-display font-semibold text-ink mb-3 leading-snug group-hover:text-accent transition-colors ${
                        i === 0 ? "text-2xl" : "text-lg"
                      }`}
                    >
                      {post.title}
                    </h2>
                    <p className="text-sm text-ink-500 leading-relaxed mb-5 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-line">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {post.reading_time} мин чтения
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.3} className="mt-14 border-l-2 border-accent pl-5 max-w-2xl text-sm text-ink-500 leading-relaxed">
          Статьи подготовлены для общего ознакомления и не заменяют индивидуальную
          консультацию. Сроки и порядок оформления определяются регламентами
          государственных органов.
        </Reveal>
      </div>
    </div>
  )
}
