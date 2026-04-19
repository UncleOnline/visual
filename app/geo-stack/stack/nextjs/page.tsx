import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { BotViewInspector } from "@/components/BotViewInspector";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Next.js",
  description:
    "Next.js is React with routing, server rendering, and a metadata API built in. See exactly what an LLM crawler receives with SSR vs CSR.",
  path: "/geo-stack/stack/nextjs",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Next.js — server rendering and what the LLM bot sees",
  description:
    "Next.js server-renders pages so crawlers and LLMs receive fully-populated HTML. Compare with a client-only React app to see the difference.",
  author: { "@type": "Organization", name: site.author },
  datePublished: site.publishedAt,
};

export default function NextPage() {
  return (
    <article className="prose-tight">
      <JsonLd data={schema} />

      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          Layer 4 · Framework & delivery
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Next.js</h1>
        <p className="text-slate-600 mt-2">
          Next.js is the layer that ships your React components to the
          browser — <em>and</em> to LLM crawlers. The single biggest decision
          it makes for you is <strong>server rendering</strong>: the HTML
          arrives already filled in.
        </p>
      </header>

      <section>
        <h2>The visual that matters</h2>
        <p>
          Toggle below. The left tab is what a person sees. The right tab is
          what actually travels down the wire — the HTML an LLM crawler parses.
        </p>
        <BotViewInspector />
      </section>

      <section className="mt-10">
        <h2>Why SSR is the GEO unlock</h2>
        <p>
          Many LLM crawlers fetch a URL and read the raw HTML. They don&apos;t
          run your JavaScript. If your page is a single <code>&lt;div id=&quot;root&quot;&gt;&lt;/div&gt;</code>
          {" "}waiting to be hydrated, the bot sees nothing to cite.
        </p>
        <p>
          With Next.js, the same React component tree renders on the server
          first. The bot gets a complete <code>&lt;article&gt;</code> with
          headings, prose, and JSON-LD — even before the browser loads any JS.
        </p>
      </section>

      <section className="mt-8">
        <h2>Other things Next.js hands you for free</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-700">
          <li>
            <strong>File-based routing</strong> — a file at{" "}
            <code>app/about/page.tsx</code> becomes the URL <code>/about</code>.
          </li>
          <li>
            <strong>Metadata API</strong> — export a <code>metadata</code>{" "}
            object or <code>generateMetadata()</code> and Next writes the{" "}
            <code>&lt;title&gt;</code>, description, OG tags, and canonical.
          </li>
          <li>
            <strong>Sitemap & robots</strong> — <code>app/sitemap.ts</code> and{" "}
            <code>app/robots.ts</code> generate XML and text automatically.
          </li>
          <li>
            <strong>Image &amp; font optimisation</strong> — Core Web Vitals
            signals that matter for both SEO and GEO.
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2>See this page&apos;s own HTML</h2>
        <p className="text-sm text-slate-600">
          Right-click anywhere on this page → <em>View page source</em>{" "}
          (<kbd>Ctrl</kbd>+<kbd>U</kbd>). You&apos;ll see the real HTML sent by
          the server — including the JSON-LD block, the <code>&lt;h1&gt;</code>,
          and every paragraph you&apos;re reading. That&apos;s what the LLM
          sees too.
        </p>
      </section>
    </article>
  );
}
