"use client";

import { useState } from "react";

type Mode = "human" | "bot";

const humanPreview = (
  <div className="rounded-xl border border-slate-200 bg-white p-6">
    <div className="flex gap-3 mb-4">
      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent to-indigo-600" />
      <div>
        <div className="font-semibold">Acme — Product update</div>
        <div className="text-xs text-slate-500">April 2026 · 3 min read</div>
      </div>
    </div>
    <h3 className="text-lg font-semibold mb-2">Introducing the new dashboard</h3>
    <p className="text-sm text-slate-600 mb-3">
      We rebuilt the analytics dashboard from scratch. It&apos;s faster,
      easier to navigate, and finally lets you pin custom views.
    </p>
    <div className="h-32 rounded-md bg-gradient-to-br from-slate-100 to-slate-200 mb-3" />
    <button
      type="button"
      className="rounded-md bg-accent text-white px-4 py-2 text-sm font-medium"
    >
      Read more
    </button>
  </div>
);

const ssrHtml = `<!doctype html>
<html lang="en">
  <head>
    <title>Introducing the new dashboard — Acme</title>
    <meta name="description" content="We rebuilt the analytics dashboard from scratch. Faster, clearer, and now with pinned custom views.">
    <meta property="og:title" content="Introducing the new dashboard">
    <meta property="og:type" content="article">
    <link rel="canonical" href="https://example.com/blog/new-dashboard">
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Introducing the new dashboard",
      "datePublished": "2026-04-19",
      "author": { "@type": "Organization", "name": "Acme Co" }
    }
    </script>
  </head>
  <body>
    <article>
      <header>
        <h1>Introducing the new dashboard</h1>
        <time datetime="2026-04-19">April 2026</time>
      </header>
      <p>We rebuilt the analytics dashboard from scratch. It's faster,
         easier to navigate, and finally lets you pin custom views.</p>
    </article>
  </body>
</html>`;

const csrHtml = `<!doctype html>
<html>
  <head>
    <title>Acme</title>
  </head>
  <body>
    <div id="root"></div>
    <script src="/static/js/main.abc123.js"></script>
  </body>
</html>`;

export function BotViewInspector() {
  const [mode, setMode] = useState<Mode>("human");
  const [rendering, setRendering] = useState<"ssr" | "csr">("ssr");

  const botHtml = rendering === "ssr" ? ssrHtml : csrHtml;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div
          role="tablist"
          aria-label="View mode"
          className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "human"}
            onClick={() => setMode("human")}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              mode === "human"
                ? "bg-accent text-white"
                : "text-slate-600 hover:text-ink"
            }`}
          >
            👤 As a human sees it
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "bot"}
            onClick={() => setMode("bot")}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              mode === "bot"
                ? "bg-accent text-white"
                : "text-slate-600 hover:text-ink"
            }`}
          >
            🤖 As an LLM crawler sees it
          </button>
        </div>

        {mode === "bot" && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs">
            <button
              type="button"
              onClick={() => setRendering("ssr")}
              className={`px-3 py-1 rounded-md ${
                rendering === "ssr"
                  ? "bg-ok text-white"
                  : "text-slate-500 hover:text-ink"
              }`}
            >
              SSR (Next.js)
            </button>
            <button
              type="button"
              onClick={() => setRendering("csr")}
              className={`px-3 py-1 rounded-md ${
                rendering === "csr"
                  ? "bg-warn text-white"
                  : "text-slate-500 hover:text-ink"
              }`}
            >
              CSR (plain React)
            </button>
          </div>
        )}
      </div>

      <div className="min-h-[360px]">
        {mode === "human" ? (
          humanPreview
        ) : (
          <div>
            <div className="mb-2 text-xs text-slate-500">
              {rendering === "ssr" ? (
                <>
                  ✓ Next.js sends a fully-rendered HTML document. The LLM can
                  read the headline, prose, and JSON-LD without executing any
                  JavaScript.
                </>
              ) : (
                <>
                  ⚠ A client-only React app sends a nearly-empty page. The
                  headline and prose only appear after JavaScript runs — and
                  many LLM crawlers don&apos;t execute JS.
                </>
              )}
            </div>
            <pre className="rounded-xl border border-slate-200 bg-ink text-slate-100 p-4 text-xs leading-relaxed overflow-x-auto max-h-[420px]">
              <code>{botHtml}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
