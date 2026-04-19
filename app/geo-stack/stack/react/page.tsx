import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { Counter } from "@/components/Counter";
import { RevealSource } from "@/components/RevealSource";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "React",
  description:
    "What React actually does: describe UI as components, keep state local, let React re-render. A tiny counter demonstrates it.",
  path: "/geo-stack/stack/react",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "React — components and state, visualised",
  description:
    "React is a library for describing UIs as small components. Each component can hold state; when state changes, React re-renders.",
  author: { "@type": "Organization", name: site.author },
  datePublished: site.publishedAt,
};

export default function ReactPage() {
  return (
    <article className="prose-tight">
      <JsonLd data={schema} />

      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          Layer 2 · UI components
        </p>
        <h1 className="text-3xl font-bold tracking-tight">React</h1>
        <p className="text-slate-600 mt-2">
          React lets you describe your UI as small, named pieces (components).
          Each component can hold its own <em>state</em>. When state changes,
          React figures out what on screen needs to update — you never touch
          the DOM yourself.
        </p>
      </header>

      <section>
        <h2>Try it</h2>
        <Counter />
      </section>

      <section className="mt-8">
        <h2>What&apos;s happening</h2>
        <p>
          The counter is a single component with one piece of state:{" "}
          <code>count</code>. When you click <code>+1</code>, React calls the
          component function again with the new count. It compares the result
          to the previous render and updates only the number on screen.
        </p>
        <p>
          That&apos;s it. The same pattern scales from a counter to a whole
          application.
        </p>
      </section>

      <section className="mt-8">
        <h2>The source</h2>
        <RevealSource label="Show Counter.tsx">
{`"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div>{count}</div>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(c => c - 1)}>−1</button>
    </div>
  );
}`}
        </RevealSource>
        <p className="text-sm text-slate-500 mt-3">
          Note the <code>&quot;use client&quot;</code> at the top. In Next.js,
          components are <em>server</em> components by default — that keeps
          HTML static and great for GEO. Only components that need interactivity
          (like clicks, state, effects) are marked <code>&quot;use client&quot;</code>.
        </p>
      </section>

      <section className="mt-8">
        <h2>Mental model</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-700">
          <li><strong>Component</strong> = a function that returns UI.</li>
          <li><strong>Props</strong> = inputs to that function.</li>
          <li><strong>State</strong> = values the component remembers between renders.</li>
          <li><strong>Render</strong> = React calling your function to compute the current UI.</li>
        </ul>
      </section>
    </article>
  );
}
