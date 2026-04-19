"use client";

import { useState } from "react";

type ToggleGroup = {
  label: string;
  options: { label: string; cls: string }[];
};

/**
 * Every class listed here is a literal string so Tailwind's JIT scanner picks
 * them up at build time. Adding a new option? Keep it as a literal.
 */
const groups: ToggleGroup[] = [
  {
    label: "Background",
    options: [
      { label: "white", cls: "bg-white" },
      { label: "slate-100", cls: "bg-slate-100" },
      { label: "indigo-500", cls: "bg-indigo-500" },
      { label: "emerald-500", cls: "bg-emerald-500" },
      { label: "amber-400", cls: "bg-amber-400" },
    ],
  },
  {
    label: "Text colour",
    options: [
      { label: "ink", cls: "text-slate-900" },
      { label: "slate-600", cls: "text-slate-600" },
      { label: "white", cls: "text-white" },
    ],
  },
  {
    label: "Padding",
    options: [
      { label: "p-2", cls: "p-2" },
      { label: "p-4", cls: "p-4" },
      { label: "p-8", cls: "p-8" },
    ],
  },
  {
    label: "Rounded",
    options: [
      { label: "none", cls: "rounded-none" },
      { label: "md", cls: "rounded-md" },
      { label: "xl", cls: "rounded-xl" },
      { label: "3xl", cls: "rounded-3xl" },
    ],
  },
  {
    label: "Shadow",
    options: [
      { label: "none", cls: "shadow-none" },
      { label: "md", cls: "shadow-md" },
      { label: "xl", cls: "shadow-xl" },
    ],
  },
  {
    label: "Extras",
    options: [
      { label: "ring", cls: "ring-4 ring-indigo-300" },
      { label: "border", cls: "border-2 border-slate-300" },
      { label: "italic", cls: "italic" },
      { label: "tracking-wide", cls: "tracking-wide" },
    ],
  },
];

const initial: Record<string, string> = {
  Background: "bg-white",
  "Text colour": "text-slate-900",
  Padding: "p-4",
  Rounded: "rounded-xl",
  Shadow: "shadow-md",
  Extras: "border-2 border-slate-300",
};

export function TailwindPlayground() {
  const [selected, setSelected] = useState<Record<string, string>>(initial);
  const classString = Object.values(selected).filter(Boolean).join(" ");

  return (
    <div className="grid md:grid-cols-[1fr_1fr] gap-6">
      <div className="space-y-4">
        {groups.map((g) => (
          <fieldset
            key={g.label}
            className="rounded-lg border border-slate-200 bg-white p-3"
          >
            <legend className="px-2 text-xs uppercase tracking-wider text-slate-500">
              {g.label}
            </legend>
            <div className="flex flex-wrap gap-2">
              {g.options.map((opt) => {
                const active = selected[g.label] === opt.cls;
                return (
                  <button
                    key={opt.cls}
                    type="button"
                    onClick={() =>
                      setSelected((s) => ({
                        ...s,
                        [g.label]: active ? "" : opt.cls,
                      }))
                    }
                    className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                      active
                        ? "bg-accent text-white border-accent"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 flex items-center justify-center min-h-[220px]">
          <div className={classString}>
            <div className="text-lg font-semibold">Preview card</div>
            <p className="text-sm opacity-90">
              Toggle classes on the left and watch me restyle.
            </p>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
            Resulting className
          </div>
          <pre className="rounded-md bg-ink text-slate-100 p-3 text-xs overflow-x-auto">
            <code>{classString || "(no classes)"}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
