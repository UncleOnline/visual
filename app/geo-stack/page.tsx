import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { StackDiagram } from "@/components/StackDiagram";

export const metadata: Metadata = buildMetadata({
  title: "The GEO-ready web stack",
  description:
    "An interactive visual guide to how React, Next.js, Tailwind, and TypeScript stack up — built GEO-ready so LLMs can actually read and cite it.",
  path: "/geo-stack",
});

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${site.name} — a visual intro to the modern web stack`,
  description: site.description,
  author: { "@type": "Organization", name: site.author },
  datePublished: site.publishedAt,
  dateModified: site.publishedAt,
  mainEntityOfPage: site.url,
};

export default function HomePage() {
  return (
    <article className="prose-tight">
      <JsonLd data={homeSchema} />

      <header className="mb-8">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          Learning sandbox · published {site.publishedAt}
        </p>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          See the stack, not just read about it.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Four layers power most modern sites. Hover a layer below to see its
          role, then click through to a small demo. Every page on this site is
          also a worked example of{" "}
          <Link href="/geo-stack/geo" className="text-accent underline">
            Generative Engine Optimization
          </Link>{" "}
          — the bits that make your pages legible to ChatGPT, Perplexity, and
          Google&apos;s AI Overview.
        </p>
      </header>

      <section aria-labelledby="diagram-heading">
        <h2 id="diagram-heading" className="sr-only">
          The stack, layer by layer
        </h2>
        <StackDiagram />
      </section>

      <section className="mt-14">
        <h2>Why each layer matters</h2>
        <p>
          Think of it as a sandwich. <strong>TypeScript</strong> sits
          underneath, making sure the pieces fit together. <strong>React</strong>
          {" "}is how you describe what&apos;s on screen.{" "}
          <strong>Tailwind</strong> is how it looks. <strong>Next.js</strong> is
          what ships it to the browser — and, crucially, to the AI bots that
          now read the web.
        </p>
        <p>
          The GEO bits (structured data, server rendering, a clean{" "}
          <code>llms.txt</code>) aren&apos;t a separate layer — they&apos;re
          choices you make inside Next.js. That&apos;s why this site demonstrates
          them in-place, not in a slide deck.
        </p>
      </section>

      <section className="mt-10">
        <h2>Suggested order</h2>
        <ol className="list-decimal pl-5 space-y-1 text-slate-700">
          <li>
            <Link className="text-accent hover:underline" href="/geo-stack/stack/react">
              React
            </Link>{" "}
            — a tiny counter, to see state-driven UI.
          </li>
          <li>
            <Link className="text-accent hover:underline" href="/geo-stack/stack/typescript">
              TypeScript
            </Link>{" "}
            — inferred types and a &quot;break me&quot; example.
          </li>
          <li>
            <Link className="text-accent hover:underline" href="/geo-stack/stack/tailwind">
              Tailwind
            </Link>{" "}
            — toggle classes and watch a card restyle live.
          </li>
          <li>
            <Link className="text-accent hover:underline" href="/geo-stack/stack/nextjs">
              Next.js
            </Link>{" "}
            — &quot;what the LLM bot sees&quot; inspector.
          </li>
          <li>
            <Link className="text-accent hover:underline" href="/geo-stack/geo">
              GEO checklist
            </Link>{" "}
            — a self-inspecting page that shows its own GEO wiring.
          </li>
        </ol>
      </section>
    </article>
  );
}
