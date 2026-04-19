type RevealSourceProps = {
  label: string;
  children: React.ReactNode;
};

export function RevealSource({ label, children }: RevealSourceProps) {
  return (
    <details className="group rounded-lg border border-slate-200 bg-slate-50 open:bg-white">
      <summary className="cursor-pointer list-none px-4 py-2 text-sm font-medium text-accent flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-accent group-open:bg-ok transition-colors" />
        {label}
      </summary>
      <div className="px-4 pb-4 pt-1 text-sm">
        <pre className="overflow-x-auto rounded-md bg-ink text-slate-100 p-3 text-xs leading-relaxed">
          <code>{children}</code>
        </pre>
      </div>
    </details>
  );
}
