import { AdminShell } from "@/components/AdminShell";
import { PricingManager } from "@/components/PricingManager";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  await requireAdminPageSession();
  const params = await searchParams;
  const siteKey = resolveSiteKey(params.site);
  const bundle = await loadDashboardBundle(siteKey);

  return (
    <AdminShell
      siteKey={siteKey}
      configured={bundle.configured}
      fromDatabase={bundle.fromDatabase}
      userEmail={bundle.userEmail}
      title="Manajemen Daftar Harga & Paket"
      subtitle="Atur nominal tarif IDR, kategori layanan, fitur, dan badge rekomendasi."
    >
      <PricingManager
        key={`pricing-${siteKey}-${bundle.fromDatabase}`}
        siteKey={siteKey}
        configured={bundle.configured}
        initialPackages={bundle.pricingPackages}
      />
    </AdminShell>
  );
}
