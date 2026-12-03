import type { MetadataRoute } from "next";
import { ROUTE_PAIRS, SITE_CONFIG } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const lastModified = new Date("2026-12-03T00:00:00.000Z");

  const entries: MetadataRoute.Sitemap = [];

  for (const pair of ROUTE_PAIRS) {
    const enUrl = `${baseUrl}${pair.en === "/" ? "/" : pair.en}`;
    const viUrl = `${baseUrl}${pair.vi}`;

    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: pair.priority,
      alternates: {
        languages: {
          en: enUrl,
          vi: viUrl,
        },
      },
    });

    entries.push({
      url: viUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: pair.priority,
      alternates: {
        languages: {
          en: enUrl,
          vi: viUrl,
        },
      },
    });
  }

  return entries;
}
