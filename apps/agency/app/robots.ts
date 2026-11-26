import type { MetadataRoute } from "next";
import { getAgencySiteUrl } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getAgencySiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
