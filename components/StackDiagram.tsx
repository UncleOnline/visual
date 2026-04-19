"use client";

import Link from "next/link";
import { useState } from "react";

type Layer = {
  key: string;
  title: string;
  role: string;
  detail: string;
  href: string;
  color: string;
};

const layers: Layer[] = [
  {
    key: "ts",
    title: "TypeScript",
    role: "Types & safety — catches bugs before you run the code",
    detail:
      "Adds a type system on top of JavaScript. Your editor tells you what each variable is, what a function needs, and what it returns.",
    href: "/stack/typescript",
    color: "from-sky-500 to-sky-600",
  },
  {
    key: "react",
    title: "React",
    role: "Components — reusable UI pieces, driven by state",
    detail:
      "A library for describing UIs as small, named pieces. You write what the UI should look like for a given state, and React keeps the screen in sync.",
    href: "/stack/react",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    key: "tailwind",
    title: "Tailwind CSS",
    role: "Styling — utility classes instead of hand-written CSS",
    detail:
      "Compose styles by adding small classes (p-4, rounded-xl, shadow). You rarely write CSS files. Fast to iterate, easy to stay consistent.",
    href: "/stack/tailwind",
    color: "from-teal-500 to-teal-600",
  },
  {
    key: "next",
    title: "Next.js",
    role: "Framework — routing, rendering, metadata, GEO",
    detail:
      "Wraps React with file-based routing and server rendering. Pages arrive pre-rendered, so search engines and LLM crawlers see the full content.",
    href: "/stack/nextjs",
    color: "from-indigo-500 to-indigo-600",
  },
];

export function StackDiagram() {
  const [active, setActive] = useState<string>("next");
  const current = layers.find((l) => l.key === active) ?? layers[0];

  return (
    <div className="grid md:grid-cols-[1fr_320px] gap-6">
      <div
        role="list"
        aria-label="Technology stack layers"
        className="flex flex-col gap-2"
      >
        {layers.map((layer, i) => {
          const isActive = layer.key === active;
          return (
            <Link
              key={layer.key}
              href={layer.href}
              role="listitem"
              onMouseEnter={() => setActive(layer.key)}
              onFocus={() => setActive(layer.key)}
              className={[
                "group relative rounded-xl border px-5 py-4 transition-all",
                "bg-gradient-to-r text-white shadow-sm",
                layer.color,
                isActive
                  ? "scale-[1.02] shadow-lg ring-2 ring-accent/40"
                  : "opacity-80 hover:opacity-100",
              ].join(" ")}
              style={{ transform: isActive ? "translateX(8px)" : undefined }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-80">
                    Layer {i + 1}
                  </div>
                  <div className="text-lg font-semibold">{layer.title}</div>
                </div>
                <div className="text-xs opacity-90 max-w-[60%] text-right">
                  {layer.role}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <aside
        aria-live="polite"
        className="rounded-xl border border-slate-200 bg-white p-5 sticky top-20 h-fit"
      >
        <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
          Focused layer
        </div>
        <h2 className="text-xl font-semibold mb-2">{current.title}</h2>
        <p className="text-sm text-slate-600 mb-4">{current.detail}</p>
        <Link
          href={current.href}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Open the {current.title} demo →
        </Link>
      </aside>
    </div>
  );
}
