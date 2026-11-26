export interface BlogPostFrontmatter {
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  keywords: string[];
  author: string;
  readingTime: string;
}

export type BlogPostSummary = BlogPostFrontmatter & {
  slug: string;
};

export type BlogPostDetail = BlogPostSummary & {
  content: string;
};
