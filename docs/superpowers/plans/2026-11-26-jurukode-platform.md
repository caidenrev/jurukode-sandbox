# JuruKode Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the dual-subdomain JuruKode platform (`jurukode.id` B2B Software Agency and `joki.jurukode.id` Joki IT & Skripsi) as a high-SEO Next.js App Router monorepo with WhatsApp-only free-consultation conversion.

**Architecture:** A `pnpm` + Turborepo monorepo housing `apps/agency` and `apps/joki`, sharing typed UI components (`packages/ui`), SEO metadata/JSON-LD/WhatsApp helpers (`packages/seo`), MDX blog utilities (`packages/content`), and shared TypeScript/Tailwind presets (`packages/config`). Both apps pre-render static/ISR HTML for instant SEO crawlability, enforce single canonical slugs via `301` redirects on aliases, and maintain strict brand/logo/segment isolation between B2B and student storefronts.

**Tech Stack:** Node.js 24, pnpm 11, Turborepo, Next.js 15+ (App Router, React 19 TSX), TypeScript, Tailwind CSS, Framer Motion (`framer-motion`), MDX (`next-mdx-remote` + `gray-matter`), Vitest + React Testing Library.

**Spec:** `docs/superpowers/specs/2026-11-26-jurukode-platform-design.md`

## Global Constraints

