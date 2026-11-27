import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  estimateReadingTime,
  getAllBlogPosts,
  getBlogCategories,
  getBlogPostBySlug,
} from "../index";

const tempDirs: string[] = [];

function createTempBlogDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "jurukode-content-test-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe("estimateReadingTime", () => {
  it("returns minimum 1 menit baca for empty or short markdown", () => {
    expect(estimateReadingTime("")).toBe("1 menit baca");
    expect(estimateReadingTime("Halo dunia dari JuruKode.")).toBe("1 menit baca");
  });

  it("computes Indonesian reading time at ~200 words per minute", () => {
    const fiveHundredWords = Array.from({ length: 500 }, (_, i) => `kata${i}`).join(" ");
    expect(estimateReadingTime(fiveHundredWords)).toBe("3 menit baca");
  });
});

describe("getAllBlogPosts", () => {
  it("parses .mdx frontmatter, computes readingTime when omitted, preserves explicit readingTime, ignores non-.mdx files, and sorts newest first", async () => {
    const blogDir = createTempBlogDir();
    const longBody = Array.from({ length: 420 }, (_, i) => `konten${i}`).join(" ");

    fs.writeFileSync(
      path.join(blogDir, "artikel-lama.mdx"),
      `---
title: "Artikel Lama"
description: "Ringkasan artikel lama"
publishedAt: "2026-10-01"
category: "Teknologi"
keywords:
  - nextjs
  - seo
author: "Tim JuruKode"
readingTime: "7 menit baca"
---

Isi singkat artikel lama.
`,
      "utf8",
    );

    fs.writeFileSync(
      path.join(blogDir, "artikel-baru.mdx"),
      `---
title: "Artikel Baru"
description: "Ringkasan artikel baru"
publishedAt: "2026-11-15"
category: "Bisnis"
keywords:
  - umkm
  - website
author: "Andi"
---

${longBody}
`,
      "utf8",
    );

    fs.writeFileSync(
      path.join(blogDir, "artikel-tengah.mdx"),
      `---
title: "Artikel Tengah"
description: "Ringkasan artikel tengah"
publishedAt: "2026-11-01"
category: "Bisnis"
keywords: "laravel, erp"
author: "Budi"
---

Paragraf pendek saja.
`,
      "utf8",
    );

    fs.writeFileSync(path.join(blogDir, "catatan.md"), "# Bukan MDX", "utf8");
    fs.writeFileSync(path.join(blogDir, "readme.txt"), "abaikan", "utf8");
    fs.writeFileSync(path.join(blogDir, ".mdx"), "---\ntitle: Hidden\n---\nHidden", "utf8");
    fs.writeFileSync(path.join(blogDir, ".draft.mdx"), "---\ntitle: Draft\n---\nDraft", "utf8");
    fs.mkdirSync(path.join(blogDir, "folder.mdx"));

    fs.writeFileSync(
      path.join(blogDir, "artikel-unquoted-date.mdx"),
      `---
title: "Artikel Unquoted Date"
description: "Menguji tanggal YAML tanpa tanda kutip"
publishedAt: 2026-11-26
category: "Teknologi"
keywords:
  - yaml
author: "Tim JuruKode"
---

Konten uji tanggal YAML unquoted.
`,
      "utf8",
    );

    const posts = await getAllBlogPosts(blogDir);

    expect(posts).toHaveLength(4);
    expect(posts.map((p) => p.slug)).toEqual([
      "artikel-unquoted-date",
      "artikel-baru",
      "artikel-tengah",
      "artikel-lama",
    ]);

    expect(posts[0]).toEqual({
      slug: "artikel-unquoted-date",
      title: "Artikel Unquoted Date",
      description: "Menguji tanggal YAML tanpa tanda kutip",
      publishedAt: "2026-11-26",
      category: "Teknologi",
      keywords: ["yaml"],
      author: "Tim JuruKode",
      readingTime: "1 menit baca",
    });

    expect(posts[1]).toEqual({
      slug: "artikel-baru",
      title: "Artikel Baru",
      description: "Ringkasan artikel baru",
      publishedAt: "2026-11-15",
      category: "Bisnis",
      keywords: ["umkm", "website"],
      author: "Andi",
      readingTime: "3 menit baca",
    });

    expect(posts[2]).toEqual({
      slug: "artikel-tengah",
      title: "Artikel Tengah",
      description: "Ringkasan artikel tengah",
      publishedAt: "2026-11-01",
      category: "Bisnis",
      keywords: ["laravel", "erp"],
      author: "Budi",
      readingTime: "1 menit baca",
    });

    expect(posts[3]).toEqual({
      slug: "artikel-lama",
      title: "Artikel Lama",
      description: "Ringkasan artikel lama",
      publishedAt: "2026-10-01",
      category: "Teknologi",
      keywords: ["nextjs", "seo"],
      author: "Tim JuruKode",
      readingTime: "7 menit baca",
    });
  });

  it("returns [] on a non-existent directory without throwing", async () => {
    const missingDir = path.join(os.tmpdir(), "jurukode-missing-blog-dir-999999");
    await expect(getAllBlogPosts(missingDir)).resolves.toEqual([]);
  });
});

