import Link from "next/link";
import { projects } from "@/lib/site";

const project = projects.find((p) => p.slug === "geo-stack")!;

export default function GeoStackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="border-b border-slate-200 bg-white -mx-6 px-6 mb-8">
        <nav
          aria-label={`${project.title} pages`}
          className="mx-auto max-w-5xl flex flex-wrap items-center gap-x-4 gap-y-2 py-2 text-sm"
        >
          <Link
            href="/"
            className="text-slate-400 hover:text-ink transition-colors"
          >
            ← Home
          </Link>
          <span className="text-slate-300">/</span>
          {project.routes.map((r) => (
            <Link
              key={r.path}
              href={r.path}
              className="text-slate-600 hover:text-accent transition-colors"
            >
              {r.title}
            </Link>
          ))}
        </nav>
      </div>
      {children}
    </>
  );
}
