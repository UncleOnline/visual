"use client";

import { useState } from "react";

type Item = {
  id: string;
  title: string;
  why: string;
  source: string;
};

const items: Item[] = [
  {
    id: "ssr",
    title: "Server-rendered HTML",
    why: "LLM crawlers don't always execute JavaScript. Next.js renders the full page server-side so they receive real content, not an empty root div.",
    source: `// app/layout.tsx + every page.tsx is a React Server Component
// by default in Next.js App Router. No "use client" here =
// rendered on the server, shipped as ready-to-read HTML.

export default function Page() {
  return <article><h1>Real content</h1>…</article>;
}`,
  },
  {
    id: "metadata",
    title: "Per-page <title>, description, canonical, OG",
    why: "A precise title + description tells an LLM what this page is about before it reads a word of body copy. Canonical prevents duplicate-content confusion.",
    source: `// lib/metadata.ts — one helper reused on every page
export function buildMetadata({ title, description, path }) {
  const url = \`\${site.url}\${path}\`;
  return {
    title: \`\${title} — \${site.name}\`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}`,
  },
  {
    id: "jsonld",
    title: "JSON-LD structured data",
    why: "Schema.org JSON-LD lets LLMs and search engines parse your page's meaning directly — who wrote it, when, what type of content it is.",
    source: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "…",
  "datePublished": "2026-04-19",
  "author": { "@type": "Organization", "name": "Acme Co" }
}
</script>

// Rendered by <JsonLd data={...} /> on every page.`,
  },
  {
    id: "semantic",
    title: "Semantic HTML",
    why: "<article>, <section>, <nav>, <main>, <h1>…<h3> give crawlers structure instead of a wall of divs. The headings here are a real outline you can read.",
    source: `<main>
  <article>
    <header>
      <h1>Introducing the new dashboard</h1>
      <time datetime="2026-04-19">April 2026</time>
    </header>
    <section>
      <h2>Why it matters</h2>
      <p>…</p>
    </section>
  </article>
</main>`,
  },
  {
    id: "llmstxt",
    title: "/llms.txt",
    why: "A plain-text summary at /llms.txt gives AI assistants a curated, authoritative description of your site — like a README for LLMs.",
    source: `# Acme Visualiser

> An interactive visual guide to React, Next.js, Tailwind,
> and TypeScript, built GEO-ready from day 1.

## Key pages
- /stack/react — components and state
- /stack/nextjs — server rendering, metadata API
- /stack/tailwind — utility-first styling
- /stack/typescript — types and inference
- /geo — this page: the GEO checklist`,
  },
  {
    id: "robots",
    title: "robots.txt allows AI crawlers",
    why: "If you want to be cited by ChatGPT Search, Perplexity, and Google AI Overview, their crawlers need to be explicitly allowed (or at least not blocked).",
    source: `// app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: \`\${site.url}/sitemap.xml\`,
  };
}`,
  },
  {
    id: "sitemap",
    title: "sitemap.xml",
    why: "A sitemap tells crawlers every URL you want indexed and when each was last changed. Next.js generates it from a small TS file.",
    source: `// app/sitemap.ts
import type { MetadataRoute } from "next";
import { routes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: \`\${site.url}\${r.path}\`,
    lastModified: site.publishedAt,
  }));
}`,
  },
  {
    id: "dates",
    title: "Visible dates & authorship",
    why: "LLMs prefer content they can date and attribute. A visible publish date plus an author (Org or Person) in JSON-LD raises your signal.",
    source: `<p className="text-xs uppercase tracking-wider text-accent mb-2">
  Learning sandbox · published {site.publishedAt}
</p>

// And in JSON-LD:
"datePublished": "2026-04-19",
"author": { "@type": "Organization", "name": "Acme Co" }`,
  },
  {
    id: "headings",
    title: "Clean heading hierarchy",
    why: "One <h1> per page, <h2> for sections, <h3> for sub-sections. Skipping levels confuses screen readers and crawlers alike.",
    source: `<h1>React</h1>                  {/* page title, once */}
  <h2>Try it</h2>              {/* top-level section */}
  <h2>What's happening</h2>
  <h2>Mental model</h2>
    <h3>Components</h3>        {/* sub-section */}
    <h3>Props</h3>`,
  },
];

export function GeoChecklist() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ol className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === item.id;
        return (
          <li
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left px-5 py-3 hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-ok text-white text-xs font-semibold">
                  ✓
                </span>
                <span className="font-medium text-ink">
                  <span className="text-slate-400 mr-2">{i + 1}.</span>
                  {item.title}
                </span>
              </div>
              <span className="text-xs text-accent">
                {isOpen ? "Hide" : "Show me"}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 border-t border-slate-100">
                <p className="text-sm text-slate-600 mb-3">{item.why}</p>
                <pre className="rounded-md bg-ink text-slate-100 p-3 text-xs overflow-x-auto leading-relaxed">
                  <code>{item.source}</code>
                </pre>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
