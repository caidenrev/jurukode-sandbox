-- JuruKode Unified CMS Schema (PostgreSQL + Supabase Auth/Storage)
-- AWS Migration Note:
--   All cms_* tables use standard PostgreSQL types (UUID, TEXT, INTEGER, BOOLEAN, JSONB, TIMESTAMPTZ).
--   To migrate to AWS RDS PostgreSQL, apply the CREATE TABLE / INDEX / TRIGGER statements directly;
--   Supabase-specific RLS, GRANTs for anon/authenticated, and storage.buckets/objects sections can be
--   replaced with AWS IAM / Cognito + S3 bucket policies.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------------------------------------------------------------------------
-- 1. Core CMS Tables
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.cms_portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL CHECK (site_key IN ('agency', 'joki')),
  slug TEXT NOT NULL,
  segment TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT NOT NULL,
  entity_label TEXT NOT NULL,
  launch_date TEXT NOT NULL DEFAULT '',
  published_at TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  impact_metric TEXT NOT NULL DEFAULT '',
  project_url TEXT,
  project_status_label TEXT NOT NULL DEFAULT '',
  stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_src TEXT NOT NULL,
  image_alt TEXT NOT NULL,
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_service_href TEXT NOT NULL DEFAULT '/',
  related_service_label TEXT NOT NULL DEFAULT 'Lihat Layanan',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (site_key, slug)
);

CREATE TABLE IF NOT EXISTS public.cms_blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL CHECK (site_key IN ('agency', 'joki')),
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  published_at TEXT NOT NULL,
  category TEXT NOT NULL,
  keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
  author TEXT NOT NULL DEFAULT 'Tim Engineering JuruKode',
  reading_time TEXT NOT NULL DEFAULT '5 menit baca',
  content TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (site_key, slug)
);

CREATE TABLE IF NOT EXISTS public.cms_pricing_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL CHECK (site_key IN ('agency', 'joki')),
  package_key TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  price_label TEXT,
  description TEXT NOT NULL,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  recommended BOOLEAN NOT NULL DEFAULT false,
  turnaround TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (site_key, package_key)
);

CREATE TABLE IF NOT EXISTS public.cms_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL CHECK (site_key IN ('agency', 'joki')),
  service_key TEXT NOT NULL,
  slug TEXT NOT NULL,
  route_path TEXT NOT NULL,
  name TEXT NOT NULL,
  headline TEXT NOT NULL,
  meta_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
  hero_title_top TEXT NOT NULL,
  hero_title_highlight TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_image_src TEXT NOT NULL,
  hero_image_alt TEXT NOT NULL,
  demo_variant TEXT,
  min_price INTEGER NOT NULL DEFAULT 0 CHECK (min_price >= 0),
  max_price INTEGER NOT NULL DEFAULT 0 CHECK (max_price >= 0),
  pricing_categories JSONB NOT NULL DEFAULT '[]'::jsonb,
  metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  problem_solutions JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (site_key, service_key)
);

CREATE TABLE IF NOT EXISTS public.cms_testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL CHECK (site_key IN ('agency', 'joki')),
  item_key TEXT NOT NULL,
  quote TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT,
  avatar_src TEXT,
  rating NUMERIC(2,1) NOT NULL DEFAULT 5.0 CHECK (rating >= 1.0 AND rating <= 5.0),
  chat_proof_label TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (site_key, item_key)
);

