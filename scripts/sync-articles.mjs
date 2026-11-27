// Pulls all articles from the BabyLoveGrowth API and saves them as local JSON files.
// Runs at build time (and on `npm run dev`), so the API key never reaches the browser
// and the API is never called on page views.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

try {
  process.loadEnvFile('.env') // local development; on Vercel the variable is set in project settings
} catch {}

const BASE = 'https://api.staging.babylovegrowth.ai/api/integrations'
const KEY = process.env.BABYLOVEGROWTH_API_KEY
const LIMIT = 50
const OUT = path.resolve('src/content/articles')

if (!KEY) {
  console.error(
    '\nBABYLOVEGROWTH_API_KEY is not set.\n' +
      '  Locally: put BABYLOVEGROWTH_API_KEY=your_key in a file named .env\n' +
      '  On Vercel: Project Settings -> Environment Variables\n',
  )
  process.exit(1)
}

async function api(pathAndQuery) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(BASE + pathAndQuery, {
      headers: { 'X-API-Key': KEY, 'Content-Type': 'application/json' },
    })
    if (res.ok) return res.json()
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const wait = Number(res.headers.get('retry-after')) * 1000 || attempt * 2000
      await new Promise((r) => setTimeout(r, wait))
      continue
    }
    throw new Error(`API ${res.status} for ${pathAndQuery}`)
  }
}

const summaries = []
for (let offset = 0; ; offset += LIMIT) {
  const page = await api(`/v1/articles?limit=${LIMIT}&offset=${offset}`)
  summaries.push(...page)
  if (page.length < LIMIT) break
}

await mkdir(OUT, { recursive: true })
const slugs = new Set()
const index = []
for (const s of summaries) {
  if (!s.slug || slugs.has(s.slug)) continue // slug is the idempotency key
  slugs.add(s.slug)
  const full = await api(`/v1/articles/${s.id}`)
  await writeFile(path.join(OUT, `${s.slug}.json`), JSON.stringify(full))
  index.push({
    slug: s.slug,
    title: full.title,
    excerpt: full.excerpt || full.meta_description || '',
    meta_description: full.meta_description || '',
    hero_image_url: full.hero_image_url || '',
    published_at: full.published_at || full.created_at,
    languageCode: full.languageCode || 'en',
    orgWebsite: full.orgWebsite || '',
  })
}
index.sort((a, b) => new Date(b.published_at) - new Date(a.published_at))

// Remove articles that no longer exist in the API
for (const f of await readdir(OUT)) {
  if (f !== '_index.json' && !slugs.has(f.replace(/\.json$/, ''))) await rm(path.join(OUT, f))
}
await writeFile(path.join(OUT, '_index.json'), JSON.stringify(index))
console.log(`Synced ${index.length} article(s).`)
