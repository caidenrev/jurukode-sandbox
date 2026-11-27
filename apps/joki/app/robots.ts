import type { MetadataRoute } from "next";
import { getJokiSiteUrl } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getJokiSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
