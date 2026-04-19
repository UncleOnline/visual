import type { Metadata } from "next";
import { site } from "./site";

type BuildMetadata = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({ title, description, path }: BuildMetadata): Metadata {
  const url = `${site.url}${path}`;
  const fullTitle = path === "/" ? `${title} — ${site.name}` : `${title} — ${site.name}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    authors: [{ name: site.author }],
  };
}
