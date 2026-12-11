import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Clock, Loader2, Tag, ArrowUpRight } from "lucide-react"
import { getPost, getBlog, Post, PostListItem } from "../services/api"
import { Reveal } from "../anim/motion"
import { Breadcrumbs } from "../components/Breadcrumbs"

/** Минимальный рендерер markdown: ##, ###, - , **bold**, абзацы */
function renderContent(content: string) {
  const blocks = content.split(/\n\n+/)
  return blocks.map((block, i) => {
    const key = `b-${i}`
    if (block.startsWith("## ")) {
      return (
        <h2 key={key} className="font-display font-semibold text-2xl sm:text-3xl text-ink mt-12 mb-4">
          {block.slice(3)}
        </h2>
      )
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={key} className="font-display font-semibold text-xl text-ink mt-8 mb-3">
          {block.slice(4)}
        </h3>
      )
    }
    if (block.split("\n").every((l) => l.startsWith("- "))) {
      return (
        <ul key={key} className="space-y-2.5 my-5">
          {block.split("\n").map((line, li) => (
            <li key={li} className="flex items-start gap-3 text-ink-500 leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span>{renderInline(line.slice(2))}</span>
            </li>
          ))}
        </ul>
      )
    }
    return (
      <p key={key} className="text-ink-500 leading-relaxed my-5">
        {renderInline(block)}
      </p>
    )
  })
}

function renderInline(text: string) {
  // **bold**
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="text-ink font-semibold">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    ),
  )
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [related, setRelated] = useState<PostListItem[]>([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    setLoading(true)
    setError(false)
    setPost(null) // сброс предыдущей статьи при смене маршрута/ошибке
    getPost(slug)
      .then((res) => {
        if (!cancelled) setPost(res.data)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  useEffect(() => {
    let cancelled = false
    getBlog()
      .then((res) => {
        if (!cancelled && Array.isArray(res.data)) {
          setRelated(res.data.filter((p) => p.slug !== slug).slice(0, 3))
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [slug])

  return (
    <div className="min-h-screen bg-canvas pt-32 pb-24">
      <div className="mx-auto max-w-wrap px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Главная", to: "/" },
            { label: "Блог", to: "/blog" },
            { label: post?.title ?? "Статья" },
          ]}
        />

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-accent transition-colors mt-6 mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Все статьи
        </Link>

        {loading && (
          <div className="flex justify-center py-24 text-muted" role="status" aria-label="Загрузка">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}

        {error && !loading && (
          <Reveal className="max-w-xl border border-dashed border-line-strong rounded-2xl p-10 text-center">
            <div className="font-display font-semibold text-xl text-ink mb-2">Статья не найдена</div>
            <p className="text-sm text-ink-500 mb-6">
              Возможно, она была перемещена или удалена.
            </p>
            <Link to="/blog" className="btn-primary inline-flex px-6 py-3 text-sm">
              К списку статей
            </Link>
          </Reveal>
        )}

        {post && !loading && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 0.72, 0.2, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent bg-accent/10 border border-accent/30 px-3 py-1.5 rounded">
                <Tag className="w-3 h-3" aria-hidden="true" /> {post.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {post.reading_time} мин чтения
              </span>
              {post.published_at && (
                <span className="text-xs text-muted">
                  {new Date(post.published_at).toLocaleDateString("ru-RU")}
                </span>
              )}
            </div>

            <h1 className="font-display font-semibold text-3xl sm:text-5xl text-ink leading-[1.05] mb-8">
              {post.title}
            </h1>

            <div className="h-px w-full bg-line mb-4" aria-hidden="true" />

            <p className="text-lg text-ink-500 leading-relaxed border-l-2 border-accent pl-5 mb-8">
              {post.excerpt}
            </p>

            <div className="prose prose-zinc max-w-none">{renderContent(post.content)}</div>

            {/* Дисклаймер в конце статьи */}
            <div className="mt-14 border-l-2 border-accent bg-accent/[0.04] rounded-r-lg p-6">
              <p className="text-sm text-ink-500 leading-relaxed">
                <strong className="text-accent">Важно:</strong> статья носит
                информационный характер и не является юридической консультацией.
                Мы не государственное учреждение; решение о регистрации принимает
                ГУВМ МВД России. Услуги по фиктивной регистрации не оказываются
                (ст. 322.2 УК РФ).
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/order" className="btn-primary">
                Рассчитать стоимость
              </Link>
              <Link to="/checklist" className="btn-outline">
                Чек-лист документов
              </Link>
            </div>
          </motion.article>
        )}

        {/* Читайте также */}
        {!loading && !error && related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-line" aria-labelledby="related-heading">
            <div className="flex items-center gap-4 mb-8">
              <h2 id="related-heading" className="font-display font-semibold text-2xl text-ink">
                Читайте также
              </h2>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08} className="h-full">
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group flex flex-col h-full bg-surface border border-line rounded-2xl p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted mb-3">
                      {p.tag}
                    </span>
                    <h3 className="font-display font-semibold text-ink leading-snug mb-3 flex-1 group-hover:text-accent transition-colors">
                      {p.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted pt-4 border-t border-line">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {p.reading_time} мин
                      <ArrowUpRight className="w-3.5 h-3.5 ml-auto" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
