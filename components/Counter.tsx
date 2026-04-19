"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 flex items-center gap-6">
      <div className="text-5xl font-semibold tabular-nums text-ink min-w-[3ch] text-center">
        {count}
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-md bg-accent px-4 py-2 text-white text-sm font-medium hover:bg-indigo-600"
        >
          +1
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => c - 1)}
          className="rounded-md bg-slate-100 px-4 py-2 text-slate-700 text-sm font-medium hover:bg-slate-200"
        >
          −1
        </button>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="rounded-md px-4 py-2 text-xs text-slate-500 hover:text-ink"
        >
          reset
        </button>
      </div>
      <div className="text-sm text-slate-600 max-w-xs">
        <p className="mb-1">
          <code>count</code> is <em>state</em>. When it changes, React re-renders
          just this component.
        </p>
        <p className="text-xs text-slate-500">
          Try clicking +1 several times, then watch the number re-render instantly.
        </p>
      </div>
    </div>
  );
}
