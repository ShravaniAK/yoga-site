import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { formatDate, loadArticle, type Article } from '../lib/blog'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const [article, setArticle] = useState<Article | null | undefined>(undefined)

  useEffect(() => {
    let cancelled = false
    loadArticle(slug).then((a) => !cancelled && setArticle(a))
    return () => {
      cancelled = true
    }
  }, [slug])

  if (article === undefined) return <div className="mx-auto max-w-3xl px-6 py-16 text-stone-500">Loading…</div>
  if (article === null) return <NotFound />

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <title>{`${article.title} | Lotus Flow Yoga`}</title>
      <meta name="description" content={article.meta_description} />
      {[article.jsonLd, article.faqJsonLd].map(
        (ld, i) =>
          ld != null && (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
          ),
      )}
      <Link to="/blog" className="text-sm text-teal-700 hover:underline">← All articles</Link>
      <p className="mt-6 text-sm text-stone-500">{formatDate(article.published_at)}</p>
      <h1 className="mt-1 text-4xl font-bold tracking-tight">{article.title}</h1>
      {article.hero_image_url && <img src={article.hero_image_url} alt={article.title} className="mt-8 w-full rounded-2xl" />}
      <div
        className="mt-8 space-y-4 leading-relaxed text-stone-700 [&_a]:text-teal-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-stone-900 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_img]:rounded-xl [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6 [&_table]:w-full [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2"
        dangerouslySetInnerHTML={{ __html: article.content_html }}
      />
    </article>
  )
}
