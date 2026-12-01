import { isSupabaseConfigured } from "@jurukode/db";
import { LoginForm } from "@/components/LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-4 py-12">
      <div className="w-full max-w-[420px] rounded-[16px] border border-[#ECEEF2] bg-white p-8 shadow-sm">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#145CF2] uppercase">
            Private Internal Studio
          </div>
          <h1 className="mt-3 text-[24px] font-semibold tracking-[-0.02em] text-[#111827]">
            JuruKode Studio CMS
          </h1>
          <p className="mt-1 text-[13px] leading-[1.55] text-[#6B7280]">
            Kelola portofolio, artikel blog, daftar harga, layanan, dan
            pengaturan situs JuruKode Agency &amp; JuruKode Joki.
          </p>
        </div>

        <LoginForm configured={configured} errorParam={params.error} />
      </div>
    </div>
  );
}
