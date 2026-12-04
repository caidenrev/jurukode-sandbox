"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CmsSiteKey } from "@jurukode/db";
import { BrandLogo } from "@jurukode/ui";
import {
  Briefcase,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Settings,
  Tags,
  Users,
} from "lucide-react";
import { signOutAction } from "@/app/actions";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/portfolios", label: "Portofolio", icon: FolderKanban },
  { href: "/blog", label: "Blog MDX", icon: FileText },
  { href: "/pricing", label: "Paket Harga", icon: Tags },
  { href: "/services", label: "Layanan", icon: Briefcase },
  { href: "/testimonials", label: "Testimoni", icon: MessageSquareQuote },
  { href: "/team", label: "Tim & Organisasi", icon: Users },
  { href: "/settings", label: "Pengaturan", icon: Settings },
] as const;

export function AdminShell({
  siteKey,
  configured,
  fromDatabase,
  userEmail,
  title,
  subtitle,
  children,
}: {
  siteKey: CmsSiteKey;
  configured: boolean;
  fromDatabase: boolean;
  userEmail: string | null;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const activeHost = (
    siteKey === "agency"
      ? process.env.NEXT_PUBLIC_AGENCY_URL || "https://jurukode.vercel.app"
      : process.env.NEXT_PUBLIC_JOKI_URL || "https://jurujoki.vercel.app"
  )
    .replace(/^https?:\/\//, "")
    .replace(/\/+$/, "");

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="w-full shrink-0 border-b border-[#ECEEF2] bg-white lg:w-[260px] lg:border-r lg:border-b-0">
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between">
              <Link href={`/?site=${siteKey}`} className="inline-flex items-center">
                <BrandLogo variant={siteKey} />
              </Link>
              <span className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-[#374151] uppercase">
                Studio
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-[10px] bg-[#F3F4F6] p-1">
              <Link
                href={`${pathname}?site=agency`}
                className={`rounded-[8px] px-3 py-2 text-center text-[12px] font-semibold transition-colors ${
                  siteKey === "agency"
                    ? "bg-white text-[#145CF2] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Agency
              </Link>
              <Link
                href={`${pathname}?site=joki`}
                className={`rounded-[8px] px-3 py-2 text-center text-[12px] font-semibold transition-colors ${
                  siteKey === "joki"
                    ? "bg-white text-[#4F46E5] shadow-xs"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                Joki
              </Link>
            </div>

            <nav className="mt-6 space-y-1" aria-label="Navigasi CMS">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={`${item.href}?site=${siteKey}`}
                    className={`flex items-center gap-2.5 rounded-[8px] px-3 py-2.5 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-[#EFF6FF] text-[#145CF2]"
                        : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 border-t border-[#ECEEF2] pt-4">
            <div className="text-[11px] text-[#6B7280]">
              <p className="font-medium text-[#111827] truncate">
                {userEmail ?? (configured ? "Belum Login" : "Mode Preview Lokal")}
              </p>
              <p className="mt-0.5">{activeHost}</p>
            </div>

            {configured && (
              <form action={signOutAction} className="mt-3">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Keluar</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-[1160px]">
          {!configured && (
            <div className="mb-6 rounded-[12px] border border-amber-200 bg-amber-50 px-4 py-3 text-[12.5px] leading-[1.6] text-amber-900">
              <strong>Supabase belum dikonfigurasi.</strong> Anda sedang melihat
              preview data statis. Tambahkan{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              &amp;{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>{" "}
              di <code className="rounded bg-amber-100 px-1 py-0.5">.env.local</code>{" "}
              lalu jalankan migrasi SQL agar dapat menyimpan perubahan.
            </div>
          )}

          {configured && !fromDatabase && (
            <div className="mb-6 rounded-[12px] border border-blue-200 bg-blue-50 px-4 py-3 text-[12.5px] leading-[1.6] text-blue-900">
              <strong>Database untuk situs ini masih kosong.</strong> Buka halaman{" "}
              <Link
                href={`/?site=${siteKey}`}
                className="font-semibold underline"
              >
                Overview
              </Link>{" "}
              dan klik <strong>Seed Data Awal ke Database</strong> agar seluruh
              konten awal masuk ke PostgreSQL Supabase.
            </div>
          )}

          <header className="mb-8 border-b border-[#ECEEF2] pb-5">
            <p className="text-[11px] font-semibold tracking-[0.06em] text-[#145CF2] uppercase">
              {siteKey === "agency"
                ? `JuruKode Agency (${activeHost})`
                : `JuruKode Joki (${activeHost})`}
            </p>
            <h1 className="mt-1.5 text-[28px] font-semibold tracking-[-0.02em] text-[#111827]">
              {title}
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6B7280]">{subtitle}</p>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
}
