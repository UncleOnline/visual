import Link from "next/link";
import { site } from "@/lib/site";

export function Nav() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-10">
      <nav
        aria-label="Primary"
        className="mx-auto max-w-5xl flex items-center justify-between px-6 py-3"
      >
        <Link href="/" className="font-semibold tracking-tight text-ink">
          {site.shortName}<span className="text-accent">/</span>
        </Link>
        <ul className="flex gap-4 text-sm">
          <li>
            <Link
              href="/geo-stack"
              className="text-slate-600 hover:text-accent transition-colors"
            >
              GEO stack
            </Link>
          </li>
          <li>
            <a
              href="https://github.com/UncleOnline/visual"
              className="text-slate-600 hover:text-accent transition-colors"
            >
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
