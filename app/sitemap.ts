import type { MetadataRoute } from "next";
import { routes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: site.publishedAt,
    changeFrequency: "monthly",
    priority: r.path === "/" ? 1.0 : 0.8,
  }));
}
