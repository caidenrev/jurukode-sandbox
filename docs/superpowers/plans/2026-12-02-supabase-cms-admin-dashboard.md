# JuruKode & JuruKode Joki Unified CMS (`studio.jurukode.id`) Implementation Plan

> **Goal:** Build a private, AWS-portable Next.js Admin Dashboard (`apps/admin` for `studio.jurukode.id`) backed by Supabase PostgreSQL, Auth, and Storage (`@jurukode/db`) to manage portfolios (with multi-image galleries), MDX blog posts, pricing packages, services, testimonials, and site settings for both `apps/agency` (`jurukode.id`) and `apps/joki` (`joki.jurukode.id`) with zero admin links or UI on public pages.

**Architecture:**
- `packages/db` (`@jurukode/db`): Shared Zod/TypeScript domain types, AWS-portable PostgreSQL schema (`supabase/migrations/001_cms_schema.sql`), Storage upload adapter (`MediaStorageAdapter`), public cached read repositories with fallback to static data when Supabase env vars are absent, and authenticated admin write/seed repositories.
- `apps/agency` & `apps/joki`: Async server reads through `@jurukode/db` (`revalidateTag` + fallback to existing `data/*.ts` & `content/blog/*.mdx`), plus a token-verified `POST /api/revalidate` endpoint. Zero admin buttons, links, or auth code in public apps.
- `apps/admin`: Standalone Next.js 16 App Router dashboard (`X-Robots-Tag: noindex, nofollow`) protected by `@supabase/ssr` session auth + strict server allowlist (`ADMIN_EMAILS` / `app_metadata.role === "admin"`), supporting `agency` / `joki` site switching, image uploads, full CRUD across all 6 CMS modules, initial seed trigger, and automatic revalidation across both public apps.

**Tech Stack:** Next.js 16.4.6, React 19, TypeScript, Tailwind CSS v4, `@supabase/supabase-js`, `@supabase/ssr`, Vitest.

**Global Constraints:**
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in `NEXT_PUBLIC_` env vars or browser bundles.
- Never authorize via `user_metadata` or deprecated `auth.role()`; use `app_metadata.role === "admin"` / server `ADMIN_EMAILS` allowlist and explicit SQL `GRANT` + `TO authenticated` / `TO anon` RLS policies.
- Maintain 100% B2B isolation in `apps/agency` (zero `"joki"`, `"mahasiswa"`, `"skripsi"` strings) and zero admin links/buttons on `apps/agency` or `apps/joki`.
- Preserve static fallback behavior so `pnpm test`, `pnpm typecheck`, `pnpm lint`, and `pnpm build` succeed even without live Supabase credentials.
