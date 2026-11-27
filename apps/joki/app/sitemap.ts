import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@jurukode/content";
import { buildSitemapEntries, type SitemapRouteInput } from "@jurukode/seo";
import { JOKI_SERVICE_LIST } from "@/data/services";
import { getJokiSiteUrl } from "@/data/site";
import { getJokiBlogDir } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getJokiSiteUrl();
  const posts = await getAllBlogPosts(getJokiBlogDir());

  const staticRoutes: SitemapRouteInput[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/harga", changeFrequency: "weekly", priority: 0.9 },
    ...JOKI_SERVICE_LIST.map((service) => ({
      path: service.slug,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { path: "/portfolio", changeFrequency: "monthly", priority: 0.8 },
    { path: "/testimonials", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.4 },
  ];

  const blogRoutes: SitemapRouteInput[] = posts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: post.publishedAt || undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return buildSitemapEntries(siteUrl, [...staticRoutes, ...blogRoutes]);
}
