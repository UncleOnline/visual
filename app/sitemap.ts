import type { MetadataRoute } from "next";
import { allRoutes, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified: site.publishedAt,
    changeFrequency: "monthly",
    priority: r.path === "/" ? 1.0 : 0.8,
  }));
}
