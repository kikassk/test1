import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Clock } from "lucide-react"
import { Reveal, SplitText, Tilt } from "../../anim/motion"
import { getBlog, PostListItem } from "../../services/api"

const fallback: PostListItem[] = [
  {
    id: 1,
    slug: "kak-oformit-vremennuyu-registratsiyu",
    title: "Как оформить временную регистрацию: пошаговая инструкция",
    excerpt: "Разбираем порядок действий, документы и сроки при оформлении временной регистрации по месту пребывания.",
    tag: "Регистрация",
    reading_time: 6,
    published_at: "",
  },
  {
    id: 2,
    slug: "dokumenty-dlya-registratsii",
    title: "Документы для регистрации: полный чек-лист",
    excerpt: "Какие документы нужны для временной и постоянной регистрации и как не потерять время.",
    tag: "Документы",
    reading_time: 5,
    published_at: "",
  },
  {
    id: 3,
    slug: "oshibki-pri-registracii",
    title: "5 частых ошибок при оформлении регистрации",
    excerpt: "Что чаще всего приводит к возврату заявления и как этого избежать с первого раза.",
    tag: "Практика",
    reading_time: 5,
    published_at: "",
  },
]

const covers = ["/img/blog1.jpg", "/img/blog2.jpg", "/img/blog3.jpg"]

export function BlogPreview() {
  const [posts, setPosts] = useState<PostListItem[] | null>(null)

  useEffect(() => {
    let cancelled = false
    getBlog()
      .then((res) => {
        if (!cancelled && Array.isArray(res.data)) {
          setPosts(res.data.slice(0, 3))
        }
      })
      .catch(() => {
        if (!cancelled) setPosts(fallback)
      })
      .finally(() => {
        if (!cancelled) setPosts((prev) => prev ?? fallback)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const items = posts ?? []

  return (
    <section id="blog" className="relative bg-milk py-20 md:py-28 scroll-mt-24 border-t border-line sec-round-t">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-4 mb-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            08 / Блог
          </span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          <Link
            to="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            Все статьи
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </Reveal>

        <Reveal className="mb-12 max-w-3xl">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] text-ink">
            <SplitText text="РАЗБИРАЕМСЯ ВМЕСТЕ" stagger={0.018} />
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4">
          {items.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1} className="h-full">
              <Tilt max={5} className="h-full">
              <Link
                to={`/blog/${post.slug}`}
                className="group relative flex flex-col h-full glass rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lift"
              >
                <div className="relative h-44 overflow-hidden bg-line/40">
                  <img
                    src={covers[i % covers.length]}
                    alt=""
                    width={800}
                    height={480}
                    loading="lazy"
                    className="w-full h-full object-cover photo-warm transition-transform duration-700 group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent transition-opacity duration-500 group-hover:from-ink/45" aria-hidden="true" />
                  <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-[0.16em] bg-surface/95 text-ink px-2.5 py-1 rounded transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    {post.tag}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-semibold text-lg text-ink mb-3 leading-snug transition-colors duration-300 group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed mb-5 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-line">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {post.reading_time} мин чтения
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white" aria-hidden="true">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
