# visual

A growing collection of interactive, visual explainers for hard-to-picture
concepts, by [UncleOnline](https://github.com/UncleOnline).

**Live:** https://uncleonline.github.io/visual

Each project lives in its own folder under `app/` and renders at its own URL
segment. The root `/` is a portal that lists them.

## Projects

| Slug | Title | Status |
|------|-------|--------|
| [`/geo-stack`](https://uncleonline.github.io/visual/geo-stack) | The GEO-ready web stack (React · Next.js · Tailwind · TypeScript) | live |

Adding a new explainer = create `app/<slug>/` with its own `page.tsx` (and
optional `layout.tsx`), then register it in `lib/site.ts` under `projects`.
The portal, sitemap, and `llms.txt` update accordingly.

## Running locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production build (what GitHub Actions runs):

```bash
npm run build
# writes a fully static site to ./out
```

## Deployment

- **Host:** GitHub Pages, Project site (`uncleonline.github.io/visual/`).
- **Workflow:** `.github/workflows/deploy.yml` builds the static export on
  every push to `main` and publishes `out/` via `actions/deploy-pages`.
- **One-time setup** in the GitHub repo: *Settings → Pages → Source →
  GitHub Actions*.

Static export implications:
- No server-side code at request time — everything is pre-rendered at build
  time. All GEO signals (JSON-LD, meta tags, sitemap, robots) are still
  baked into the HTML.
- `basePath: "/visual"` is applied in production so all internal links
  resolve under the project-site prefix.
- `/llms.txt` is served as a static file from `public/llms.txt`.
- `.nojekyll` prevents GitHub Pages from hiding the `_next/` folder.

## GEO features baked in

- Server-rendered HTML (React Server Components by default)
- Per-page metadata via `generateMetadata` — helper in `lib/metadata.ts`
- JSON-LD structured data on every page (`WebSite`, `CollectionPage`,
  `Article`, `FAQPage`, `BreadcrumbList`) via `components/JsonLd.tsx`
- `/llms.txt` — plain-text summary for LLM crawlers
- `/robots.txt` — AI crawlers explicitly allowed
- `/sitemap.xml` — generated from the route table
- Semantic HTML, clean heading hierarchy, visible publication dates

## Project layout

```
app/
  layout.tsx              root layout, default metadata, WebSite JSON-LD
  page.tsx                portal (lists all projects)
  globals.css             Tailwind v4 (@import + @theme)
  robots.ts               robots via Metadata API
  sitemap.ts              sitemap via Metadata API
  geo-stack/              one explainer — its own layout + pages
    layout.tsx
    page.tsx              overview + stack diagram
    stack/{react,nextjs,tailwind,typescript}/page.tsx
    geo/page.tsx          self-inspecting checklist + FAQ JSON-LD

components/
  Nav.tsx                 top nav (portal + GitHub)
  StackDiagram.tsx        hover-to-focus 4-layer diagram
  BotViewInspector.tsx    human vs LLM-bot view, SSR vs CSR toggle
  TailwindPlayground.tsx  class toggler
  GeoChecklist.tsx        checklist with reveal buttons
  Counter.tsx             tiny React counter
  JsonLd.tsx              reusable ld+json script tag
  RevealSource.tsx        <details> disclosure for code snippets

lib/
  site.ts                 project registry + aggregated routes
  metadata.ts             buildMetadata() helper

public/
  llms.txt                static plain-text site summary
  .nojekyll               keep Pages from hiding _next/

.github/workflows/
  deploy.yml              build + publish to Pages on push to main
```

## Stack

Next.js 15 · React 19 · TypeScript 5 (strict) · Tailwind CSS v4 · static export
