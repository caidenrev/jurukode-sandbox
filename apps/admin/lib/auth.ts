import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import {
  createSupabaseServerClient,
  isAdminUser,
  isSupabaseConfigured,
  isValidSiteKey,
  SupabaseMediaStorageAdapter,
  type CmsSiteKey,
} from "@jurukode/db";

export function resolveSiteKey(raw?: string | null): CmsSiteKey {
  if (raw && isValidSiteKey(raw)) {
    return raw;
  }
  return "agency";
}

export async function createAdminServerSupabase(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const cookieStore = await cookies();
  return createSupabaseServerClient({
    getAll() {
      return cookieStore.getAll();
    },
    setAll(cookiesToSet) {
      try {
        for (const { name, value, options } of cookiesToSet) {
          cookieStore.set(name, value, options);
        }
      } catch {
        // Ignore cookie writes during pure Server Component renders.
      }
    },
  });
}

export async function getAdminAuthState(): Promise<{
  configured: boolean;
  user: User | null;
  isAdmin: boolean;
  supabase: SupabaseClient | null;
}> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      user: null,
      isAdmin: false,
      supabase: null,
    };
  }

  const supabase = await createAdminServerSupabase();
  if (!supabase) {
    return {
      configured: false,
      user: null,
      isAdmin: false,
      supabase: null,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return {
    configured: true,
    user: user ?? null,
    isAdmin: isAdminUser(user),
    supabase,
  };
}

export async function requireAdminPageSession() {
  const state = await getAdminAuthState();
  if (!state.configured) {
    return state;
  }
  if (!state.user || !state.isAdmin) {
    redirect("/login");
  }
  return state;
}

export async function requireAdminActionContext(): Promise<{
  user: User;
  supabase: SupabaseClient;
  storage: SupabaseMediaStorageAdapter;
}> {
  const state = await getAdminAuthState();
  if (!state.configured || !state.supabase) {
    throw new Error(
      "Supabase belum dikonfigurasi. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }
  if (!state.user || !state.isAdmin) {
    throw new Error("Akses ditolak: akun ini tidak memiliki hak akses admin.");
  }
  return {
    user: state.user,
    supabase: state.supabase,
    storage: new SupabaseMediaStorageAdapter(state.supabase),
  };
}
