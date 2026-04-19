import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { TailwindPlayground } from "@/components/TailwindPlayground";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Tailwind CSS",
  description:
    "Tailwind gives you styling via small utility classes. Toggle classes on a preview card and watch it restyle live.",
  path: "/geo-stack/stack/tailwind",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Tailwind CSS — utility classes, visualised",
  description:
    "Tailwind styles your UI with small, single-purpose classes you compose together. No custom CSS files per component.",
  author: { "@type": "Organization", name: site.author },
  datePublished: site.publishedAt,
};

export default function TailwindPage() {
  return (
    <article className="prose-tight">
      <JsonLd data={schema} />

      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          Layer 3 · Styling
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Tailwind CSS</h1>
        <p className="text-slate-600 mt-2">
          Tailwind replaces hand-written CSS with small, single-purpose classes
          you compose directly in your markup. <code>p-4</code> is padding,{" "}
          <code>rounded-xl</code> is rounded corners, <code>bg-indigo-500</code>
          {" "}is a background colour. That&apos;s the whole idea.
        </p>
      </header>

      <section>
        <h2>Try it</h2>
        <TailwindPlayground />
      </section>

      <section className="mt-10">
        <h2>Why this feels weird at first</h2>
        <p>
          Most CSS tutorials teach you to write a <code>.button</code> class in
          a separate stylesheet. Tailwind inverts that — you never name the
          class, you just list the properties you want: background, padding,
          shadow, border-radius.
        </p>
        <p>
          When a style looks right, <em>then</em> you might wrap it in a
          component so you can reuse it. Components become your reusable
          &quot;named styles,&quot; not CSS classes.
        </p>
      </section>

      <section className="mt-8">
        <h2>What about the config file?</h2>
        <p>
          Tailwind v4 lets you skip <code>tailwind.config.js</code> entirely.
          You configure your colours, fonts, and breakpoints directly in{" "}
          <code>globals.css</code> with a <code>@theme</code> block. This site
          uses that setup — take a look at <code>app/globals.css</code>.
        </p>
      </section>
    </article>
  );
}
