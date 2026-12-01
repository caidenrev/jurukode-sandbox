import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { buildOrganizationJsonLd } from "@jurukode/seo";
import {
  AnnouncementBar,
  FloatingWhatsAppButton,
  JsonLdScript,
  MotionProvider,
  SiteFooter,
  SiteHeader,
} from "@jurukode/ui";
import {
  JOKI_SITE_CONFIG,
  getJokiEcosystemLink,
  getJokiServiceMenu,
  getJokiSiteUrl,
} from "@/data/site";
import { getJokiResolvedSettings } from "@/lib/cms";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = getJokiSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${JOKI_SITE_CONFIG.brandName} — ${JOKI_SITE_CONFIG.tagline}`,
    template: `%s | ${JOKI_SITE_CONFIG.brandName}`,
  },
  description: JOKI_SITE_CONFIG.description,
  openGraph: {
    title: `${JOKI_SITE_CONFIG.brandName} — Jasa Joki Tugas IT, Skripsi & Coding`,
    description: JOKI_SITE_CONFIG.description,
    url: siteUrl,
    siteName: JOKI_SITE_CONFIG.brandName,
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${JOKI_SITE_CONFIG.brandName} — Jasa Joki Tugas IT, Skripsi & Coding`,
    description: JOKI_SITE_CONFIG.description,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const settings = await getJokiResolvedSettings();
  const { email, phoneDigits, announcementItems, legalName, brandName, address, description } =
    settings;
  const waCta = settings.getWaCta();

  const organizationJsonLd = buildOrganizationJsonLd({
    name: legalName,
    url: settings.siteUrl,
    logoUrl: `${settings.siteUrl}/opengraph-image`,
    email,
    telephone: `+${phoneDigits}`,
    sameAs: JOKI_SITE_CONFIG.socials.map((s) => s.href),
  });

  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-[#111827] font-sans">
        <JsonLdScript data={organizationJsonLd} />
        <MotionProvider>
          <AnnouncementBar items={announcementItems} />
          <SiteHeader
            variant="joki"
            links={[...JOKI_SITE_CONFIG.navLinks]}
            serviceMenu={getJokiServiceMenu()}
            portfolioMenu={JOKI_SITE_CONFIG.portfolioMenu}
            cta={{
              label: "Konsultasi Gratis",
              href: waCta,
              external: true,
            }}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter
            brandPrimary="JuruKode"
            brandSecondary="Joki"
            description={description}
            socials={[...JOKI_SITE_CONFIG.socials]}
            columns={[...JOKI_SITE_CONFIG.footerColumns]}
            contact={{
              email,
              phone: `+${phoneDigits}`,
              address,
            }}
            ecosystemLink={getJokiEcosystemLink()}
            newsletter={JOKI_SITE_CONFIG.newsletter}
            copyrightText={`© ${new Date().getFullYear()} ${legalName}. Seluruh hak cipta dilindungi.`}
          />
          <FloatingWhatsAppButton
            whatsappPhone={phoneDigits}
            brandName={brandName}
            label="Chat Admin Joki"
          />
        </MotionProvider>
      </body>
    </html>
  );
}
