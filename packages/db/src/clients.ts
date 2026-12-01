import { createBrowserClient, createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

export interface SupabaseEnvStatus {
  url: string | null;
  anonKey: string | null;
  hasPublicConfig: boolean;
  hasServiceRoleConfig: boolean;
}

export function getSupabaseEnvStatus(): SupabaseEnvStatus {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || null;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || null;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || null;
  return {
    url,
    anonKey,
    hasPublicConfig: Boolean(url && anonKey),
    hasServiceRoleConfig: Boolean(url && serviceKey),
  };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnvStatus().hasPublicConfig;
}

export function isSupabaseAdminConfigured(): boolean {
  return getSupabaseEnvStatus().hasServiceRoleConfig;
}

/**
 * Lightweight cookie-free anon client for SSG / unstable_cache public reads.
 */
export function createSupabasePublicClient(): SupabaseClient | null {
  const { url, anonKey } = getSupabaseEnvStatus();
  if (!url || !anonKey) {
    return null;
  }
  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function createSupabaseBrowserClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum dikonfigurasi.",
    );
  }
  return createBrowserClient(url, anonKey);
}

export function createSupabaseServerClient(
  cookies: CookieMethodsServer,
): SupabaseClient {
  const { url, anonKey } = getSupabaseEnvStatus();
  if (!url || !anonKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum dikonfigurasi.",
    );
  }
  return createServerClient(url, anonKey, { cookies });
}

/**
 * Server-only privileged client. Never import or invoke from Client Components.
 */
export function createSupabaseServiceClient(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error("createSupabaseServiceClient tidak boleh dipanggil di browser.");
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY atau NEXT_PUBLIC_SUPABASE_URL belum dikonfigurasi.",
    );
  }
  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS?.trim();
  if (!raw) {
    return [];
  }
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter((email) => email.length > 0);
}

/**
 * Strictly verify admin privilege from signed `app_metadata.role === 'admin'`
 * or server-side `ADMIN_EMAILS` allowlist. Never trust mutable `user_metadata`.
 */
export function isAdminUser(
  user: Pick<User, "email" | "app_metadata"> | null | undefined,
): boolean {
  if (!user) {
    return false;
  }
  const appRole = user.app_metadata?.role;
  const hasAdminRole = typeof appRole === "string" && appRole === "admin";
  const allowlist = getAllowedAdminEmails();
  const normalizedEmail = user.email?.trim().toLowerCase() ?? "";

  if (allowlist.length > 0) {
    return Boolean(normalizedEmail && allowlist.includes(normalizedEmail) && hasAdminRole);
  }
  return hasAdminRole;
}
