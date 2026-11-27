# JuruKode Platform

Monorepo for the **JuruKode** dual-brand web platform, built as two independent Next.js App Router applications backed by shared UI, SEO, content, and configuration packages:

- **`apps/agency` (`@jurukode/agency`)** — **`jurukode.id`**: B2B software agency storefront targeting UMKM, corporations, agencies, and government institutions (custom websites, ERP/CRM, mobile apps, UI/UX, AI automation, and API/payment gateway integration). Kept strictly separate from student/joki keywords for clean B2B search positioning.
- **`apps/joki` (`@jurukode/joki`)** — **`joki.jurukode.id`**: Student & IT project assistance storefront (44 transparent packages starting from Rp 10.000 across web, mobile, IoT, machine learning, coding tasks, UI/UX, UML/system diagrams, hosting setup, and IT thesis mentoring).

## Workspace Structure

```text
apps/
  agency/                 # @jurukode/agency (jurukode.id)
    app/                  # Next.js App Router pages, robots.ts, sitemap.ts, opengraph-image.tsx
    content/blog/         # Agency SEO MDX articles
    data/                 # site.ts, services.ts, pricing.ts, portfolio.ts, testimonials.ts
  joki/                   # @jurukode/joki (joki.jurukode.id)
    app/                  # Next.js App Router pages, robots.ts, sitemap.ts, opengraph-image.tsx
    content/blog/         # Joki SEO MDX articles
    data/                 # site.ts, services.ts, pricing.ts, portfolio.ts, testimonials.ts
packages/
  config/                 # @jurukode/config — shared tsconfig, theme.css, vitest.base.ts
  content/                # @jurukode/content — gray-matter MDX blog loader & reading-time estimator
  seo/                    # @jurukode/seo — metadata, canonical URL, JSON-LD, sitemap & wa.me builders
  ui/                     # @jurukode/ui — shared section, navigation, pricing & schema components
```

## Local Setup & Commands

### Prerequisites

- **Node.js** 20+
- **pnpm** (`packageManager`: `pnpm@11.5.2`)

### Install Dependencies

```bash
pnpm install
```

### Root Monorepo Scripts

Defined in root `package.json`:

| Command | Description |
| --- | --- |
| `pnpm dev` | Run `dev` across all workspace packages/apps in parallel (`pnpm -r --parallel --if-present dev`) |
| `pnpm build` | Build all workspace apps (`pnpm -r --if-present build`) |
| `pnpm test` | Run all Vitest suites across packages and apps (`pnpm -r --if-present test`) |
| `pnpm typecheck` | Run TypeScript checks across packages and apps (`pnpm -r --if-present typecheck`) |
| `pnpm lint` | Run ESLint across workspace apps (`pnpm -r --if-present lint`) |

### Per-App Commands

Target a specific app with `pnpm --filter`:

```bash
# Agency (jurukode.id)
pnpm --filter @jurukode/agency dev
pnpm --filter @jurukode/agency build
pnpm --filter @jurukode/agency start
pnpm --filter @jurukode/agency typecheck
pnpm --filter @jurukode/agency lint
pnpm --filter @jurukode/agency test

# Joki (joki.jurukode.id)
pnpm --filter @jurukode/joki dev
pnpm --filter @jurukode/joki build
pnpm --filter @jurukode/joki start
pnpm --filter @jurukode/joki typecheck
pnpm --filter @jurukode/joki lint
pnpm --filter @jurukode/joki test
```

## Environment Variables

Copy `.env.example` to `.env.local` inside the relevant app (`apps/agency/.env.local` or `apps/joki/.env.local`) or configure them in your deployment provider.

Base variables in `.env.example`:

```dotenv
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WA_NUMBER=
NEXT_PUBLIC_EMAIL=
```

### Variable Resolution Per App

| Variable | Used By | Fallback / Behavior |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `apps/agency`, `apps/joki` | Canonical base URL used for metadata, `robots.txt`, `sitemap.xml`, and JSON-LD. Defaults to `https://jurukode.id` (`agency`) and `https://joki.jurukode.id` (`joki`). |
| `NEXT_PUBLIC_AGENCY_URL` | `apps/agency` | Optional app-specific URL override; takes precedence over `NEXT_PUBLIC_SITE_URL` in `apps/agency/data/site.ts`. |
| `NEXT_PUBLIC_JOKI_URL` | `apps/joki` | Optional app-specific URL override; takes precedence over `NEXT_PUBLIC_SITE_URL` in `apps/joki/data/site.ts`. |
| `NEXT_PUBLIC_WA_NUMBER` | `apps/agency`, `apps/joki` | WhatsApp consultation number. Normalized by `normalizeIndonesianPhone` to `62`-prefixed digits; falls back to `6285100000000` if empty or invalid. |
| `NEXT_PUBLIC_JOKI_WA_NUMBER` | `apps/joki` | Optional app-specific WhatsApp override; takes precedence over `NEXT_PUBLIC_WA_NUMBER` in `apps/joki/data/site.ts`. |
| `NEXT_PUBLIC_EMAIL` | `apps/agency`, `apps/joki` | Contact email address. Defaults to `halo@jurukode.id` (`agency`) and `joki@jurukode.id` (`joki`). |
| `NEXT_PUBLIC_JOKI_EMAIL` | `apps/joki` | Optional app-specific email override; takes precedence over `NEXT_PUBLIC_EMAIL` in `apps/joki/data/site.ts`. |

