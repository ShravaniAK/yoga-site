export type ArticleSummary = {
  slug: string
  title: string
  excerpt: string
  meta_description: string
  hero_image_url: string
  published_at: string
  languageCode: string
}

export type Article = ArticleSummary & {
  content_html: string
  jsonLd: unknown
  faqJsonLd: unknown
}

import summaries from '../content/articles/_index.json'

export const articles = summaries as ArticleSummary[]

const loaders = import.meta.glob<{ default: Article }>([
  '../content/articles/*.json',
  '!../content/articles/_index.json',
])

export async function loadArticle(slug: string): Promise<Article | null> {
  const load = loaders[`../content/articles/${slug}.json`]
  return load ? (await load()).default : null
}

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
