import Link from "next/link";
import { routes, site } from "@/lib/site";

export function Nav() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-10">
      <nav
        aria-label="Primary"
        className="mx-auto max-w-5xl flex items-center justify-between px-6 py-3"
      >
        <Link href="/" className="font-semibold tracking-tight text-ink">
          {site.shortName}<span className="text-accent">/visual</span>
        </Link>
        <ul className="flex gap-4 text-sm">
          {routes
            .filter((r) => r.path !== "/")
            .map((r) => (
              <li key={r.path}>
                <Link
                  href={r.path}
                  className="text-slate-600 hover:text-accent transition-colors"
                >
                  {r.title}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </header>
  );
}
