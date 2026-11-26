# JuruKode Platform — Dual-Subdomain Agency & Joki IT Design Document

**Date:** 2026-11-26
**Status:** Approved by Partner
**Primary Brand:** JuruKode (`jurukode.id` & `joki.jurukode.id`, distinct brand logos per segment)

---

## 1. Intent and the Why

A team of developers is launching an IT freelance/agency platform targeting two distinct Indonesian market segments with one shared engineering team:

1. **UMKM & Business Clients (`jurukode.id` — JuruKode Technology):** Businesses looking for company profiles, e-commerce sites, ERP/CRM systems, mobile apps, AI automation, UI/UX design, payment gateway integration, and cloud maintenance (ticket size Rp 1,000,000 – Rp 15,000,000).
2. **University Students (`joki.jurukode.id` — JuruKode Joki):** Students seeking fast, affordable coding help, practicum assignments, final-year thesis/skripsi systems, machine learning/IoT prototypes, diagrams, and hosting setup (ticket size Rp 10,000 – Rp 3,600,000).

**Why two subdomains from day 1:**
- Keeps B2B trust intact: SMEs and corporate buyers never see Rp 10,000 bug-fix or "joki tugas" packages alongside Rp 10–15M enterprise packages.
- Mirrors a proven Indonesian funnel (observed on `bilcode.id` / `joki.bilcode.id` and their split TikTok channels): high-volume student/joki social content drives awareness to `joki.jurukode.id`, while `jurukode.id` converts higher-ticket business leads.
- Avoids future domain/URL migration overhead by establishing separate subdomain identities immediately.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **High Organic SEO:** Rank strongly on Google Indonesia for high-intent B2B keywords (*jasa pembuatan website*, *jasa pembuatan aplikasi*, *software house UMKM*, *integrasi payment gateway*) on `jurukode.id` and student keywords (*joki IT*, *joki tugas coding*, *jasa pembuatan aplikasi skripsi*, *joki machine learning/IoT*) on `joki.jurukode.id`.
- **Pricelist & Menu Parity with Reference:** Match the transparent, filterable category-tab pricelist and service-page depth of the reference model (17 business packages across 7 categories; 44 joki packages across 10+1 categories).
- **Zero-Friction WhatsApp Conversion:** Both JuruKode websites have **no built-in payment gateway or checkout system**. Every CTA (Hero, Floating WA button, service pages, and every package card) redirects directly to WhatsApp (`https://wa.me/...`) with a pre-filled free consultation / package inquiry chat template.
- **Maintainable Single Engineering Codebase:** Built with React + TSX + Next.js App Router so the founding team can maintain both sites and publish SEO articles directly in code/MDX without duplicating UI logic.

### Non-Goals (Phase 1)
- Any in-app checkout, payment gateway processing, or online transaction flow on JuruKode's own websites (note: *API & Payment Gateway* listed under `jurukode.id` services is a **service JuruKode builds for clients**, not a checkout on this site), and no user authentication/order-tracking dashboards.
- Database-backed admin CMS panel (content and pricing live in structured TypeScript modules + MDX files in Phase 1; CMS can be added later if non-technical editors join).
- Live third-party analytics integrations or real customer chat screenshots beyond structured placeholder/template slots ready for the team's own assets.

### Anti-Goals (Failure Conditions)
- **Client-side-only rendering (Vite SPA):** Any route depending on client JS to render headings, service copy, or pricing fails the core SEO goal.
- **Mixed B2B/Joki branding, links, or cannibalized SEO:** Exposing Rp 10k homework packages, "joki tugas" copy, `JuruKode Joki` links, or `Mahasiswa` portfolio items on `jurukode.id`, or duplicating identical SEO copy across both subdomains.
- **Drifted UI components:** Copying and pasting components between two unrelated repos instead of sharing a typed UI/SEO core.

---

## 3. Constraints & Decided Calls

