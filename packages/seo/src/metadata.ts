import type { Metadata } from "next";

export interface BuildPageMetadataInput {
  siteUrl: string;
  siteName: string;
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Trims whitespace and strips trailing slashes from a site URL,
 * falling back to `fallbackUrl` when `rawUrl` is missing or blank.
 */
export function normalizeSiteUrl(
  rawUrl: string | undefined,
  fallbackUrl: string,
): string {
  const trimmed = rawUrl?.trim();
  const base = trimmed && trimmed.length > 0 ? trimmed : fallbackUrl.trim();
  return base.replace(/\/+$/, "");
}

/**
 * Joins a site base URL and route path into a single canonical URL without
 * duplicate slashes.
 */
export function buildCanonicalUrl(siteUrl: string, path: string): string {
  const base = normalizeSiteUrl(siteUrl, siteUrl);
  const cleanedPath = path.trim().replace(/^\/+/, "").replace(/\/+$/, "");
  return cleanedPath.length > 0 ? `${base}/${cleanedPath}` : `${base}/`;
}

/**
 * Generates Next.js `Metadata` with Indonesian OpenGraph locale, Twitter card,
 * canonical URL, and robots directives.
 */
export function buildPageMetadata(input: BuildPageMetadataInput): Metadata {
  const {
    siteUrl,
    siteName,
    title,
    description,
    path,
    keywords,
    noIndex = false,
  } = input;

  const canonicalUrl = buildCanonicalUrl(siteUrl, path);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
