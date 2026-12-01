import { AdminShell } from "@/components/AdminShell";
import { BlogManager } from "@/components/BlogManager";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function BlogPage({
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
      title="Manajemen Blog & Artikel MDX"
      subtitle="Tulis artikel edukasi SEO, panduan teknis, dan studi kasus."
    >
      <BlogManager
        key={`blog-${siteKey}-${bundle.fromDatabase}`}
        siteKey={siteKey}
        configured={bundle.configured}
        initialPosts={bundle.blogPosts}
      />
    </AdminShell>
  );
}