CREATE TABLE IF NOT EXISTS public.cms_site_settings (
  site_key TEXT PRIMARY KEY CHECK (site_key IN ('agency', 'joki')),
  brand_name TEXT NOT NULL,
  legal_name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  site_url TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  whatsapp_phone TEXT NOT NULL,
  phone_display TEXT NOT NULL,
  address TEXT NOT NULL,
  operating_hours TEXT NOT NULL,
  announcement_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Indexes for filtered public queries
CREATE INDEX IF NOT EXISTS idx_cms_portfolios_site_pub_order
  ON public.cms_portfolios (site_key, is_published, sort_order, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_cms_blog_posts_site_pub_date
  ON public.cms_blog_posts (site_key, is_published, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_cms_pricing_site_pub_order
  ON public.cms_pricing_packages (site_key, is_published, sort_order, price ASC);

CREATE INDEX IF NOT EXISTS idx_cms_services_site_pub_order
  ON public.cms_services (site_key, is_published, sort_order);

CREATE INDEX IF NOT EXISTS idx_cms_testimonials_site_pub_order
  ON public.cms_testimonials (site_key, is_published, sort_order);

-- ---------------------------------------------------------------------------
-- 2. Automatic updated_at trigger
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.cms_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_cms_portfolios_updated_at ON public.cms_portfolios;
CREATE TRIGGER trg_cms_portfolios_updated_at
  BEFORE UPDATE ON public.cms_portfolios
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_blog_posts_updated_at ON public.cms_blog_posts;
CREATE TRIGGER trg_cms_blog_posts_updated_at
  BEFORE UPDATE ON public.cms_blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_pricing_packages_updated_at ON public.cms_pricing_packages;
CREATE TRIGGER trg_cms_pricing_packages_updated_at
  BEFORE UPDATE ON public.cms_pricing_packages
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_services_updated_at ON public.cms_services;
CREATE TRIGGER trg_cms_services_updated_at
  BEFORE UPDATE ON public.cms_services
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_testimonials_updated_at ON public.cms_testimonials;
CREATE TRIGGER trg_cms_testimonials_updated_at
  BEFORE UPDATE ON public.cms_testimonials
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_site_settings_updated_at ON public.cms_site_settings;
CREATE TRIGGER trg_cms_site_settings_updated_at
  BEFORE UPDATE ON public.cms_site_settings
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

-- ---------------------------------------------------------------------------
-- 3. Explicit Data API Privileges (Required by Supabase 2026 security posture)
-- ---------------------------------------------------------------------------

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON
  public.cms_portfolios,
  public.cms_blog_posts,
  public.cms_pricing_packages,
  public.cms_services,
  public.cms_testimonials,
  public.cms_site_settings
  TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON
  public.cms_portfolios,
  public.cms_blog_posts,
  public.cms_pricing_packages,
  public.cms_services,
  public.cms_testimonials,
  public.cms_site_settings
  TO authenticated;

-- ---------------------------------------------------------------------------
-- 4. Row Level Security (Strict app_metadata.role = 'admin' write guard)
-- ---------------------------------------------------------------------------

ALTER TABLE public.cms_portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_pricing_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_site_settings ENABLE ROW LEVEL SECURITY;

-- Public read (published items only)
CREATE POLICY "Public read published portfolios"
  ON public.cms_portfolios FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Public read published blog posts"
  ON public.cms_blog_posts FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Public read published pricing"
  ON public.cms_pricing_packages FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Public read published services"
  ON public.cms_services FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Public read published testimonials"
  ON public.cms_testimonials FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Public read site settings"
  ON public.cms_site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin full access (strictly signed app_metadata.role = 'admin')
CREATE POLICY "Admin read all portfolios"
  ON public.cms_portfolios FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin write portfolios"
  ON public.cms_portfolios FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin update portfolios"
  ON public.cms_portfolios FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin delete portfolios"
  ON public.cms_portfolios FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin read all blog posts"
  ON public.cms_blog_posts FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin write blog posts"
  ON public.cms_blog_posts FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin update blog posts"
  ON public.cms_blog_posts FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin delete blog posts"
  ON public.cms_blog_posts FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin read all pricing"
  ON public.cms_pricing_packages FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin write pricing"
  ON public.cms_pricing_packages FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin update pricing"
  ON public.cms_pricing_packages FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin delete pricing"
  ON public.cms_pricing_packages FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin read all services"
  ON public.cms_services FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin write services"
  ON public.cms_services FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin update services"
  ON public.cms_services FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin delete services"
  ON public.cms_services FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin read all testimonials"
  ON public.cms_testimonials FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin write testimonials"
  ON public.cms_testimonials FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin update testimonials"
  ON public.cms_testimonials FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin delete testimonials"
  ON public.cms_testimonials FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin write site settings"
  ON public.cms_site_settings FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin update site settings"
  ON public.cms_site_settings FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY "Admin delete site settings"
  ON public.cms_site_settings FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---------------------------------------------------------------------------
-- 5. Storage Bucket ("media") + Upsert-Ready RLS Policies
-- ---------------------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media',
  'media',
  true,
  5242880,
  ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Public read media objects"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'media');

CREATE POLICY "Admin upload media objects"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'media'
    AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin update media objects"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'media'
    AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    bucket_id = 'media'
    AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY "Admin delete media objects"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'media'
    AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );
