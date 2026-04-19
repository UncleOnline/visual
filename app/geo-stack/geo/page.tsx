import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { GeoChecklist } from "@/components/GeoChecklist";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "GEO checklist",
  description:
    "A self-inspecting checklist of Generative Engine Optimization practices — SSR, JSON-LD, metadata, llms.txt, semantic HTML — showing this site's own implementation.",
  path: "/geo-stack/geo",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Generative Engine Optimization (GEO)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "GEO is the practice of making web pages legible and citable by LLM-powered search tools like ChatGPT Search, Perplexity, and Google's AI Overview. It overlaps with SEO but emphasises clean HTML, structured data, and machine-readable summaries.",
      },
    },
    {
      "@type": "Question",
      name: "How is GEO different from SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Traditional SEO optimises for ranking in a list of blue links. GEO optimises for being quoted inside an AI's generated answer. The two overlap heavily — semantic HTML, structured data, fast pages — but GEO also emphasises LLM-readable artefacts like /llms.txt and unambiguous publication metadata.",
      },
    },
    {
      "@type": "Question",
      name: "Why does server-side rendering matter for GEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Many LLM crawlers do not execute JavaScript. With server-side rendering (the default in Next.js App Router), your page arrives as fully-formed HTML, so the crawler can read headings, prose, and JSON-LD without running any scripts.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need /llms.txt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's an emerging convention, not a strict standard. A well-written /llms.txt gives AI assistants a short, authoritative description of your site and its key pages. It's cheap to add and can only help.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: site.url,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "GEO-ready stack",
      item: `${site.url}/geo-stack`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "GEO checklist",
      item: `${site.url}/geo-stack/geo`,
    },
  ],
};

export default function GeoPage() {
  return (
    <article className="prose-tight">
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          Cross-cutting · published {site.publishedAt}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">
          Generative Engine Optimization
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl">
          GEO is the practice of making pages legible and citable by
          LLM-powered search — ChatGPT Search, Perplexity, Google&apos;s AI
          Overview. It&apos;s mostly just <em>clean, honest web</em>, done on
          purpose. Below is the checklist, with each item showing this
          site&apos;s own implementation.
        </p>
      </header>

      <section>
        <GeoChecklist />
      </section>

      <section className="mt-12">
        <h2>FAQ</h2>
        <p className="text-sm text-slate-500 mb-4">
          These answers are also embedded as <code>FAQPage</code> JSON-LD on
          this page, so LLMs can cite them directly.
        </p>

        <div className="space-y-4">
          {faqSchema.mainEntity.map((q) => (
            <div
              key={q.name}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <h3 className="font-semibold mb-1">{q.name}</h3>
              <p className="text-sm text-slate-600">
                {q.acceptedAnswer.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