describe("getBlogPostBySlug", () => {
  it("returns full BlogPostDetail for a valid slug", async () => {
    const blogDir = createTempBlogDir();
    fs.writeFileSync(
      path.join(blogDir, "panduan-seo-umkm.mdx"),
      `---
title: "Panduan SEO UMKM"
description: "Cara website UMKM muncul di halaman pertama Google."
publishedAt: "2026-11-20"
category: "SEO"
keywords:
  - seo umkm
  - website bisnis
author: "Tim JuruKode"
---

## Langkah Pertama

Mulai dengan riset kata kunci lokal.
`,
      "utf8",
    );

    const post = await getBlogPostBySlug(blogDir, "panduan-seo-umkm");

    expect(post).not.toBeNull();
    expect(post).toMatchObject({
      slug: "panduan-seo-umkm",
      title: "Panduan SEO UMKM",
      description: "Cara website UMKM muncul di halaman pertama Google.",
      publishedAt: "2026-11-20",
      category: "SEO",
      keywords: ["seo umkm", "website bisnis"],
      author: "Tim JuruKode",
      readingTime: "1 menit baca",
    });
    expect(post?.content).toContain("## Langkah Pertama");
    expect(post?.content).toContain("Mulai dengan riset kata kunci lokal.");
  });

  it("returns null for an unknown slug without throwing", async () => {
    const blogDir = createTempBlogDir();
    await expect(getBlogPostBySlug(blogDir, "artikel-tidak-ada")).resolves.toBeNull();
  });

  it("returns null immediately for unsafe or path-traversal slugs", async () => {
    const blogDir = createTempBlogDir();
    const secretFile = path.join(path.dirname(blogDir), "secret.mdx");
    fs.writeFileSync(secretFile, "---\ntitle: Secret\n---\nSecret", "utf8");

    try {
      await expect(getBlogPostBySlug(blogDir, "../secret")).resolves.toBeNull();
      await expect(getBlogPostBySlug(blogDir, "nested/path")).resolves.toBeNull();
      await expect(getBlogPostBySlug(blogDir, "..\\secret")).resolves.toBeNull();
      await expect(getBlogPostBySlug(blogDir, "")).resolves.toBeNull();
      await expect(getBlogPostBySlug(blogDir, "Invalid_Slug")).resolves.toBeNull();
    } finally {
      fs.rmSync(secretFile, { force: true });
    }
  });
});

describe("getBlogCategories", () => {
  it("aggregates exact category counts sorted descending by count then alphabetically", () => {
    const posts = [
      {
        slug: "a",
        title: "A",
        description: "",
        publishedAt: "2026-11-01",
        category: "Website",
        keywords: [],
        author: "Tim",
        readingTime: "1 menit baca",
      },
      {
        slug: "b",
        title: "B",
        description: "",
        publishedAt: "2026-11-02",
        category: "AI",
        keywords: [],
        author: "Tim",
        readingTime: "1 menit baca",
      },
      {
        slug: "c",
        title: "C",
        description: "",
        publishedAt: "2026-11-03",
        category: "Website",
        keywords: [],
        author: "Tim",
        readingTime: "1 menit baca",
      },
      {
        slug: "d",
        title: "D",
        description: "",
        publishedAt: "2026-11-04",
        category: "Bisnis",
        keywords: [],
        author: "Tim",
        readingTime: "1 menit baca",
      },
    ];

    expect(getBlogCategories(posts)).toEqual([
      { name: "Website", count: 2 },
      { name: "AI", count: 1 },
      { name: "Bisnis", count: 1 },
    ]);
  });
});
