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
  AGENCY_SITE_CONFIG,
  getAgencyEmail,
  getAgencySiteUrl,
  getAgencyWhatsAppCta,
  getAgencyWhatsAppPhone,
} from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${AGENCY_SITE_CONFIG.brandName} — ${AGENCY_SITE_CONFIG.tagline}`,
    template: `%s | ${AGENCY_SITE_CONFIG.brandName}`,
  },
  description: AGENCY_SITE_CONFIG.description,
  openGraph: {
    title: `${AGENCY_SITE_CONFIG.brandName} — ${AGENCY_SITE_CONFIG.legalName}`,
    description: AGENCY_SITE_CONFIG.description,
    url: siteUrl,
    siteName: AGENCY_SITE_CONFIG.brandName,
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${AGENCY_SITE_CONFIG.brandName} — ${AGENCY_SITE_CONFIG.legalName}`,
    description: AGENCY_SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const email = getAgencyEmail();
  const phoneDigits = getAgencyWhatsAppPhone();
  const waCta = getAgencyWhatsAppCta();

  const organizationJsonLd = buildOrganizationJsonLd({
    name: AGENCY_SITE_CONFIG.legalName,
    url: siteUrl,
    logoUrl: `${siteUrl}/opengraph-image`,
    email,
    telephone: `+${phoneDigits}`,
    sameAs: AGENCY_SITE_CONFIG.socials.map((s) => s.href),
  });

  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-[#111827] font-sans">
        <JsonLdScript data={organizationJsonLd} />
        <MotionProvider>
          <AnnouncementBar items={[...AGENCY_SITE_CONFIG.announcementItems]} />
          <SiteHeader
            variant="agency"
            links={[...AGENCY_SITE_CONFIG.navLinks]}
            serviceMenu={AGENCY_SITE_CONFIG.serviceMenu}
            portfolioMenu={AGENCY_SITE_CONFIG.portfolioMenu}
            cta={{
              label: "Chat Sekarang",
              href: waCta,
              external: true,
            }}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter
            brandPrimary="JuruKode"
            brandSecondary="Technology"
            description={AGENCY_SITE_CONFIG.description}
            socials={[...AGENCY_SITE_CONFIG.socials]}
            columns={[...AGENCY_SITE_CONFIG.footerColumns]}
            contact={{
              email,
              phone: `+${phoneDigits}`,
              address: AGENCY_SITE_CONFIG.address,
            }}
            newsletter={AGENCY_SITE_CONFIG.newsletter}
            copyrightText={`© ${new Date().getFullYear()} ${AGENCY_SITE_CONFIG.legalName}. Seluruh hak cipta dilindungi.`}
          />
          <FloatingWhatsAppButton
            whatsappPhone={phoneDigits}
            brandName={AGENCY_SITE_CONFIG.brandName}
            label="Chat Admin WA"
          />
        </MotionProvider>
      </body>
    </html>
  );
}
