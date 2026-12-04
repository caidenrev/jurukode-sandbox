import { AdminShell } from "@/components/AdminShell";
import { TeamManager } from "@/components/TeamManager";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function TeamPage({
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
      title="Manajemen Tim & Organisasi"
      subtitle="Kontrol siapa saja anggota tim yang ditampilkan, foto profil, jabatan, level inti, dan urutannya di halaman Tentang."
    >
      <TeamManager
        key={`team-${siteKey}-${bundle.fromDatabase}-${bundle.teamMembers.length}`}
        siteKey={siteKey}
        configured={bundle.configured}
        initialItems={bundle.teamMembers}
      />
    </AdminShell>
  );
}
