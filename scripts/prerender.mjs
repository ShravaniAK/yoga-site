// After `vite build`: writes a real HTML file per blog page (so crawlers that don't run
// JavaScript can read the text), plus sitemap.xml and robots.txt.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

try {
  process.loadEnvFile('.env')
} catch {}

const dist = path.resolve('dist')
const dir = path.resolve('src/content/articles')
const index = JSON.parse(await readFile(path.join(dir, '_index.json'), 'utf8'))
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const site = (process.env.SITE_URL || index.find((a) => a.orgWebsite)?.orgWebsite || '').replace(/\/$/, '')
if (!site) console.warn('Set SITE_URL (e.g. https://yourdomain.com) so sitemap and canonical URLs are absolute.')

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ldScript = (obj) =>
  obj ? `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>` : ''

async function write(urlPath, html) {
  const file = path.join(dist, urlPath, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

function page({ title, description, canonical, lang, image, ld = '', body }) {
  let html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${esc(lang)}"`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, '')
  const head =
    `<meta name="description" content="${esc(description)}" />` +
    `<link rel="canonical" href="${esc(canonical)}" />` +
    `<meta property="og:title" content="${esc(title)}" />` +
    `<meta property="og:description" content="${esc(description)}" />` +
    `<meta property="og:url" content="${esc(canonical)}" />` +
    (image ? `<meta property="og:image" content="${esc(image)}" />` : '') +
    ld
  return html.replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const fmt = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

for (const a of index) {
  const full = JSON.parse(await readFile(path.join(dir, `${a.slug}.json`), 'utf8'))
  const body =
    `<main><article><h1>${esc(full.title)}</h1><p>${fmt(a.published_at)}</p>` +
    `${full.hero_image_url ? `<img src="${esc(full.hero_image_url)}" alt="${esc(full.title)}" />` : ''}` +
    `${full.content_html}</article></main>`
  await write(
    `blog/${a.slug}`,
    page({
      title: `${full.title} | Lotus Flow Yoga`,
      description: full.meta_description,
      canonical: `${site}/blog/${a.slug}`,
      lang: full.languageCode || 'en',
      image: full.hero_image_url,
      ld: ldScript(full.jsonLd) + ldScript(full.faqJsonLd),
      body,
    }),
  )
}

const list =
  '<main><h1>Blog</h1><ul>' +
  index.map((a) => `<li><a href="/blog/${esc(a.slug)}">${esc(a.title)}</a><p>${esc(a.excerpt)}</p></li>`).join('') +
  '</ul></main>'
await write(
  'blog',
  page({
    title: 'Blog | Lotus Flow Yoga',
    description: 'Yoga tips, guides and news from Lotus Flow Yoga.',
    canonical: `${site}/blog`,
    lang: 'en',
    body: list,
  }),
)

const urls = ['', '/classes', '/about', '/contact', '/blog'].map((p) => ({ loc: site + (p || '/') }))
for (const a of index) urls.push({ loc: `${site}/blog/${a.slug}`, lastmod: new Date(a.published_at).toISOString() })
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n') +
    `\n</urlset>\n`,
)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
console.log(`Prerendered ${index.length} article page(s), sitemap.xml and robots.txt.`)