- **Brand Identity & Distinct Logos:** `JuruKode` (`jurukode.id` using the `JuruKode` / `JuruKode Technology` logo, and `joki.jurukode.id` using a distinct `JuruKode Joki` logo variant). *Note: Domain registrar availability for `jurukode.id` must be verified by the team before purchase.*
- **Strict Segment Isolation:** `jurukode.id` stays 100% focused on UMKM & business clients (zero "joki" or "mahasiswa" links/copy in nav, portfolio, footer, or blog). Cross-linking is strictly one-way (`joki.jurukode.id` footer may link up to `jurukode.id`).
- **Tech Stack:** Next.js (App Router, React TSX), TypeScript, Tailwind CSS, MDX for SEO blog content, orchestrated in a pnpm/Turborepo monorepo.
- **Deployment Target `[Our call]`:** Two independent Next.js deployments from one monorepo (e.g., two Vercel projects or two containers behind Nginx/Cloudflare), mapped to `jurukode.id` and `joki.jurukode.id`.
- **Contact & Order Channel (WhatsApp-Only Free Consultation):** No payment gateway on either site. All conversion buttons redirect to WhatsApp deep links (`https://wa.me/<number>?text=...`) with pre-filled Indonesian chat templates (e.g., `"Halo JuruKode, saya ingin konsultasi gratis terkait paket..."` / `"Halo JuruKode Joki, saya mau konsultasi gratis untuk..."`) driven by environment variables (`NEXT_PUBLIC_WA_NUMBER`, `NEXT_PUBLIC_EMAIL`).
- **Placeholder Brand Assets `[Our call]`:** Portfolio items, testimonials, team members, and office/legal contact details ship as cleanly typed data files with realistic JuruKode placeholders/empty-safe fallbacks so the founders can swap in their real info without touching JSX.
- **Language:** Indonesian (`lang="id"`) across all UI copy, metadata, URLs, and blog structure.

