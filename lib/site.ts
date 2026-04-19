export const site = {
  name: "Visual",
  shortName: "Visual",
  description:
    "A growing collection of interactive, visual explainers for hard-to-picture concepts — starting with the modern web stack.",
  url: "https://uncleonline.github.io/visual",
  author: "UncleOnline",
  locale: "en_GB",
  publishedAt: "2026-04-19",
} as const;

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  status: "live" | "planned";
  routes: readonly ProjectRoute[];
};

export type ProjectRoute = {
  path: string;
  title: string;
};

export const projects: readonly Project[] = [
  {
    slug: "geo-stack",
    title: "The GEO-ready web stack",
    tagline:
      "React, Next.js, Tailwind, and TypeScript — visualised, with Generative Engine Optimization wired in.",
    status: "live",
    routes: [
      { path: "/geo-stack", title: "Overview" },
      { path: "/geo-stack/stack/react", title: "React" },
      { path: "/geo-stack/stack/nextjs", title: "Next.js" },
      { path: "/geo-stack/stack/tailwind", title: "Tailwind" },
      { path: "/geo-stack/stack/typescript", title: "TypeScript" },
      { path: "/geo-stack/geo", title: "GEO checklist" },
    ],
  },
];

// Every indexable route across every project, used for the sitemap.
export const allRoutes: readonly ProjectRoute[] = [
  { path: "/", title: "Home" },
  ...projects.flatMap((p) => p.routes),
];
