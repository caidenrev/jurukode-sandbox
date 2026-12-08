import { buildWhatsAppUrl, normalizeIndonesianPhone, normalizeSiteUrl } from "@jurukode/seo";
import type {
  ContactInfoItem,
  FooterLinkColumn,
  NavLinkItem,
  PortfolioMenuConfig,
  ServiceMenuConfig,
  SocialLinkItem,
} from "@jurukode/ui";

export function getAgencySiteUrl(): string {
  return normalizeSiteUrl(
    process.env.NEXT_PUBLIC_AGENCY_URL ?? process.env.NEXT_PUBLIC_SITE_URL,
    "https://jurukode.id",
  );
}

export function getAgencyJokiStorefrontUrl(): string {
  return normalizeSiteUrl(
    process.env.NEXT_PUBLIC_JOKI_URL,
    "https://jurujoki.vercel.app",
  );
}

export function getAgencyJokiWhatsAppCta(): string {
  const phone = normalizeIndonesianPhone(
    process.env.NEXT_PUBLIC_JOKI_WA_NUMBER ?? process.env.NEXT_PUBLIC_WA_NUMBER,
  );
  return buildWhatsAppUrl({
    phone,
    brandName: "JuruKode Joki",
    intent: "konsultasi",
    customText:
      "Halo min JuruKode Joki! Lagi butuh bantuan tugas coding / skripsi nih, boleh spill detailnya?",
  });
}

export function getAgencyWhatsAppPhone(): string {
  return normalizeIndonesianPhone(process.env.NEXT_PUBLIC_WA_NUMBER);
}

export function getAgencyEmail(): string {
  const raw = process.env.NEXT_PUBLIC_EMAIL?.trim();
  return raw && raw.length > 0 ? raw : "halo@jurukode.id";
}

export function getAgencyWhatsAppCta(customText?: string): string {
  return buildWhatsAppUrl({
    phone: getAgencyWhatsAppPhone(),
    brandName: "JuruKode",
    intent: "konsultasi",
    customText,
  });
}