---

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Status |
|---|---|---|---|
| **1. Monorepo Next.js App Router + Tailwind + MDX** | `pnpm` workspace / Turborepo with `apps/agency` (`jurukode.id`) and `apps/joki` (`joki.jurukode.id`) sharing `packages/ui`, `packages/seo`, and `packages/data` schemas. Static/ISR rendering per route. | Slightly more initial monorepo setup and larger client JS than pure Astro, but 100% React TSX (team's strength), mature SEO APIs (Metadata, `sitemap.ts`, `robots.ts`, dynamic OG), and seamless future path to order portals. | **Selected** |
| **2. Monorepo Astro + React TSX Islands** | Astro handles static HTML pages/MDX blogs with React islands for interactive pricing filters and service demos. | Near-zero JS and instant Lighthouse 100, but MPA architecture makes future interactive dashboards/auth less cohesive than Next.js. | Rejected |
| **3. TanStack Start Fullstack (SSR)** | Two apps built with TanStack Start + TanStack Router deployed via SSR. | Great TSX ergonomics, but younger ecosystem for static SEO pipelines (MDX blogs, automatic per-slug SSG/ISR, OG generation) requires building more plumbing manually. | Rejected |
| **Dropped: Vite SPA / WordPress** | Client-side React SPA or PHP/WordPress. | Vite SPA harms crawlability/LCP; WordPress discards the team's React TSX fluency. | Dropped |

---

## 5. Architecture & Workspace Layout

```text
jurukode-platform/
├── apps/
│   ├── agency/          # jurukode.id — JuruKode Technology (UMKM & Business)
│   └── joki/            # joki.jurukode.id — JuruKode Joki (Mahasiswa & Skripsi IT)
├── packages/
│   ├── ui/              # Shared TSX components (Navbar, Footer, PricingGrid, Tabs, FAQ, DemoShell, FloatingWA)
│   ├── seo/             # Shared JSON-LD builders, canonical/OG metadata helpers, sitemap helpers
│   └── config/          # Shared Tailwind preset, TypeScript config, ESLint config
├── package.json         # pnpm workspaces + Turborepo scripts
└── turbo.json
```

### Shared vs. App-Specific Responsibilities
- **`packages/ui`:** Parameterized design components (`SiteHeader`, `MegaMenu`, `PricingSection` with category filter tabs + pagination, `ServiceHero`, `ProcessTimeline`, `FaqAccordion`, `TestimonialGrid`, `BlogCard`, `FloatingWhatsAppButton`, `SiteFooter`) accepting theme tokens (`agency` vs `joki`) and structured data props.
- **`packages/seo`:** Typed helpers generating `Metadata` (title template, description, canonical URL, OpenGraph, Twitter card) and `application/ld+json` blocks (`Organization`, `ProfessionalService` / `Service`, `Offer`, `FAQPage`, `BreadcrumbList`, `Article`).
- **`apps/agency` & `apps/joki`:** Own their respective routes, brand themes (visual accent differentiation while sharing design grammar), service copy, pricing catalogs, interactive demos, and `content/blog/*.mdx` directories.

---

## 6. Site Structure, Menus, & Content Scope

### A. `apps/agency` (`jurukode.id` — JuruKode Technology)

#### Navigation & Segment Isolation
- **Header:** Dedicated `JuruKode` B2B Logo (`/`), `Tentang` (`/about`), `Layanan` mega-menu (4 main business service cards: `Pengembangan Website`, `Pengembangan Aplikasi Mobile`, `Machine Learning & AI`, `Desain UI/UX` + quick links to `ERP & Sistem Bisnis` and `API & Payment Gateway` + `Lihat Semua Testimoni →`), `Portofolio` mega-menu (4 featured client cards + B2B-only segment labels `Semua Klien`, `Pemerintah`, `Korporasi`, `Agensi`, `UMKM` + `/portfolio`), `Harga` (`/harga`), `Blog` (`/blog`), CTA `Chat Sekarang` (WhatsApp). *(No `JuruKode Joki` or `Mahasiswa` references anywhere on `jurukode.id`.)*
- **Floating CTA:** `Chat Admin WA` (bottom-right).
- **Footer:** `Layanan` links (`/jasa-pembuatan-website`, `/jasa-pembuatan-aplikasi`, `/services/ui-ux-design`, `/jasa-ai`, `/jasa-pembuatan-erp`, `/jasa-integrasi-payment-gateway`), `Tentang` links (`/about`, `/portfolio`, `/testimonials`, `/blog`), Newsletter UI `[Our call: static/UI stub or Formspree-ready hook in Phase 1]`, contact info (`WhatsApp`, `email`, address), B2B social icons (`@jurukode.id`), `/privacy`, `/terms`.

#### Routes & Keyword-Targeted SEO Pages
- `/` — Landing page: Hero (`Bangun Sistem & Kembangkan Bisnis`), 5 interactive service preview cards (`Website & Web App`, `ERP/CRM`, `Aplikasi Mobile`, `AI & Automasi`, `API, Cloud & Integrasi`), 5-step process (`01 Kirim detail` → `05 Pelunasan`), Value props (with `Sebelum` / `Sesudah` clean-code toggle), 6 featured portfolio cards, top 4 pricing cards + link to `/harga`, testimonials, team structure, FAQ, bottom CTA.
- `/harga` & `/pricing` `[Our call: /pricing redirects permanently 301 to /harga to avoid duplicate SEO content]` — Full 17 packages across 7 category tabs + `Semua Paket` (paginated 8 per page).
- **Dedicated SEO Service Pages:**
  - `/jasa-pembuatan-website` (and `/services/website-development` redirecting or canonicalized cleanly `[Our call: canonical single URL per topic, 301 redirect alias routes so Google never sees duplicate pages]`)
  - `/jasa-pembuatan-erp`
  - `/jasa-pembuatan-aplikasi` (`/services/mobile-development` alias)
  - `/jasa-ai` (`/services/ai-automation` alias)
  - `/services/ui-ux-design` (`/jasa-desain-ui-ux` alias)
  - `/jasa-integrasi-payment-gateway`
  - Each service page includes: Hero + `#harga` anchor, 3 highlight metrics, interactive UI demo + deliverables, `Masalah Anda, solusi kami`, scope list, comparison/value section, pre-filtered pricing widget, testimonials, service-specific FAQ (with `FAQPage` schema).
- `/portfolio`, `/testimonials`, `/about`, `/blog`, `/blog/[slug]`, `/privacy`, `/terms`.

#### Pricing Catalog (7 Categories, 17 Packages — `"Mulai dari"`)
1. **Website & Company Profile (4):** Paket Starter Website (`Rp 2.000.000`), Paket Business Website (`Rp 3.500.000`, `Direkomendasikan`), Website Katalog B2B & Company Profile (`Rp 2.500.000`), E-Commerce Custom & Payment Gateway (`Rp 5.000.000`, `Direkomendasikan`).
2. **Sistem Informasi & ERP (4):** Paket Web Application (`Rp 10.000.000`), Paket Custom System / Enterprise (`Rp 15.000.000`), Sistem Informasi & Dashboard Operasional (`Rp 5.000.000`, `Direkomendasikan`), Custom ERP & CRM Enterprise (`Rp 12.000.000`).
3. **Aplikasi Mobile (2):** Aplikasi Mobile Bisnis Android (`Rp 8.000.000`, `Direkomendasikan`), Cross-Platform Mobile Android & iOS (`Rp 14.000.000`).
4. **AI & Automasi Bisnis (2):** AI Chatbot & Knowledge Assistant (`Rp 6.000.000`, `Direkomendasikan`), Custom Machine Learning & Vision API (`Rp 9.500.000`).
5. **Desain UI/UX Produk (2):** Desain UI/UX Landing & Company Profile (`Rp 2.000.000`), Product UI/UX & Design System (`Rp 4.500.000`, `Direkomendasikan`).
6. **API & Payment Gateway (2):** Integrasi Payment Gateway & Webhook (`Rp 3.500.000`, `Direkomendasikan`), Custom REST API & Backend Scalable (`Rp 5.500.000`).
7. **Cloud & Maintenance (1):** Maintenance Website & Cloud VPS (`Rp 1.000.000`, `Direkomendasikan`).

---

### B. `apps/joki` (`joki.jurukode.id` — JuruKode Joki)

#### Navigation & Cross-Links
- **Header:** Dedicated `JuruKode Joki` Logo (`/`), `Layanan` dropdown (4 featured cards: `Joki Website`, `Joki Aplikasi Mobile`, `Joki IoT`, `Joki Skripsi IT`; + 7 `Layanan Lainnya` links; + `Konsultasi Gratis →`), `Portfolio` (`/portfolio`), `Testimoni` (`/testimonials`), `Harga` (`/harga`), `Blog` (`/blog`), CTA `Konsultasi Gratis` (WhatsApp).
- **Footer:** Service links, one-way ecosystem attribution (`Situs oleh JuruKode` → `https://jurukode.id`), contact & student social links (`@jurukodejoki`).

#### Routes & Keyword-Targeted SEO Pages
- `/` — Landing page focused on students & academic IT projects (`Joki IT, Web & Aplikasi Terpercaya`), highlighted categories, process, trust proof, top packages preview, testimonials, FAQ, CTA.
- `/harga` (`/pricing` 301 redirect to `/harga`) — All 44 packages across 10 service tabs + `Semua Paket` (paginated).
- **11 Dedicated SEO Service Pages:**
  - `/joki-web`
  - `/joki-aplikasi`
  - `/joki-iot`
  - `/skripsi`
  - `/joki-machine-learning`
  - `/joki-tugas-it`
  - `/joki-coding`
  - `/joki-ui-ux`
  - `/joki-diagram-sistem`
  - `/joki-database-be`
  - `/setup-domain-hosting`
- `/portfolio`, `/testimonials`, `/blog`, `/blog/[slug]`, `/privacy`, `/terms`.

#### Pricing Catalog (10 Categories + 4 General Packages = 44 Packages — `"Mulai dari"`)
1. **Website & Web App (4):** Fix Bug Website (`Rp 10.000`), Landing Page / Web Profil (`Rp 300.000`), Web App CRUD / Fullstack (`Rp 500.000`, `Direkomendasikan`), Sistem Web Kompleks / Skripsi Web (`Rp 1.300.000`).
2. **Skripsi & TA IT (8):** BAB 1 (`Rp 500.000`), BAB 2 (`Rp 500.000`), BAB 3 (`Rp 600.000`), BAB 4 (`Rp 1.000.000`), BAB 5 (`Rp 800.000`), BAB 1–3 (`Rp 1.200.000`, `Direkomendasikan`), BAB 4–5 (`Rp 1.800.000`), Skripsi Full (`Rp 3.600.000`, `Direkomendasikan`).
3. **Aplikasi Mobile (4):** Fix Bug Mobile (`Rp 50.000`), Aplikasi Mobile Sederhana (`Rp 500.000`), Full Mobile App + REST API (`Rp 1.800.000`, `Direkomendasikan`), Enterprise Mobile System (`Rp 2.200.000`).
4. **AI & Machine Learning (4):** Data Cleaning & Preprocessing (`Rp 75.000`), Training Model Klasifikasi/Regresi (`Rp 450.000`, `Direkomendasikan`), Deep Learning & Computer Vision (`Rp 1.200.000`), NLP, LLM & Web Deployment AI (`Rp 2.200.000`).
5. **IoT & Hardware (4):** Skema & Wiring Diagram (`Rp 50.000`), Coding Mikrokontroler Standar (`Rp 350.000`), IoT Cloud & Web Dashboard (`Rp 850.000`, `Direkomendasikan`), Sistem IoT Skripsi Terpadu (`Rp 1.800.000`).
6. **Desain UI/UX (4):** Fix Desain & Aset UI (`Rp 35.000`), Desain 1–3 Screen Figma (`Rp 100.000`), Full App UI/UX & Prototyping (`Rp 350.000`, `Direkomendasikan`), Design System & UX Research (`Rp 500.000`).
7. **Coding & Tugas IT (3):** Quick Bug Fix & Error (`Rp 10.000`), Tugas Praktikum Modul Mingguan (`Rp 50.000`, `Direkomendasikan`), Tugas Besar & Proyek Semester (`Rp 300.000`).
8. **Database & Backend (3):** Optimasi Query & Desain ERD (`Rp 50.000`), RESTful API Backend Standar (`Rp 350.000`, `Direkomendasikan`), Backend Skalabel & Keamanan API (`Rp 1.200.000`).
9. **Diagram & Sistem (3):** UML Diagram Lengkap (`Rp 50.000`), Flowmap & DFD Level 0–2 (`Rp 10.000`, `Direkomendasikan`), Dokumen Rekayasa Sistem SRS/SAD (`Rp 150.000`).
10. **Setup Domain & Hosting (3):** Setup Domain & SSL Gratis (`Rp 25.000`), Deploy cPanel / Hosting (`Rp 50.000`, `Direkomendasikan`), Setup Cloud VPS & Deploy Server (`Rp 200.000`).
11. **Paket Umum (4):** Starter Fix (`Rp 10.000`), Joki UI UX (`Rp 35.000`), Joki dari 0 (`Rp 500.000`, `Direkomendasikan`), Joki Sistem Kompleks (`Rp 2.000.000`).

---

## 7. High-SEO Technical Architecture

1. **Rendering Strategy:** Pre-render all landing pages, `/harga`, `/jasa-*` / `/joki-*`, and `/blog/[slug]` at build time (`generateStaticParams` + SSG) so TTFB and HTML crawlability are instant. Interactive pricing filters, pagination, and demos hydrate cleanly inside Client Components without hiding initial package/service text from SSR HTML.
2. **Duplicate-Content Prevention:** Use a single canonical slug per service page (`301` redirect aliases like `/pricing` -> `/harga`, `/services/website-development` -> `/jasa-pembuatan-website`). Each subdomain keeps distinct copy, titles, and `canonical` URLs (`https://jurukode.id/...` vs `https://joki.jurukode.id/...`).
3. **Structured Data (JSON-LD):**
   - Homepage: `Organization` + `WebSite`.
   - Service pages: `Service` (with `areaServed: "ID"`, price range) + `FAQPage` + `BreadcrumbList`.
   - Pricing page: `OfferCatalog` / `Offer` items with `IDR` currency.
   - Blog posts: `Article` with author, `datePublished`, `dateModified`.
4. **Crawlability & Social Previews:**
   - App-level `src/app/sitemap.ts` and `src/app/robots.ts` per subdomain.
   - Dynamic OpenGraph images (`opengraph-image.tsx`) per app and blog slug.
5. **MDX SEO Blog Engine:**
   - Local MDX files per app (`content/blog/*.mdx`) with typed frontmatter (`title`, `description`, `publishedAt`, `category`, `keywords`, `readingTime`).
   - Allows separate topic clusters: business digitalization/ERP/ROI articles on `jurukode.id`, and skripsi/coding/ML/IoT guides on `joki.jurukode.id`.
6. **Core Web Vitals:** `next/font` (`Plus Jakarta Sans`) optimization, `next/image` with explicit dimensions, zero heavy third-party script bloat on landing routes, semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, single `<h1>` per page.

---

## 7B. Visual Reference & Framer Motion Architecture

The visual layout and editorial cadence follow the user-provided UI reference (`gemini-code-1795682778449.html` and `2491f1b603b5f386ea3152d2dbd8dbb2.webp`), adapted for JuruKode's two segments and upgraded with **Framer Motion (`framer-motion`)**:

- **Typography & Editorial Rhythm:** `Plus Jakarta Sans` (`font-normal tracking-[-0.03em]` two-line split section headings with muted second line), alternating `#FFFFFF`, `#F3F4F6`, primary accent (`#145CF2` Royal Blue for `jurukode.id`, distinct accent e.g. `#0F766E` or `#4F46E5` for `joki.jurukode.id`), and dark `#0A0B0E` footer with giant full-width brand wordmark.
- **Landing Section Cadence:** Top Announcement Bar -> Clean 72px Header -> Full-bleed Split Hero (`#F3F4F6` left + right visual + avatar rating proof) -> Tech/Partner Strip -> Interactive Services Explorer (left clickable list + right dual cards) -> Blue Impact/About Bento -> Numbered Expandable `01–04` Feature Rows -> 3-Col Process Grid (`Step 1`–`Step 5`) -> Why Choose Us Blue Band (`2x2` glass cards) -> `2+3` Asymmetric Work Showcase -> Category-Filtered Pricing Grid -> Testimonials (`4.9` summary card + `2x2` cards) -> FAQ Accordion -> Split WhatsApp Consultation Band (left info card + right quick-inquiry launcher that opens pre-filled WhatsApp chat, zero backend) -> Dark Footer with giant wordmark.
- **Framer Motion Standards:** Wrapped in `<MotionConfig reducedMotion="user">`; Hero `<h1>` and LCP image render at `opacity: 1` immediately on SSR paint (no hidden above-the-fold text); below-the-fold scroll reveals use GPU-only transforms (`opacity`, `y`); interactive transitions (`layoutId` on service selector & pricing category tabs, `AnimatePresence` on `01–04` feature rows and FAQ accordion, subtle hover lift) stay smooth without harming Core Web Vitals.

---

## 8. Left to the Builder

- Exact secondary accent palette for `joki.jurukode.id` (contrasting cleanly against `jurukode.id`'s `#145CF2` Royal Blue while sharing the `gemini-code-1795682778449.html` / `2491f1b603b5f386ea3152d2dbd8dbb2.webp` layout grammar), two distinct SVG logo marks/variants (`JuruKode` for agency and `JuruKode Joki` for joki), and local/curated imagery for hero & showcase cards.
- Exact Tailwind configuration, component prop APIs inside `packages/ui`, and MDX parsing library selection (e.g., `next-mdx-remote` or `@next/mdx` / `velite`).
- Starter MDX seed articles (1–2 sample articles per app to verify blog rendering, TOC, and structured data).
- Newsletter form behavior in footer (client confirmation state + optional webhook/API endpoint hook).
- Exact copywriting polish in natural Indonesian across hero, service sections, FAQs, and legal pages (`/privacy`, `/terms`).
