# visual

An interactive visual guide to how **React**, **Next.js**, **Tailwind CSS**,
and **TypeScript** stack up — built GEO-ready (Generative Engine Optimization)
from day 1.

A learning sandbox, not a deploy target. You open it, click around, and
_see_ the concepts instead of just reading about them.

## What's inside

- `/` — animated 4-layer stack diagram. Hover a layer to see its role.
- `/stack/react` — tiny counter demonstrating state and re-render.
- `/stack/typescript` — inferred types + a "break me" example.
- `/stack/tailwind` — live utility-class toggler on a preview card.
- `/stack/nextjs` — **"What the LLM bot sees"** inspector, toggling between
  SSR and CSR rendering.
- `/geo` — a self-inspecting checklist of GEO practices, each item showing
  this site's own implementation, plus an `FAQPage` JSON-LD block.

## GEO features baked in

- Server-rendered HTML (React Server Components by default)
- Per-page metadata via `generateMetadata` (title, description, OG, Twitter,
  canonical) — helper in `lib/metadata.ts`
- JSON-LD structured data on every page (`WebSite`, `Article`, `FAQPage`,
  `BreadcrumbList`) via `components/JsonLd.tsx`
- `/llms.txt` — plain-text summary for LLM crawlers
- `/robots.txt` — generated, AI crawlers explicitly allowed
- `/sitemap.xml` — generated from the route table
- Semantic HTML, clean heading hierarchy, visible publication dates

## Running it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Then try these in another terminal to see what crawlers receive:

```bash
curl -s http://localhost:3000 | grep -E "application/ld\+json|<h1|<meta"
curl http://localhost:3000/llms.txt
curl http://localhost:3000/robots.txt
curl http://localhost:3000/sitemap.xml
```

Build check:

```bash
npm run build
npm run typecheck
```

## Project layout

```
app/
  layout.tsx              root layout, default metadata, WebSite JSON-LD
  page.tsx                home + stack diagram
  globals.css             Tailwind v4 (@import + @theme)
  stack/{react,nextjs,tailwind,typescript}/page.tsx
  geo/page.tsx            self-inspecting checklist + FAQ JSON-LD
  llms.txt/route.ts       plain-text LLM summary
  robots.ts               robots via Metadata API
  sitemap.ts              sitemap via Metadata API

components/
  Nav.tsx                 top nav
  StackDiagram.tsx        hover-to-focus 4-layer diagram
  BotViewInspector.tsx    human vs LLM-bot view, SSR vs CSR toggle
  TailwindPlayground.tsx  class toggler
  GeoChecklist.tsx        checklist with reveal buttons
  Counter.tsx             tiny React counter
  JsonLd.tsx              reusable ld+json script tag
  RevealSource.tsx        <details> disclosure for code snippets

lib/
  site.ts                 single source of truth for name/url/routes/author
  metadata.ts             buildMetadata() helper
```

## Stack

Next.js 15 · React 19 · TypeScript 5 (strict) · Tailwind CSS v4