- **Brand & Domain Separation:** `jurukode.id` (`apps/agency`) uses the `JuruKode` / `JuruKode Technology` logo and is 100% free of "joki" or "mahasiswa" references in header, portfolio, pricing, blog, and footer. `joki.jurukode.id` (`apps/joki`) uses a distinct `JuruKode Joki` logo and may include a one-way footer link (`Situs oleh JuruKode` → `https://jurukode.id`).
- **WhatsApp-Only Conversion:** Zero payment gateways, checkout flows, login portals, or database CMS in Phase 1. All CTAs redirect to `https://wa.me/<number>?text=...` with pre-filled Indonesian free-consultation templates driven by `NEXT_PUBLIC_WA_NUMBER`.
- **Pricing Catalog Parity:** `apps/agency` exposes 7 categories and 17 exact `"Mulai dari"` packages (`Rp 1.000.000` – `Rp 15.000.000`); `apps/joki` exposes 10 categories + 4 general packages = 44 exact `"Mulai dari"` packages (`Rp 10.000` – `Rp 3.600.000`).
- **High-SEO Requirements:** Static/SSR HTML for all service, pricing, and blog pages (`lang="id"`), single canonical URL per topic (`301` redirects for `/pricing` → `/harga` and `/services/*` aliases), `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, and JSON-LD (`Organization`, `Service`, `OfferCatalog`, `FAQPage`, `Article`, `BreadcrumbList`).
- **Language & Assets:** Authentic Indonesian copy across all UI, metadata, and starter MDX posts; portfolio, testimonials, team, and legal contact details stored in typed data files with JuruKode placeholders ready for swap.

## Review Focus

- **Cross-subdomain leakage into `jurukode.id`:** Shared components or copied mock data must never leak `"joki"` or `"mahasiswa"` text/links onto `apps/agency` pages (pinned in Task 5).
- **WhatsApp URL encoding with special characters:** Package names containing `&`, `+`, `/`, or dashes (e.g., `API & Payment Gateway`, `BAB 1–3`, `Full Mobile App + REST API`) must encode cleanly without truncating the message (pinned in Task 2).
- **Missing/malformed environment variables:** Unset `NEXT_PUBLIC_WA_NUMBER` or trailing slashes in `NEXT_PUBLIC_SITE_URL` must fall back safely rather than emitting `wa.me/undefined` or double-slash canonical URLs (pinned in Task 2).
- **Pricing category filter pagination reset:** Switching from page 3 of `Semua Paket` to a 1-package or 4-package category tab must reset `currentPage` to `1` so the grid never renders empty (pinned in Task 3).
- **Unknown blog slug & alias redirect handling:** Requesting an unknown `/blog/[slug]` must trigger `notFound()` (404) instead of an unhandled FS error, and `/pricing` / `/services/*` aliases must configure `permanent: true` (`301`) redirects (pinned in Tasks 4, 5, and 6).

---

### Task 1: Initialize Monorepo Workspace & Shared Config (`packages/config`)

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `turbo.json`
- Create: `.gitignore`
- Create: `.env.example`
- Create: `packages/config/package.json`
- Create: `packages/config/tsconfig.base.json`
- Create: `packages/config/tsconfig.nextjs.json`
- Create: `packages/config/tailwind.preset.ts`
- Create: `packages/config/vitest.base.ts`

**Interfaces:**
- Produces: workspace scripts (`pnpm test`, `pnpm typecheck`, `pnpm build`, `pnpm lint`), `@jurukode/config/tsconfig.base.json`, `@jurukode/config/tsconfig.nextjs.json`, `@jurukode/config/tailwind.preset`, `@jurukode/config/vitest.base`.

- [ ] **Step 1: Initialize git repository and root workspace files**
  Create `pnpm-workspace.yaml` (`packages/*`, `apps/*`), `package.json` (private, Turborepo scripts `dev`, `build`, `test`, `typecheck`, `lint`), `turbo.json` (pipeline for `build`, `test`, `typecheck`, `lint`, passing `NEXT_PUBLIC_*` env vars), `.gitignore` (node_modules, `.next`, `.turbo`, `dist`, `.env.local`), and `.env.example` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WA_NUMBER`, `NEXT_PUBLIC_EMAIL`).

- [ ] **Step 2: Create `@jurukode/config` package**
  Add `packages/config/package.json` exporting `tsconfig.base.json` (strict TS, `moduleResolution: "bundler"`), `tsconfig.nextjs.json` (extends base with Next plugin), `tailwind.preset.ts` (shared font CSS variables, spacing, card radius, semantic color tokens for `brand` and `surface`), and `vitest.base.ts` (jsdom environment + React plugin defaults).

- [ ] **Step 3: Install root & config devDependencies**
  Run `pnpm install` (with `BypassSandbox: true` on Windows) for `turbo`, `typescript`, `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `tailwindcss`, `lucide-react`, `framer-motion`.

- [ ] **Step 4: Verify workspace tooling runs cleanly**
  Run: `pnpm exec turbo --version && pnpm exec tsc --version`
  Expected: Turborepo and TypeScript versions printed with exit code 0.

- [ ] **Step 5: Commit**
  ```bash
  git init
  git add package.json pnpm-workspace.yaml turbo.json .gitignore .env.example packages/config
  git commit -m "chore: initialize jurukode monorepo and shared config package"
  ```

---

### Task 2: Build Shared SEO & WhatsApp Conversion Helpers (`packages/seo`)

**Files:**
- Create: `packages/seo/package.json`
- Create: `packages/seo/tsconfig.json`
- Create: `packages/seo/vitest.config.ts`
- Create: `packages/seo/src/whatsapp.ts`
- Create: `packages/seo/src/metadata.ts`
- Create: `packages/seo/src/jsonld.ts`
- Create: `packages/seo/src/sitemap.ts`
- Create: `packages/seo/src/index.ts`
- Test: `packages/seo/src/__tests__/seo.test.ts`

**Interfaces:**
- Consumes: `@jurukode/config/tsconfig.base.json`, `@jurukode/config/vitest.base`
- Produces:
  - `buildWhatsAppUrl(options: { phone?: string; brandName: string; intent?: "konsultasi" | "paket" | "layanan"; itemName?: string; customText?: string }): string`
  - `normalizeSiteUrl(rawUrl: string | undefined, fallbackUrl: string): string`
  - `buildPageMetadata(input: { siteUrl: string; siteName: string; title: string; description: string; path: string; keywords?: string[]; noIndex?: boolean }): Metadata`
  - `buildOrganizationJsonLd(input: { name: string; url: string; logoUrl: string; email: string; telephone: string; sameAs?: string[] }): Record<string, unknown>`
  - `buildServiceJsonLd(input: { name: string; description: string; providerName: string; providerUrl: string; url: string; minPrice: number; maxPrice?: number }): Record<string, unknown>`
  - `buildOfferCatalogJsonLd(input: { name: string; providerName: string; url: string; offers: Array<{ name: string; price: number; category: string }> }): Record<string, unknown>`
  - `buildFaqJsonLd(items: Array<{ question: string; answer: string }>): Record<string, unknown>`
  - `buildArticleJsonLd(input: { title: string; description: string; url: string; publishedAt: string; authorName: string; publisherName: string }): Record<string, unknown>`
  - `buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>): Record<string, unknown>`
  - `buildSitemapEntries(siteUrl: string, routes: Array<{ path: string; lastModified?: string; changeFrequency?: "weekly" | "monthly" | "daily"; priority?: number }>): MetadataRoute.Sitemap`

- [ ] **Step 1: Write failing tests in `packages/seo/src/__tests__/seo.test.ts`**
  Assert:
  - `buildWhatsAppUrl` normalizes `0851-2800-4772` or `+62 851-2800-4772` to `6285128004772`, falls back cleanly when `phone` is `undefined` or empty (no `wa.me/undefined`), and properly `encodeURIComponent`-encodes `"API & Payment Gateway"`, `"BAB 1–3"`, and `"Full Mobile App + REST API"` inside the Indonesian free-consultation message.
  - `normalizeSiteUrl` strips trailing slashes and falls back when env is missing.
  - `buildPageMetadata` builds canonical `https://jurukode.id/jasa-pembuatan-website` without double slashes, sets `robots: { index: false, follow: false }` when `noIndex: true`, and includes `openGraph` with `locale: "id_ID"`.
  - `buildOfferCatalogJsonLd` outputs `@type: "OfferCatalog"` with `priceCurrency: "IDR"`.
  - `buildFaqJsonLd` outputs `@type: "FAQPage"` matching every Q&A pair.

- [ ] **Step 2: Run test to verify it fails**
  Run: `pnpm --filter @jurukode/seo test`
  Expected: FAIL because source modules do not exist yet.

- [ ] **Step 3: Implement `whatsapp.ts`, `metadata.ts`, `jsonld.ts`, `sitemap.ts`, and `index.ts`**
  Create `packages/seo/package.json` (`name: "@jurukode/seo"`, peer/dev deps `next`, `vitest`) and implement each helper cleanly with strict TypeScript types. Ensure `buildWhatsAppUrl` uses `6285100000000` placeholder fallback if `phone` is missing/blank and formats Indonesian templates cleanly (`"Halo JuruKode, saya ingin konsultasi gratis mengenai paket \"...\"."`).

- [ ] **Step 4: Run tests to verify they pass**
  Run: `pnpm --filter @jurukode/seo test`
  Expected: PASS (all assertions green).

- [ ] **Step 5: Commit**
  ```bash
  git add packages/seo
  git commit -m "feat(seo): add WhatsApp deep-link, metadata, JSON-LD, and sitemap helpers"
  ```

---

### Task 3: Build Shared MDX Blog Loader (`packages/content`)

**Files:**
- Create: `packages/content/package.json`
- Create: `packages/content/tsconfig.json`
- Create: `packages/content/vitest.config.ts`
- Create: `packages/content/src/types.ts`
- Create: `packages/content/src/blog.ts`
- Create: `packages/content/src/index.ts`
- Test: `packages/content/src/__tests__/blog.test.ts`

**Interfaces:**
- Produces:
  - `BlogPostFrontmatter`: `{ title: string; description: string; publishedAt: string; category: string; keywords: string[]; author: string; readingTime: string }`
  - `BlogPostSummary`: `BlogPostFrontmatter & { slug: string }`
  - `BlogPostDetail`: `BlogPostSummary & { content: string }`
  - `getAllBlogPosts(blogDir: string): Promise<BlogPostSummary[]>`
  - `getBlogPostBySlug(blogDir: string, slug: string): Promise<BlogPostDetail | null>`
  - `getBlogCategories(posts: BlogPostSummary[]): Array<{ name: string; count: number }>`

- [ ] **Step 1: Write failing tests in `packages/content/src/__tests__/blog.test.ts`**
  Using temporary fixture `.mdx` files in Vitest:
  - Assert `getAllBlogPosts` parses frontmatter via `gray-matter`, computes `readingTime` if omitted, and sorts newest `publishedAt` first.
  - Assert `getBlogPostBySlug` returns `null` (does not throw ENOENT) for an unknown slug like `"artikel-tidak-ada"` or path-traversal slug `"../secret"`.
  - Assert `getBlogCategories` aggregates exact category counts.

- [ ] **Step 2: Run test to verify it fails**
  Run: `pnpm --filter @jurukode/content test`
  Expected: FAIL because modules do not exist yet.

- [ ] **Step 3: Implement `@jurukode/content`**
  Install `gray-matter` and `next-mdx-remote` (if needed via `pnpm add` outside sandbox) and implement safe slug sanitization (`/^[a-z0-9-]+$/`), reading `.mdx` files from `blogDir`, and graceful `null` return on missing files.

- [ ] **Step 4: Run tests to verify they pass**
  Run: `pnpm --filter @jurukode/content test`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add packages/content
  git commit -m "feat(content): add typed MDX blog loader and category aggregator"
  ```

---

### Task 4: Build Shared UI, Reference Layout Sections & Framer Motion Components (`packages/ui`)

**Files:**
- Create: `packages/ui/package.json`
- Create: `packages/ui/tsconfig.json`
- Create: `packages/ui/vitest.config.ts`
- Create: `packages/ui/src/types.ts`
- Create: `packages/ui/src/components/MotionPrimitives.tsx`
- Create: `packages/ui/src/components/AnnouncementBar.tsx`
- Create: `packages/ui/src/components/BrandLogo.tsx`
- Create: `packages/ui/src/components/SiteHeader.tsx`
- Create: `packages/ui/src/components/SplitHero.tsx`
- Create: `packages/ui/src/components/ServicesExplorer.tsx`
- Create: `packages/ui/src/components/AboutBento.tsx`
- Create: `packages/ui/src/components/NumberedFeatureAccordion.tsx`
- Create: `packages/ui/src/components/ProcessBentoGrid.tsx`
- Create: `packages/ui/src/components/WhyChooseUsGrid.tsx`
- Create: `packages/ui/src/components/ShowcaseGrid.tsx`
- Create: `packages/ui/src/components/PricingSection.tsx`
- Create: `packages/ui/src/components/TestimonialGrid.tsx`
- Create: `packages/ui/src/components/FaqAccordion.tsx`
- Create: `packages/ui/src/components/WhatsAppConsultationSplit.tsx`
- Create: `packages/ui/src/components/ServicePageTemplate.tsx`
- Create: `packages/ui/src/components/FloatingWhatsAppButton.tsx`
- Create: `packages/ui/src/components/SiteFooter.tsx`
- Create: `packages/ui/src/components/JsonLdScript.tsx`
- Create: `packages/ui/src/index.ts`
- Test: `packages/ui/src/__tests__/pricing-and-nav.test.tsx`

**Interfaces:**
- Consumes: `@jurukode/seo` (`buildWhatsAppUrl`), `framer-motion` (`MotionConfig`, `motion`, `AnimatePresence`)
- Produces:
  - Types: `PricingPackage` (`id`, `name`, `category`, `price`, `priceFormatted`, `badge?: string`, `recommended?: boolean`, `features: string[]`), `NavLink`, `MegaMenuCard`, `ServiceExplorerItem`, `ExpandableFeatureRow`, `ProcessStepItem`, `ShowcaseItem`, `ServicePageConfig`, `FaqItem`, `TestimonialItem`
  - `BrandLogo({ variant }: { variant: "agency" | "joki" })` (renders distinct SVG marks + wordmarks: `"JuruKode"` vs `"JuruKode Joki"`)
  - `MotionProvider({ children })` (wraps app in `<MotionConfig reducedMotion="user">`)
  - Reference layout sections matching `gemini-code-1795682778449.html` / `2491f1b603b5f386ea3152d2dbd8dbb2.webp` cadence with Framer Motion transitions: `AnnouncementBar`, `SplitHero` (LCP `<h1>` immediately visible at `opacity: 1` on SSR), `ServicesExplorer`, `AboutBento`, `NumberedFeatureAccordion`, `ProcessBentoGrid`, `WhyChooseUsGrid`, `ShowcaseGrid` (2+3 asymmetric grid), `PricingSection` (with `layoutId` active category tab), `TestimonialGrid` (accent summary card + 2x2 grid), `FaqAccordion`, `WhatsAppConsultationSplit` (builds pre-filled `wa.me` redirect from Nama + Layanan + Catatan, zero backend), `SiteFooter` (dark `#0A0B0E` with giant full-width brand wordmark), `ServicePageTemplate`, `FloatingWhatsAppButton`, `JsonLdScript`

- [ ] **Step 1: Write failing tests in `packages/ui/src/__tests__/pricing-and-nav.test.tsx`**
  Assert with React Testing Library:
  - `BrandLogo` renders `"JuruKode"` without `"Joki"` for `variant="agency"`, and `"JuruKode"` + `"Joki"` badge/text with a distinct SVG title/label for `variant="joki"`.
  - `ServicesExplorer` & `NumberedFeatureAccordion` switch active service/row smoothly on click and update the displayed detail panel and CTA link.
  - `PricingSection` renders all packages in SSR initial view (`Semua Paket`, paginated `pageSize = 8`), displays `"Direkomendasikan"` badge, and builds a WhatsApp `href` containing the encoded package name on every CTA button.
  - Clicking page `2` or `3` in `Semua Paket` and then switching to a category tab with 2 packages **resets pagination to page 1** and displays those 2 packages instead of an empty grid.
  - `WhatsAppConsultationSplit` generates a valid encoded `https://wa.me/...` link reflecting selected service and user note without submitting any backend request.
  - `FaqAccordion` toggles answers via accessible `aria-expanded` button attributes.
  - `SiteFooter` renders the giant wordmark and shows Indonesian confirmation message on newsletter submit without calling external servers.

- [ ] **Step 2: Run test to verify it fails**
  Run: `pnpm --filter @jurukode/ui test`
  Expected: FAIL because components do not exist yet.

- [ ] **Step 3: Implement `@jurukode/ui` components**
  Implement the `Plus Jakarta Sans` editorial layout grammar (`#FFFFFF`, `#F3F4F6`, `#145CF2` Royal Blue for `agency` vs distinct deep teal/indigo accent for `joki`, dark `#0A0B0E` footer with oversized brand wordmark) powered by Framer Motion (`whileInView` GPU reveals below the fold, `layoutId` tab pills, `AnimatePresence` accordions/switchers, `MotionConfig reducedMotion="user"`, LCP-safe Hero `opacity: 1`). Ensure `PricingSection` resets `currentPage` to `1` when changing category tabs.

- [ ] **Step 4: Run tests to verify they pass**
  Run: `pnpm --filter @jurukode/ui test`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add packages/ui
  git commit -m "feat(ui): add reference layout sections, framer-motion primitives, distinct logos, and pricing grid"
  ```

---

### Task 5: Build `apps/agency` (`jurukode.id` — JuruKode Technology)

**Files:**
- Create: `apps/agency/package.json`
- Create: `apps/agency/next.config.ts`
- Create: `apps/agency/tsconfig.json`
- Create: `apps/agency/tailwind.config.ts`
- Create: `apps/agency/vitest.config.ts`
- Create: `apps/agency/src/data/site.ts`
- Create: `apps/agency/src/data/pricing.ts` (all 7 categories, exact 17 packages)
- Create: `apps/agency/src/data/services.ts` (6 B2B services + metrics + FAQs + deliverables)
- Create: `apps/agency/src/data/portfolio.ts`
- Create: `apps/agency/src/data/testimonials.ts`
- Create: `apps/agency/src/components/ServiceInteractiveDemos.tsx` (Landing/Dashboard/Sistem Info tabs, ERP 1–6 stepper, AI retrain simulation, IoT/Payment preview, Clean Code `Sebelum`/`Sesudah` toggle)
- Create: `apps/agency/src/app/layout.tsx`
- Create: `apps/agency/src/app/globals.css`
- Create: `apps/agency/src/app/page.tsx`
- Create: `apps/agency/src/app/harga/page.tsx`
- Create: `apps/agency/src/app/jasa-pembuatan-website/page.tsx`
- Create: `apps/agency/src/app/jasa-pembuatan-erp/page.tsx`
- Create: `apps/agency/src/app/jasa-pembuatan-aplikasi/page.tsx`
- Create: `apps/agency/src/app/jasa-ai/page.tsx`
- Create: `apps/agency/src/app/services/ui-ux-design/page.tsx`
- Create: `apps/agency/src/app/jasa-integrasi-payment-gateway/page.tsx`
- Create: `apps/agency/src/app/portfolio/page.tsx`
- Create: `apps/agency/src/app/testimonials/page.tsx`
- Create: `apps/agency/src/app/about/page.tsx`
- Create: `apps/agency/src/app/blog/page.tsx`
- Create: `apps/agency/src/app/blog/[slug]/page.tsx`
- Create: `apps/agency/src/app/privacy/page.tsx`
- Create: `apps/agency/src/app/terms/page.tsx`
- Create: `apps/agency/src/app/sitemap.ts`
- Create: `apps/agency/src/app/robots.ts`
- Create: `apps/agency/src/app/opengraph-image.tsx`
- Create: `apps/agency/content/blog/panduan-memilih-website-umkm-vs-custom-app.mdx`
- Create: `apps/agency/content/blog/integrasi-payment-gateway-qris-va-bisnis.mdx`
- Test: `apps/agency/src/__tests__/agency.test.ts`

**Interfaces:**
- Consumes: `@jurukode/ui`, `@jurukode/seo`, `@jurukode/content`, `@jurukode/config`
- Produces: Standalone Next.js app serving `jurukode.id` with `301` redirects in `next.config.ts` (`/pricing` → `/harga`, `/services/website-development` → `/jasa-pembuatan-website`, `/services/mobile-development` → `/jasa-pembuatan-aplikasi`, `/services/ai-automation` → `/jasa-ai`, `/jasa-desain-ui-ux` → `/services/ui-ux-design`).

- [ ] **Step 1: Write failing tests in `apps/agency/src/__tests__/agency.test.ts`**
  Assert:
  - `AGENCY_PACKAGES` has exact length `17` across all `7` spec categories with exact `"Mulai dari"` prices (`1000000` min to `15000000` max).
  - **Strict Isolation Guard:** Recursively serialize `AGENCY_SITE_CONFIG`, `AGENCY_PACKAGES`, `AGENCY_SERVICES`, `AGENCY_PORTFOLIO`, and `AGENCY_TESTIMONIALS`, and assert `/joki|mahasiswa|skripsi/i.test(...) === false`.
  - `next.config.ts` `redirects()` returns `permanent: true` (`301`) for `/pricing` → `/harga` and `/services/website-development` → `/jasa-pembuatan-website`.
  - `sitemap()` includes `/`, `/harga`, all 6 service routes, `/portfolio`, `/about`, `/blog`, and both starter MDX slugs without `/pricing` duplicate.

- [ ] **Step 2: Run test to verify it fails**
  Run: `pnpm --filter @jurukode/agency test`
  Expected: FAIL because `apps/agency` data and config files do not exist yet.

- [ ] **Step 3: Scaffold `apps/agency` data, redirects, interactive demos, MDX posts, and all App Router pages**
  Configure `Plus Jakarta Sans` (`next/font/google`) + `MotionProvider` in `layout.tsx`, implement all 17 B2B packages, 6 service configs, interactive demos (`ServiceInteractiveDemos.tsx`), homepage matching the `gemini-code-1795682778449.html` / `2491f1b603b5f386ea3152d2dbd8dbb2.webp` section cadence (`AnnouncementBar`, `SplitHero`, `ServicesExplorer`, `AboutBento`, `NumberedFeatureAccordion`, `ProcessBentoGrid`, `WhyChooseUsGrid`, `ShowcaseGrid`, `PricingSection`, `TestimonialGrid`, `FaqAccordion`, `WhatsAppConsultationSplit`, `SiteFooter`), `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, JSON-LD scripts per route, `notFound()` handling in `/blog/[slug]`, and 2 B2B MDX SEO articles.

- [ ] **Step 4: Run tests and Next.js build for `apps/agency`**
  Run: `pnpm --filter @jurukode/agency test && pnpm --filter @jurukode/agency build`
  Expected: All unit/isolation tests PASS and `next build` succeeds with zero TypeScript/build errors.

- [ ] **Step 5: Commit**
  ```bash
  git add apps/agency
  git commit -m "feat(agency): build jurukode.id B2B landing page, 17 packages, SEO routes, and MDX blog"
  ```

---

### Task 6: Build `apps/joki` (`joki.jurukode.id` — JuruKode Joki)

**Files:**
- Create: `apps/joki/package.json`
- Create: `apps/joki/next.config.ts`
- Create: `apps/joki/tsconfig.json`
- Create: `apps/joki/tailwind.config.ts`
- Create: `apps/joki/vitest.config.ts`
- Create: `apps/joki/src/data/site.ts`
- Create: `apps/joki/src/data/pricing.ts` (all 10 categories + 4 general packages = exact 44 packages)
- Create: `apps/joki/src/data/services.ts` (all 11 joki service pages + deliverables + FAQs)
- Create: `apps/joki/src/data/portfolio.ts`
- Create: `apps/joki/src/data/testimonials.ts`
- Create: `apps/joki/src/app/layout.tsx`
- Create: `apps/joki/src/app/globals.css`
- Create: `apps/joki/src/app/page.tsx`
- Create: `apps/joki/src/app/harga/page.tsx`
- Create: `apps/joki/src/app/joki-web/page.tsx`
- Create: `apps/joki/src/app/joki-aplikasi/page.tsx`
- Create: `apps/joki/src/app/joki-iot/page.tsx`
- Create: `apps/joki/src/app/skripsi/page.tsx`
- Create: `apps/joki/src/app/joki-machine-learning/page.tsx`
- Create: `apps/joki/src/app/joki-tugas-it/page.tsx`
- Create: `apps/joki/src/app/joki-coding/page.tsx`
- Create: `apps/joki/src/app/joki-ui-ux/page.tsx`
- Create: `apps/joki/src/app/joki-diagram-sistem/page.tsx`
- Create: `apps/joki/src/app/joki-database-be/page.tsx`
- Create: `apps/joki/src/app/setup-domain-hosting/page.tsx`
- Create: `apps/joki/src/app/portfolio/page.tsx`
- Create: `apps/joki/src/app/testimonials/page.tsx`
- Create: `apps/joki/src/app/blog/page.tsx`
- Create: `apps/joki/src/app/blog/[slug]/page.tsx`
- Create: `apps/joki/src/app/privacy/page.tsx`
- Create: `apps/joki/src/app/terms/page.tsx`
- Create: `apps/joki/src/app/sitemap.ts`
- Create: `apps/joki/src/app/robots.ts`
- Create: `apps/joki/src/app/opengraph-image.tsx`
- Create: `apps/joki/content/blog/panduan-memilih-stack-aplikasi-skripsi-it.mdx`
- Create: `apps/joki/content/blog/persiapan-sidang-skripsi-demo-aplikasi-lancar.mdx`
- Test: `apps/joki/src/__tests__/joki.test.ts`

**Interfaces:**
- Consumes: `@jurukode/ui`, `@jurukode/seo`, `@jurukode/content`, `@jurukode/config`
- Produces: Standalone Next.js app serving `joki.jurukode.id` with `301` redirect (`/pricing` → `/harga`) and `JuruKode Joki` distinct logo/theme.

- [ ] **Step 1: Write failing tests in `apps/joki/src/__tests__/joki.test.ts`**
  Assert:
  - `JOKI_PACKAGES` has exact length `44` (`Website & Web App`: 4, `Skripsi & TA IT`: 8, `Aplikasi Mobile`: 4, `AI & Machine Learning`: 4, `IoT & Hardware`: 4, `Desain UI/UX`: 4, `Coding & Tugas IT`: 3, `Database & Backend`: 3, `Diagram & Sistem`: 3, `Setup Domain & Hosting`: 3, `Paket Umum`: 4) with min price `10000` and max price `3600000`.
  - `JOKI_SERVICES` covers all 11 slug keys matching the `Layanan` dropdown (`joki-web`, `joki-aplikasi`, `joki-iot`, `skripsi`, `joki-machine-learning`, `joki-tugas-it`, `joki-coding`, `joki-ui-ux`, `joki-diagram-sistem`, `joki-database-be`, `setup-domain-hosting`).
  - `next.config.ts` `redirects()` sets `permanent: true` (`301`) for `/pricing` → `/harga`.
  - `sitemap()` includes `/`, `/harga`, all 11 service routes, and both starter MDX slugs.

- [ ] **Step 2: Run test to verify it fails**
  Run: `pnpm --filter @jurukode/joki test`
  Expected: FAIL because `apps/joki` files do not exist yet.

- [ ] **Step 3: Scaffold `apps/joki` data, 11 service routes, `/harga`, MDX posts, and SEO endpoints**
  Configure `Plus Jakarta Sans` (`next/font/google`) + `MotionProvider` + distinct `joki` accent palette in `layout.tsx`, implement all 44 packages, 11 service configs, homepage matching the reference editorial section cadence with `variant="joki"` header/footer, distinct `JuruKode Joki` logo, `WhatsAppConsultationSplit`, one-way footer link to `https://jurukode.id`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `notFound()` in `/blog/[slug]`, and 2 student/skripsi MDX SEO articles.

- [ ] **Step 4: Run tests and Next.js build for `apps/joki`**
  Run: `pnpm --filter @jurukode/joki test && pnpm --filter @jurukode/joki build`
  Expected: All unit tests PASS and `next build` succeeds with zero TypeScript/build errors.

- [ ] **Step 5: Commit**
  ```bash
  git add apps/joki
  git commit -m "feat(joki): build joki.jurukode.id storefront, 44 packages, 11 SEO pages, and MDX blog"
  ```

---

### Task 7: End-to-End Monorepo Verification & SEO Output Audit

**Files:**
- Modify: `README.md` (create root documentation with env setup, dev, test, build, and dual-subdomain deployment steps)

**Interfaces:**
- Verifies all workspace packages and both Next.js apps end-to-end.

- [ ] **Step 1: Add root `README.md`**
  Document local commands (`pnpm install`, `pnpm dev`, `pnpm test`, `pnpm build`), required env vars (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WA_NUMBER`, `NEXT_PUBLIC_EMAIL`), how to swap placeholder portfolio/testimonials/team data, and how to add MDX blog articles.

- [ ] **Step 2: Run full monorepo test, typecheck, and build suite**
  Run: `pnpm test && pnpm typecheck && pnpm build`
  Expected: Exit code 0 across `@jurukode/seo`, `@jurukode/content`, `@jurukode/ui`, `@jurukode/agency`, and `@jurukode/joki`.

- [ ] **Step 3: Inspect generated HTML & SEO outputs from `.next/server/app`**
  Verify built HTML for `apps/agency/.next/server/app/index.html` and `apps/joki/.next/server/app/index.html` contains `<html lang="id">`, a single `<h1>`, `rel="canonical"`, `application/ld+json`, pre-rendered service/pricing text, WhatsApp `wa.me` links, and zero `"joki"` tokens in `apps/agency` HTML.

- [ ] **Step 4: Commit**
  ```bash
  git add README.md
  git commit -m "docs: add monorepo setup and dual-subdomain deployment guide"
  ```
