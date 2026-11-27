# Lotus Flow Yoga (sample site)

A small sample React + Vite site used to test adding a blog through an SEO tool's REST API integration.
It has Home, Classes, About and Contact pages, and no blog yet.

Stack: Vite, React, TypeScript, Tailwind CSS, React Router.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Deploy

Push this repo to GitHub, then import it at https://vercel.com/new. Vercel detects Vite automatically.
`vercel.json` sends every URL to `index.html` so pages like `/about` still load when opened directly.
