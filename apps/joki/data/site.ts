import {
  buildWhatsAppUrl,
  normalizeIndonesianPhone,
  normalizeSiteUrl,
} from "@jurukode/seo";
import type {
  ContactInfoItem,
  FooterLinkColumn,
  NavLinkItem,
  PortfolioMenuConfig,
  ServiceMenuConfig,
  SocialLinkItem,
} from "@jurukode/ui";

export function getJokiSiteUrl(): string {
  return normalizeSiteUrl(
    process.env.NEXT_PUBLIC_JOKI_URL ?? process.env.NEXT_PUBLIC_SITE_URL,
    "https://joki.jurukode.id",
  );
}

export function getJokiWhatsAppPhone(): string {
  return normalizeIndonesianPhone(
    process.env.NEXT_PUBLIC_JOKI_WA_NUMBER ?? process.env.NEXT_PUBLIC_WA_NUMBER,
  );
}

export function getJokiEmail(): string {
  const raw =
    process.env.NEXT_PUBLIC_JOKI_EMAIL?.trim() ??
    process.env.NEXT_PUBLIC_EMAIL?.trim();
  return raw && raw.length > 0 ? raw : "joki@jurukode.id";
}

export function getJokiWhatsAppCta(customText?: string): string {
  return buildWhatsAppUrl({
    phone: getJokiWhatsAppPhone(),
    brandName: "JuruKode Joki",
    intent: "konsultasi",
    customText,
  });
}

