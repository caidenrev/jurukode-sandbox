import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { BlogPostDetail, BlogPostSummary } from "./types";

const WORDS_PER_MINUTE = 200;
const SAFE_SLUG_PATTERN = /^[a-z0-9-]+$/;

function isMissingFileError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error.code === "ENOENT" || error.code === "ENOTDIR")
  );
}

function normalizeKeywords(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizePublishedAt(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    const iso = raw.toISOString();
    return iso.endsWith("T00:00:00.000Z") ? iso.slice(0, 10) : iso;
  }
  if (typeof raw === "string") {
    return raw.trim();
  }
  return "";
}

async function parseBlogFile(
  filePath: string,
  slug: string,
): Promise<BlogPostDetail> {
  const source = await fs.readFile(filePath, "utf8");
  const { data, content } = matter(source);
  const readingTime =
    typeof data.readingTime === "string" && data.readingTime.trim().length > 0
      ? data.readingTime.trim()
      : estimateReadingTime(content);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : "",
    description: typeof data.description === "string" ? data.description : "",
    publishedAt: normalizePublishedAt(data.publishedAt),
    category: typeof data.category === "string" ? data.category : "",
    keywords: normalizeKeywords(data.keywords),
    author: typeof data.author === "string" ? data.author : "",
    readingTime,
    content,
  };
}

/**
 * Estimates Indonesian reading time for markdown content at ~200 words per minute.
 */
export function estimateReadingTime(markdownContent: string): string {
  const trimmed = markdownContent.trim();
  if (!trimmed) {
    return "1 menit baca";
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  return `${minutes} menit baca`;
}

/**
 * Loads all `.mdx` blog posts from a directory, sorted newest `publishedAt` first.
 * Returns an empty array if `blogDir` does not exist.
 */
export async function getAllBlogPosts(
  blogDir: string,
): Promise<BlogPostSummary[]> {
  let entries;
  try {
    entries = await fs.readdir(blogDir, { withFileTypes: true });
  } catch (error) {
    if (isMissingFileError(error)) {
      return [];
    }
    throw error;
  }

  const mdxFiles = entries.filter((entry) => {
    if (!entry.isFile() || !entry.name.endsWith(".mdx")) {
      return false;
    }
    const slug = entry.name.slice(0, -4);
    return SAFE_SLUG_PATTERN.test(slug);
  });

  const posts = await Promise.all(
    mdxFiles.map(async (entry) => {
      const slug = entry.name.slice(0, -4);
      const { content: _content, ...summary } = await parseBlogFile(
        path.join(blogDir, entry.name),
        slug,
      );
      return summary;
    }),
  );

  return posts.sort((a, b) => {
    const timeA = Date.parse(a.publishedAt);
    const timeB = Date.parse(b.publishedAt);
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeB !== timeA) {
      return timeB - timeA;
    }
    return b.publishedAt.localeCompare(a.publishedAt);
  });
}

/**
 * Loads a single `.mdx` blog post by validated slug, returning `null` for unsafe or missing slugs.
 */
export async function getBlogPostBySlug(
  blogDir: string,
  slug: string,
): Promise<BlogPostDetail | null> {
  if (!SAFE_SLUG_PATTERN.test(slug)) {
    return null;
  }

  const filePath = path.join(blogDir, `${slug}.mdx`);
  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) {
      return null;
    }
    return await parseBlogFile(filePath, slug);
  } catch (error) {
    if (isMissingFileError(error)) {
      return null;
    }
    throw error;
  }
}

/**
 * Aggregates post counts per category, sorted descending by count then alphabetically by name.
 */
export function getBlogCategories(
  posts: BlogPostSummary[],
): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();

  for (const post of posts) {
    const name = post.category.trim();
    if (!name) {
      continue;
    }
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