## Replacing Placeholder Data

Structured content and placeholder entries live in `apps/agency/data/` and `apps/joki/data/`:

- **Portfolio & Case Studies:** Edit `AGENCY_PORTFOLIO` in `apps/agency/data/portfolio.ts` and `JOKI_PORTFOLIO` in `apps/joki/data/portfolio.ts` (and matching dropdown summaries in `portfolioMenu` inside `apps/*/data/site.ts`).
- **Testimonials:** Edit `AGENCY_TESTIMONIALS` / `AGENCY_TESTIMONIALS_SUMMARY` in `apps/agency/data/testimonials.ts` and `JOKI_TESTIMONIALS` / `JOKI_TESTIMONIALS_SUMMARY` in `apps/joki/data/testimonials.ts`.
- **Services & Pricing Packages:** Edit `AGENCY_SERVICES` (`apps/agency/data/services.ts`), `AGENCY_PACKAGES` (`apps/agency/data/pricing.ts`), `JOKI_SERVICES` (`apps/joki/data/services.ts`), and `JOKI_PACKAGES` (`apps/joki/data/pricing.ts`).
- **Contact, Social & Legal Metadata:** Edit `AGENCY_SITE_CONFIG` in `apps/agency/data/site.ts` and `JOKI_SITE_CONFIG` in `apps/joki/data/site.ts` (`brandName`, `legalName`, `address`, `operatingHours`, `socials`, `newsletter`, and contact helpers). Legal terms and privacy copy are rendered from `apps/*/app/privacy/page.tsx` and `apps/*/app/terms/page.tsx`, which dynamically consume each app's site URL and email helpers.
- **Team / Squads:** Edit `TEAM_SQUADS` in `apps/agency/app/about/page.tsx` to update engineering squad descriptions or team details.

## Adding SEO MDX Blog Articles

Both apps load `.mdx` articles from their respective `content/blog/` directories using `@jurukode/content`:

- Agency blog directory: `apps/agency/content/blog/`
- Joki blog directory: `apps/joki/content/blog/`

1. Create a file named `<slug>.mdx` using lowercase letters, numbers, and hyphens only (`/^[a-z0-9-]+$/`).
2. Add YAML frontmatter matching `BlogPostFrontmatter` (`packages/content/src/types.ts`):

```mdx
---
title: "Judul Artikel SEO"
description: "Ringkasan meta description 140–160 karakter untuk hasil pencarian."
publishedAt: "2026-11-27"
category: "Kategori Artikel"
keywords:
  - kata kunci utama
  - kata kunci turunan
author: "Tim Engineering JuruKode"
---

Konten artikel dalam format Markdown / MDX...
```

> `readingTime` is optional; if omitted, `@jurukode/content` automatically computes it in Indonesian (`N menit baca` at ~200 words/minute). New `.mdx` files are automatically included in `/blog`, `/blog/[slug]`, and `sitemap.xml` at build time.

## Dual-Subdomain Deployment Notes

`apps/agency` and `apps/joki` are designed to run as **two independent Next.js deployments** sharing the workspace packages (`transpilePackages: ["@jurukode/ui", "@jurukode/seo", "@jurukode/content"]`):

1. **Agency Deployment (`jurukode.id`)**
   - Root/package filter: `@jurukode/agency` (`apps/agency`)
   - Set `NEXT_PUBLIC_SITE_URL=https://jurukode.id` (or `NEXT_PUBLIC_AGENCY_URL=https://jurukode.id`)
   - Set `NEXT_PUBLIC_WA_NUMBER` and `NEXT_PUBLIC_EMAIL=halo@jurukode.id`
2. **Joki Deployment (`joki.jurukode.id`)**
   - Root/package filter: `@jurukode/joki` (`apps/joki`)
   - Set `NEXT_PUBLIC_SITE_URL=https://joki.jurukode.id` (or `NEXT_PUBLIC_JOKI_URL=https://joki.jurukode.id`)
   - Set `NEXT_PUBLIC_WA_NUMBER` (or `NEXT_PUBLIC_JOKI_WA_NUMBER`) and `NEXT_PUBLIC_EMAIL` (or `NEXT_PUBLIC_JOKI_EMAIL=joki@jurukode.id`)

Deploying them as separate projects ensures independent scaling, isolated `robots.txt` / `sitemap.xml` / canonical URLs per host, and strict keyword separation between the B2B agency domain and the student storefront subdomain.
