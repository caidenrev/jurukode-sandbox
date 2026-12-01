import { AdminShell } from "@/components/AdminShell";
import { SettingsManager } from "@/components/SettingsManager";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SettingsPage({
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
      title="Pengaturan Situs & Kontak WhatsApp"
      subtitle="Atur nomor WhatsApp CTA, email resmi, announcement bar, dan identitas situs."
    >
      <SettingsManager
        key={`settings-${siteKey}-${bundle.fromDatabase}`}
        siteKey={siteKey}
        configured={bundle.configured}
        initialSettings={bundle.settings}
      />
    </AdminShell>
  );
}
