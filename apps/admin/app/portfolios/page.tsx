import { AdminShell } from "@/components/AdminShell";
import { PortfolioManager } from "@/components/PortfolioManager";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function PortfoliosPage({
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
      title="Manajemen Portofolio & Galeri"
      subtitle="Tambah, edit, unggah foto proyek, dan atur studi kasus yang tampil."
    >
      <PortfolioManager
        key={`portfolio-${siteKey}-${bundle.fromDatabase}`}
        siteKey={siteKey}
        configured={bundle.configured}
        initialItems={bundle.portfolios}
      />
    </AdminShell>
  );
}
