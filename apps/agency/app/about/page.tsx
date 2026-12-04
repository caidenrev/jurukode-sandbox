import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import {
  AboutBento,
  AboutHeroScene,
  AboutSrcScene,
  AboutTilesScene,
  JsonLdScript,
  SquadArchScene,
  SquadBackScene,
  SquadFrontScene,
  SquadQaScene,
  TeamOrganizationGrid,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import { getAgencyResolvedSettings, getAgencyTeamMembers } from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Tentang JuruKode Technology — Software House B2B Indonesia",
  description:
    "Kenali profil JuruKode Technology, struktur tim engineering, standar kualitas kode, dan komitmen kami membantu digitalisasi UMKM hingga enterprise.",
  path: "/about",
  keywords: [
    "tentang jurukode",
    "software house indonesia",
    "tim developer b2b",
    "jasa pengembangan sistem bisnis",
  ],
});

const TEAM_SQUADS = [
  {
    role: "Solution Architect & Tech Lead",
    focus:
      "Perancangan skema database, keamanan API, serta pemetaan SOP bisnis menjadi arsitektur modular.",
    visual: <SquadArchScene className="aspect-[420/260] w-full" />,
  },
  {
    role: "Frontend & UI/UX Engineering",
    focus:
      "Riset pengalaman pengguna di Figma, implementasi Next.js berkecepatan tinggi, dan optimasi SEO teknis.",
    visual: <SquadFrontScene className="aspect-[420/260] w-full" />,
  },
  {
    role: "Backend, Payment & AI Squad",
    focus:
      "Pengembangan REST API scalable, integrasi webhook payment gateway, dan pipeline AI/LLM RAG.",
    visual: <SquadBackScene className="aspect-[420/260] w-full" />,
  },
  {
    role: "QA & DevOps Maintenance",
    focus:
      "Pengujian otomatis end-to-end, setup Cloud VPS/Docker, pemantauan uptime, dan garansi pasca-rilis.",
    visual: <SquadQaScene className="aspect-[420/260] w-full" />,
  },
];

export default async function AboutPage() {
  const [settings, teamMembers] = await Promise.all([
    getAgencyResolvedSettings(),
    getAgencyTeamMembers(),
  ]);
  const phoneDigits = settings.phoneDigits;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${settings.siteUrl}/` },
    { name: "Tentang", url: `${settings.siteUrl}/about` },
  ]);

  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd} />

      <section className="w-full border-b border-[#ECEEF2] bg-[#F3F4F6] py-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            Profil Perusahaan
          </p>
          <h1 className="mt-3 max-w-[760px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Membangun Fondasi Teknologi yang Tumbuh Bersama Bisnis Anda
          </h1>
          <p className="mt-4 max-w-[640px] text-[14px] leading-[1.65] text-[#6B7280]">
            JuruKode Technology adalah tim rekayasa perangkat lunak B2B yang
            berfokus pada kejelasan arsitektur, kecepatan eksekusi, dan
            kepemilikan kode penuh oleh klien.
          </p>
        </div>
      </section>

      <AboutBento
        headingTop="Disiplin Teknis"
        headingMuted="Untuk Dampak Bisnis"
        description="Kami percaya software yang baik tidak boleh menjadi beban biaya tak terduga. Setiap proyek dibangun dengan struktur kode bersih, dokumentasi jelas, dan estimasi transparan."
        visualSlot={
          <AboutHeroScene className="aspect-[560/300] w-full self-center lg:h-full lg:self-stretch" />
        }
        metrics={[
          {
            title: "Proyek Bisnis Terselesaikan",
            value: "40+",
            description:
              "Mulai dari company profile UMKM hingga ERP distribusi multi-gudang.",
            visual: <AboutTilesScene className="my-2 aspect-[300/130] w-full" />,
          },
          {
            title: "Kepemilikan Source Code",
            value: "100%",
            description:
              "Seluruh repositori kode dan akses infrastruktur diserahkan penuh ke klien.",
            visual: <AboutSrcScene className="my-2 aspect-[300/130] w-full" />,
          },
        ]}
      />

      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <h2 className="text-[32px] leading-[1.15] font-normal tracking-[-0.03em] text-[#111827]">
            Struktur Tim Engineering <br />
            <span className="text-[#6B7280]">Lintas Disiplin</span>
          </h2>
          <p className="mt-3 max-w-[540px] text-[13px] leading-[1.6] text-[#6B7280]">
            Setiap proyek ditangani oleh squad kolaboratif agar desain, kode
            backend, keamanan, dan pengujian kualitas berjalan selaras.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TEAM_SQUADS.map((squad) => (
              <article
                key={squad.role}
                tabIndex={0}
                className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-[12px] border border-[#ECEEF2] bg-[#F8F9FB] p-6 outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent,#145CF2)]"
              >
                {squad.visual}
                <div className="mt-4">
                  <h3 className="text-[17px] font-medium text-[#111827]">
                    {squad.role}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#6B7280]">
                    {squad.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TeamOrganizationGrid
        headingTop="Tim & Organisasi"
        headingMuted="Penggerak JuruKode"
        subtitle="Susunan pimpinan teknis dan engineering squad yang menangani proyek klien secara langsung — diperbarui terpusat dari Studio CMS."
        members={teamMembers}
      />

      <WhatsAppConsultationSplit
        heading="Jadwalkan Diskusi Teknis Bersama Tim Kami"
        subtitle="Sampaikan rencana pengembangan produk digital Anda dan dapatkan saran arsitektur awal gratis via WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
