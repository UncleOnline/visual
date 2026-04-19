import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { projects, site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Home",
  description: site.description,
  path: "/",
});

const portalSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: site.name,
  description: site.description,
  url: site.url,
  inLanguage: "en",
  author: { "@type": "Person", name: site.author },
  hasPart: projects
    .filter((p) => p.status === "live")
    .map((p) => ({
      "@type": "Article",
      headline: p.title,
      description: p.tagline,
      url: `${site.url}/${p.slug}`,
    })),
};

export default function Portal() {
  return (
    <article className="prose-tight">
      <JsonLd data={portalSchema} />

      <header className="mb-10">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          A growing collection · by {site.author}
        </p>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Things that are easier to understand when you can see them.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Each project here takes one concept and turns it into an interactive
          page — hover, toggle, inspect. Built in the open so the page itself
          is a worked example.
        </p>
      </header>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        <ul className="grid sm:grid-cols-2 gap-4">
          {projects.map((p) => {
            const live = p.status === "live";
            return (
              <li key={p.slug}>
                {live ? (
                  <Link
                    href={`/${p.slug}`}
                    className="group block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-accent hover:shadow-sm transition-all"
                  >
                    <ProjectCardBody project={p} />
                  </Link>
                ) : (
                  <div className="block h-full rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 opacity-70">
                    <ProjectCardBody project={p} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-14">
        <h2>Why &quot;visual&quot;?</h2>
        <p>
          Some ideas only click once you can see the relationships — which
          piece calls which, what the user sees vs what the machine sees, how
          state changes flow. These pages exist for those ideas.
        </p>
        <p>
          The source is on{" "}
          <a
            className="text-accent underline"
            href="https://github.com/UncleOnline/visual"
          >
            GitHub
          </a>
          , and each project lives in its own folder, so the repo can grow one
          explainer at a time.
        </p>
      </section>
    </article>
  );
}

function ProjectCardBody({ project }: { project: (typeof projects)[number] }) {
  const live = project.status === "live";
  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <span
          className={`inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
            live
              ? "bg-ok/10 text-ok"
              : "bg-slate-200 text-slate-500"
          }`}
        >
          {live ? "Live" : "Planned"}
        </span>
        <span className="text-xs text-slate-400 font-mono">/{project.slug}</span>
      </div>
      <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
      <p className="text-sm text-slate-600">{project.tagline}</p>
      {live && (
        <p className="mt-3 text-sm font-medium text-accent">
          Open →
        </p>
      )}
    </>
  );
}
