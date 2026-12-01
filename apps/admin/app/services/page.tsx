import { AdminShell } from "@/components/AdminShell";
import { ServiceManager } from "@/components/ServiceManager";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ServicesPage({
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
      title="Manajemen Halaman Layanan"
      subtitle="Perbarui headline hero, deskripsi SEO, metrik, deliverables, dan FAQ."
    >
      <ServiceManager
        key={`services-${siteKey}-${bundle.fromDatabase}`}
        siteKey={siteKey}
        configured={bundle.configured}
        initialServices={bundle.services}
      />
    </AdminShell>
  );
}
