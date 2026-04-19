export const site = {
  name: "Acme Visualiser",
  shortName: "Acme",
  description:
    "An interactive visual guide to how React, Next.js, Tailwind, and TypeScript fit together, built GEO-ready from day 1.",
  url: "https://example.com",
  author: "Acme Co",
  locale: "en_GB",
  publishedAt: "2026-04-19",
} as const;

export const routes = [
  { path: "/", title: "Home" },
  { path: "/stack/react", title: "React" },
  { path: "/stack/nextjs", title: "Next.js" },
  { path: "/stack/tailwind", title: "Tailwind" },
  { path: "/stack/typescript", title: "TypeScript" },
  { path: "/geo", title: "GEO checklist" },
] as const;
