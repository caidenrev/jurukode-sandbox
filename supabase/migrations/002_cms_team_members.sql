-- JuruKode Organization & Team Members Table
-- Run this migration after 001_cms_schema.sql in Supabase SQL Editor (idempotent).

CREATE TABLE IF NOT EXISTS public.cms_team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL CHECK (site_key IN ('agency', 'joki')),
  member_key TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  division TEXT NOT NULL DEFAULT 'Engineering',
  bio TEXT NOT NULL DEFAULT '',
  photo_src TEXT,
  photo_alt TEXT NOT NULL DEFAULT '',
  linkedin_url TEXT,
  is_lead BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (site_key, member_key)
);

CREATE INDEX IF NOT EXISTS idx_cms_team_members_site_pub_order
  ON public.cms_team_members (site_key, is_published, sort_order, created_at ASC);

CREATE OR REPLACE FUNCTION public.cms_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_cms_team_members_updated_at ON public.cms_team_members;
CREATE TRIGGER trg_cms_team_members_updated_at
  BEFORE UPDATE ON public.cms_team_members
  FOR EACH ROW EXECUTE FUNCTION public.cms_set_updated_at();

-- Explicit Data API Privileges
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON public.cms_team_members TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_team_members TO authenticated;

-- Row Level Security (Strict app_metadata.role = 'admin' write guard)
ALTER TABLE public.cms_team_members ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published team members" ON public.cms_team_members;
CREATE POLICY "Public read published team members"
  ON public.cms_team_members FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admin read all team members" ON public.cms_team_members;
CREATE POLICY "Admin read all team members"
  ON public.cms_team_members FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin write team members" ON public.cms_team_members;
CREATE POLICY "Admin write team members"
  ON public.cms_team_members FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin update team members" ON public.cms_team_members;
CREATE POLICY "Admin update team members"
  ON public.cms_team_members FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Admin delete team members" ON public.cms_team_members;
CREATE POLICY "Admin delete team members"
  ON public.cms_team_members FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