export const JOKI_SITE_CONFIG = {
  brandName: "JuruKode Joki",
  legalName: "JuruKode Joki",
  tagline:
    "Jasa Joki Tugas IT, Coding, Skripsi, Web, Mobile, IoT & Machine Learning Terpercaya",
  description:
    "Layanan pengerjaan dan pendampingan teknis untuk mahasiswa & peserta proyek IT: website, aplikasi mobile, IoT, machine learning, skripsi IT, UI/UX, diagram sistem, hingga deploy hosting.",
  siteUrl: "https://joki.jurukode.id",
  defaultEmail: "joki@jurukode.id",
  defaultPhoneDisplay: "+62 851-0000-0000",
  address: "Bandung, Yogyakarta & Jakarta (Layanan Online Seluruh Indonesia)",
  operatingHours: "Setiap Hari, 08.00 – 23.00 WIB",
  announcementItems: [
    "Konsultasi Gratis via WA",
    "44 Paket Mulai Rp 10rb",
    "Privasi Aman & Bimbingan Sidang",
  ],
  navLinks: [
    { label: "Harga", href: "/harga" },
    { label: "Testimoni", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
  ] satisfies NavLinkItem[],
  serviceMenu: {
    label: "Layanan",
    cards: [
      {
        title: "Joki Website",
        description:
          "Landing page, sistem CRUD fullstack Laravel/Next.js, hingga website skripsi siap demo.",
        href: "/joki-web",
        badge: "Populer",
      },
      {
        title: "Joki Aplikasi Mobile",
        description:
          "Aplikasi Android & Flutter + REST API untuk tugas besar maupun tugas akhir.",
        href: "/joki-aplikasi",
      },
      {
        title: "Joki IoT",
        description:
          "Wiring ESP32/Arduino, pembacaan sensor real-time, hingga dashboard cloud IoT.",
        href: "/joki-iot",
      },
      {
        title: "Joki Skripsi IT",
        description:
          "Pendampingan BAB 1–5, aplikasi sistem skripsi, olah data, dan simulasi sidang.",
        href: "/skripsi",
        badge: "Terlaris",
      },
    ],
    quickLinksTitle: "Layanan Lainnya",
    quickLinks: [
      { label: "Joki Machine Learning", href: "/joki-machine-learning" },
      { label: "Joki Tugas IT", href: "/joki-tugas-it" },
      { label: "Joki Coding", href: "/joki-coding" },
      { label: "Joki UI/UX", href: "/joki-ui-ux" },
      { label: "Joki Diagram Sistem", href: "/joki-diagram-sistem" },
      { label: "Joki Database & BE", href: "/joki-database-be" },
      { label: "Setup Domain & Hosting", href: "/setup-domain-hosting" },
    ],
    footerLink: {
      label: "Konsultasi Gratis →",
      href: getJokiWhatsAppCta(),
      external: true,
    },
  } satisfies ServiceMenuConfig,
  portfolioMenu: {
    label: "Portofolio",
    segments: ["Skripsi IT", "Web & Mobile", "IoT", "Machine Learning", "Tugas Kuliah"],
    cards: [
      {
        title: "Sistem Informasi Skripsi & Manajemen Kampus",
        description:
          "Aplikasi web fullstack Next.js & Laravel lengkap dengan auth multi-role dan ekspor PDF.",
        href: "/portfolio#skripsi-web-akademik",
      },
      {
        title: "Deteksi Penyakit Daun CNN & Streamlit",
        description:
          "Model Computer Vision berbasis TensorFlow dengan akurasi evaluasi 94,6% dan web demo.",
        href: "/portfolio#ml-computer-vision",
      },
      {
        title: "Smart Greenhouse IoT ESP32 & MQTT",
        description:
          "Monitoring suhu, kelembapan tanah, dan aktuator pompa otomatis via dashboard web.",
        href: "/portfolio#iot-smart-greenhouse",
      },
      {
        title: "Aplikasi Mobile Presensi QR & Geolocation",
        description:
          "Aplikasi Flutter Android terhubung REST API backend untuk tugas akhir & proyek semester.",
        href: "/portfolio#mobile-presensi-flutter",
      },
    ],
    footerLink: {
      label: "Lihat Semua Portofolio",
      href: "/portfolio",
    },
  } satisfies PortfolioMenuConfig,
  footerColumns: [
    {
      title: "LAYANAN POPULER",
      links: [
        { label: "Joki Website", href: "/joki-web" },
        { label: "Joki Aplikasi Mobile", href: "/joki-aplikasi" },
        { label: "Joki IoT & Hardware", href: "/joki-iot" },
        { label: "Joki Skripsi IT", href: "/skripsi" },
        { label: "Joki Machine Learning", href: "/joki-machine-learning" },
        { label: "Joki Tugas IT & Coding", href: "/joki-tugas-it" },
      ],
    },
    {
      title: "SPESIALIS & INFORMASI",
      links: [
        { label: "Joki Coding", href: "/joki-coding" },
        { label: "Joki UI/UX Figma", href: "/joki-ui-ux" },
        { label: "Joki Diagram Sistem", href: "/joki-diagram-sistem" },
        { label: "Joki Database & Backend", href: "/joki-database-be" },
        { label: "Setup Domain & Hosting", href: "/setup-domain-hosting" },
        { label: "Daftar 44 Paket Harga", href: "/harga" },
      ],
    },
  ] satisfies FooterLinkColumn[],
  socials: [
    {
      label: "Instagram @jurukodejoki",
      href: "https://instagram.com/jurukodejoki",
      platform: "instagram",
    },
    {
      label: "TikTok @jurukodejoki",
      href: "https://tiktok.com/@jurukodejoki",
      platform: "tiktok",
    },
    {
      label: "GitHub @jurukodejoki",
      href: "https://github.com/jurukodejoki",
      platform: "github",
    },
    {
      label: "YouTube @jurukodejoki",
      href: "https://youtube.com/@jurukodejoki",
      platform: "youtube",
    },
  ] satisfies SocialLinkItem[],
  ecosystemLink: {
    label: "Situs oleh",
    brandText: "JuruKode",
    href: "https://jurukode.id",
  },
  newsletter: {
    title: "TIPS SKRIPSI & CODING",
    placeholder: "Email mahasiswa Anda...",
    submitLabel: "Gabung",
    successMessage:
      "Sip! Email kamu sudah tercatat untuk menerima cheat-sheet skripsi & demo coding dari JuruKode Joki.",
  },
  serviceOptionsForConsultation: [
    "Joki Website / Web App",
    "Joki Skripsi & TA IT (BAB 1–5 / Program)",
    "Joki Aplikasi Mobile Android / Flutter",
    "Joki Machine Learning / Deep Learning / NLP",
    "Joki IoT, ESP32, Arduino & Dashboard",
    "Joki Tugas Praktikum / Coding / Fix Bug",
    "Joki Desain UI/UX Figma",
    "Joki Diagram UML / Flowmap / ERD / SRS",
    "Setup Domain, Hosting & Deploy VPS",
  ],
} as const;

export function getJokiEcosystemLink() {
  return {
    ...JOKI_SITE_CONFIG.ecosystemLink,
    href: normalizeSiteUrl(
      process.env.NEXT_PUBLIC_AGENCY_URL,
      JOKI_SITE_CONFIG.ecosystemLink.href,
    ),
  };
}

export function getJokiServiceMenu(): ServiceMenuConfig {
  return {
    ...JOKI_SITE_CONFIG.serviceMenu,
    footerLink: {
      label: "Konsultasi Gratis →",
      href: getJokiWhatsAppCta(),
      external: true,
    },
  };
}

export function getJokiContactItems(): ContactInfoItem[] {
  const email = getJokiEmail();
  const phoneDigits = getJokiWhatsAppPhone();
  const waHref = getJokiWhatsAppCta();

  return [
    {
      label: "WhatsApp Admin Fast Response",
      value: `+${phoneDigits} (Online 08.00–23.00 WIB)`,
      href: waHref,
    },
    {
      label: "Email Dukungan",
      value: email,
      href: `mailto:${email}`,
    },
    {
      label: "Jam Layanan Mahasiswa",
      value: JOKI_SITE_CONFIG.operatingHours,
    },
    {
      label: "Jangkauan",
      value: JOKI_SITE_CONFIG.address,
    },
  ];
}
