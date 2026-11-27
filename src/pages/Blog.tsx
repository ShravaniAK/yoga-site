import { Link } from 'react-router-dom'
import { articles, formatDate } from '../lib/blog'

export default function Blog() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <title>Blog | Lotus Flow Yoga</title>
      <meta name="description" content="Yoga tips, guides and news from Lotus Flow Yoga." />
      <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
      {articles.length === 0 && <p className="mt-8 text-stone-600">No articles yet. Check back soon.</p>}
      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {articles.map((a) => (
          <Link key={a.slug} to={`/blog/${a.slug}`} className="overflow-hidden rounded-2xl border border-stone-200 bg-white hover:shadow-md">
            {a.hero_image_url && <img src={a.hero_image_url} alt="" className="aspect-video w-full object-cover" loading="lazy" />}
            <div className="p-6">
              <p className="text-sm text-stone-500">{formatDate(a.published_at)}</p>
              <h2 className="mt-1 text-xl font-semibold">{a.title}</h2>
              <p className="mt-2 line-clamp-3 text-stone-600">{a.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
