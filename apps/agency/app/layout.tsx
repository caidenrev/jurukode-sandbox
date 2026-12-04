import type { Metadata } from "next";
import { Anton, DM_Sans, Plus_Jakarta_Sans, Poppins } from "next/font/google";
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
  getAgencyNavLinks,
  getAgencySiteUrl,
} from "@/data/site";
import { getAgencyResolvedSettings } from "@/lib/cms";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const settings = await getAgencyResolvedSettings();
  const { email, phoneDigits, announcementItems, legalName, brandName, address, description } =
    settings;
  const waCta = settings.getWaCta();

  const organizationJsonLd = buildOrganizationJsonLd({
    name: legalName,
    url: settings.siteUrl,
    logoUrl: `${settings.siteUrl}/opengraph-image`,
    email,
    telephone: `+${phoneDigits}`,
    sameAs: AGENCY_SITE_CONFIG.socials.map((s) => s.href),
  });

  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${anton.variable} ${dmSans.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#111827] font-sans">
        <JsonLdScript data={organizationJsonLd} />
        <MotionProvider>
          <AnnouncementBar items={announcementItems} />
          <SiteHeader
            variant="agency"
            links={getAgencyNavLinks()}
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
            description={description}
            socials={[...AGENCY_SITE_CONFIG.socials]}
            columns={[...AGENCY_SITE_CONFIG.footerColumns]}
            contact={{
              email,
              phone: `+${phoneDigits}`,
              address,
            }}
            newsletter={AGENCY_SITE_CONFIG.newsletter}
            copyrightText={`© ${new Date().getFullYear()} ${legalName}. Seluruh hak cipta dilindungi.`}
          />
          <FloatingWhatsAppButton
            whatsappPhone={phoneDigits}
            brandName={brandName}
            label="Chat Admin WA"
          />
        </MotionProvider>
      </body>
    </html>
  );
}
