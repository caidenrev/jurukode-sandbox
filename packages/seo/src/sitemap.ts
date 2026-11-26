import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "./metadata";

export interface SitemapRouteInput {
  path: string;
  lastModified?: string;
  changeFrequency?: "weekly" | "monthly" | "daily";
  priority?: number;
}

/**
 * Builds Next.js `MetadataRoute.Sitemap` entries from a site base URL and route descriptors.
 */
export function buildSitemapEntries(
  siteUrl: string,
  routes: SitemapRouteInput[],
): MetadataRoute.Sitemap {
  return routes.map((route) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: buildCanonicalUrl(siteUrl, route.path),
    };

    if (route.lastModified !== undefined) {
      entry.lastModified = route.lastModified;
    }
    if (route.changeFrequency !== undefined) {
      entry.changeFrequency = route.changeFrequency;
    }
    if (route.priority !== undefined) {
      entry.priority = route.priority;
    }

    return entry;
  });
}
