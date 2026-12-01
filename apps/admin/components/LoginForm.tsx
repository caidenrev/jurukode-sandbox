"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@jurukode/db";
import { Lock, LogIn } from "lucide-react";

export function LoginForm({
  configured,
  errorParam,
}: {
  configured: boolean;
  errorParam?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    errorParam === "unauthorized"
      ? "Akun ini tidak terdaftar sebagai admin JuruKode Studio."
      : errorParam === "unconfigured"
        ? "Supabase belum dikonfigurasi di environment server."
        : null,
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!configured) {
      setError("Tambahkan NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk ke sistem.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-[8px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12px] text-red-700"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="block text-[12px] font-medium text-[#374151]"
        >
          Email Admin
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="studio@jurukode.id"
          className="mt-1.5 w-full rounded-[8px] border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-[14px] text-[#111827] outline-none focus:border-[#145CF2] focus:ring-2 focus:ring-[#145CF2]/20"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-[12px] font-medium text-[#374151]"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••••••"
          className="mt-1.5 w-full rounded-[8px] border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-[14px] text-[#111827] outline-none focus:border-[#145CF2] focus:ring-2 focus:ring-[#145CF2]/20"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !configured}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#145CF2] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0F4CD1] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <span>Memverifikasi...</span>
        ) : (
          <>
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Masuk ke Studio</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 pt-2 text-[11px] text-[#6B7280]">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Hanya untuk administrator terdaftar</span>
      </div>
    </form>
  );
}