export const AGENCY_SITE_CONFIG = {
  brandName: "JuruKode",
  legalName: "JuruKode Technology",
  tagline: "Partner Pengembangan Software Bisnis, ERP & AI Terpercaya untuk UMKM hingga Enterprise",
  description:
    "JuruKode Technology adalah software house B2B di Indonesia yang membantu UMKM, korporasi, dan instansi membangun website profesional, sistem ERP/CRM, aplikasi mobile, integrasi payment gateway, dan automasi AI.",
  siteUrl: "https://jurukode.id",
  defaultEmail: "halo@jurukode.id",
  defaultPhoneDisplay: "+62 851-0000-0000",
  address: "Jakarta & Bandung, Indonesia (Layanan Remote Seluruh Indonesia)",
  operatingHours: "Senin – Sabtu, 09.00 – 20.00 WIB",
  announcementItems: [
    "Upscale Bisnis Mulai Rp 200rb",
    "Konsultasi Gratis via WA",
    "Garansi Pasca-Rilis",
    "Full Source Code Milik Klien",
  ],
  navLinks: [
    { label: "Tentang", href: "/about" },
    { label: "Harga", href: "/harga" },
    { label: "Blog", href: "/blog" },
  ] satisfies NavLinkItem[],
  serviceMenu: {
    label: "Layanan",
    cards: [
      {
        title: "Pengembangan Website",
        description:
          "Company profile berkecepatan tinggi, katalog produk B2B, dan toko online custom SEO-ready.",
        href: "/jasa-pembuatan-website",
        badge: "Populer",
      },
      {
        title: "Pengembangan Aplikasi Mobile",
        description:
          "Aplikasi Android dan iOS cross-platform untuk operasional lapangan, kurir, dan pelanggan.",
        href: "/jasa-pembuatan-aplikasi",
      },
      {
        title: "Machine Learning & AI",
        description:
          "Chatbot CS internal, automasi dokumen berbasis LLM, dan sistem analitik prediktif bisnis.",
        href: "/jasa-ai",
        badge: "AI",
      },
      {
        title: "Desain UI/UX",
        description:
          "Riset alur pengguna, wireframe interaktif Figma, hingga design system siap pakai tim engineering.",
        href: "/services/ui-ux-design",
      },
    ],
    quickLinksTitle: "Sistem Bisnis & Integrasi",
    quickLinks: [
      { label: "ERP & Sistem Bisnis", href: "/jasa-pembuatan-erp" },
      {
        label: "API & Payment Gateway",
        href: "/jasa-integrasi-payment-gateway",
      },
    ],
    footerLink: {
      label: "Lihat Semua Testimoni",
      href: "/testimonials",
    },
  } satisfies ServiceMenuConfig,
  portfolioMenu: {
    label: "Portofolio",
    segments: ["Semua Klien", "Pemerintah", "Korporasi", "Agensi", "UMKM"],
    cards: [
      {
        title: "Portal B2B & ERP Distribusi Nasional",
        description:
          "Digitalisasi stok multi-gudang, invoice otomatis, dan pelacakan armada untuk distributor FMCG.",
        href: "/portfolio#erp-distribusi",
      },
      {
        title: "E-Commerce & Integrasi QRIS/VA Otomatis",
        description:
          "Platform transaksi retail dengan rekonsiliasi webhook real-time dan notifikasi WhatsApp.",
        href: "/portfolio#ecommerce-qris",
      },
      {
        title: "Sistem Informasi Layanan Publik Daerah",
        description:
          "Portal pengaduan warga dan dashboard monitoring SLA lintas dinas berbasis cloud.",
        href: "/portfolio#portal-pemerintah",
      },
      {
        title: "AI Knowledge Assistant Layanan Korporat",
        description:
          "Asisten RAG internal untuk mempercepat pencarian SOP dan eskalasi tiket pelanggan.",
        href: "/portfolio#ai-assistant",
      },
    ],
    footerLink: {
      label: "Lihat Semua Studi Kasus",
      href: "/portfolio",
    },
  } satisfies PortfolioMenuConfig,
  footerColumns: [
    {
      title: "LAYANAN",
      links: [
        { label: "Pembuatan Website", href: "/jasa-pembuatan-website" },
        { label: "Aplikasi Mobile", href: "/jasa-pembuatan-aplikasi" },
        { label: "Desain UI/UX", href: "/services/ui-ux-design" },
        { label: "AI & Automasi", href: "/jasa-ai" },
        { label: "ERP & Sistem Bisnis", href: "/jasa-pembuatan-erp" },
        {
          label: "API & Payment Gateway",
          href: "/jasa-integrasi-payment-gateway",
        },
      ],
    },
    {
      title: "TENTANG",
      links: [
        { label: "Tentang JuruKode", href: "/about" },
        { label: "Portofolio Klien", href: "/portfolio" },
        { label: "Testimoni Bisnis", href: "/testimonials" },
        { label: "Daftar Harga", href: "/harga" },
        { label: "Blog & Insight", href: "/blog" },
      ],
    },
  ] satisfies FooterLinkColumn[],
  socials: [
    {
      label: "Instagram @jurukode.id",
      href: "https://instagram.com/jurukode.id",
      platform: "instagram",
    },
    {
      label: "LinkedIn JuruKode",
      href: "https://linkedin.com/company/jurukode-id",
      platform: "linkedin",
    },
    {
      label: "GitHub JuruKode",
      href: "https://github.com/jurukode-id",
      platform: "github",
    },
    {
      label: "YouTube JuruKode",
      href: "https://youtube.com/@jurukode.id",
      platform: "youtube",
    },
  ] satisfies SocialLinkItem[],
  newsletter: {
    title: "INSIGHT TEKNOLOGI BISNIS",
    placeholder: "Email kantor Anda...",
    submitLabel: "Langganan",
    successMessage:
      "Terima kasih! Email Anda tercatat untuk menerima panduan digitalisasi bisnis dari JuruKode.",
  },
  serviceOptionsForConsultation: [
    "Website & Company Profile",
    "Sistem Informasi & ERP/CRM",
    "Aplikasi Mobile Android / iOS",
    "AI Chatbot & Automasi Bisnis",
    "Desain UI/UX & Design System",
    "Integrasi API & Payment Gateway",
    "Maintenance & Cloud VPS",
  ],
} as const;

export function getAgencyNavLinks(): NavLinkItem[] {
  return [
    ...AGENCY_SITE_CONFIG.navLinks,
    {
      label: "JuruKode Joki",
      href: getAgencyJokiStorefrontUrl(),
      external: true,
      badge: "Mahasiswa",
    },
  ];
}

export function getAgencyContactItems(): ContactInfoItem[] {
  const email = getAgencyEmail();
  const phoneDigits = getAgencyWhatsAppPhone();
  const waHref = getAgencyWhatsAppCta();

  return [
    {
      label: "WhatsApp Konsultasi",
      value: `+${phoneDigits} (Fast Response)`,
      href: waHref,
    },
    {
      label: "Email Bisnis",
      value: email,
      href: `mailto:${email}`,
    },
    {
      label: "Jam Operasional",
      value: AGENCY_SITE_CONFIG.operatingHours,
    },
    {
      label: "Cakupan Layanan",
      value: AGENCY_SITE_CONFIG.address,
    },
  ];
}
