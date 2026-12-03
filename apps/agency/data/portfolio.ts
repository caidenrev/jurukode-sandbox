import type {
  PortfolioDetailContent,
  PortfolioGalleryItem,
  PortfolioMetadataField,
  ShowcaseItem,
} from "@jurukode/ui";

export interface AgencyPortfolioDetail extends ShowcaseItem {
  slug: string;
  segment: "Pemerintah" | "Korporasi" | "Agensi" | "UMKM";
  categoryLabel: string;
  clientName: string;
  launchDate: string;
  publishedAt: string;
  impactMetric: string;
  projectUrl?: string;
  projectStatusLabel: string;
  stack: string[];
  gallery: PortfolioGalleryItem[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
}

export const AGENCY_PORTFOLIO: AgencyPortfolioDetail[] = [
  {
    id: "erp-distribusi",
    slug: "erp-distribusi",
    segment: "Korporasi",
    category: "KORPORASI • ERP & DISTRIBUSI",
    categoryLabel: "Sistem ERP & Distribusi",
    clientName: "PT Nusantara Logistik Niaga",
    launchDate: "Februari 2026",
    publishedAt: "2026-02-15",
    title: "Sistem ERP & Manajemen Gudang Multi-Cabang Terpadu",
    description:
      "Menggantikan rekap spreadsheet terpisah menjadi satu platform ERP web dengan pemantauan stok real-time di 8 gudang regional, approval pembelian berjenjang, dan penerbitan surat jalan otomatis.",
    impactMetric: "Waktu rekonsiliasi stok turun 68%",
    projectStatusLabel: "Sistem Internal Korporasi (NDA)",
    stack: ["Next.js", "PostgreSQL", "Node.js", "Docker"],
    href: "/portfolio/erp-distribusi",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/jasa-pembuatan-erp",
    relatedServiceLabel: "Pelajari Solusi ERP",
    image: {
      src: "/images/showcase-1.svg",
      alt: "Antarmuka dashboard ERP manajemen gudang multi-cabang JuruKode",
    },
    gallery: [
      {
        src: "/images/showcase-1.svg",
        alt: "Dashboard ringkasan stok nasional 8 gudang regional PT Nusantara Logistik Niaga",
      },
      {
        src: "/images/service-erp-1.svg",
        alt: "Modul pencatatan mutasi barang, purchase order, dan surat jalan otomatis",
      },
      {
        src: "/images/service-erp-2.svg",
        alt: "Laporan audit stok dan analisis perputaran inventaris real-time",
      },
      {
        src: "/images/feature-architecture.svg",
        alt: "Arsitektur role-based access control multi-cabang dan sinkronisasi database",
      },
    ],
  },
  {
    id: "ecommerce-qris",
    slug: "ecommerce-qris",
    segment: "UMKM",
    category: "UMKM • E-COMMERCE & PAYMENT",
    categoryLabel: "E-Commerce & Payment Gateway",
    clientName: "Kopi Seduh Nusantara",
    launchDate: "Januari 2026",
    publishedAt: "2026-01-20",
    title: "Platform Order B2B & Retail dengan Rekonsiliasi QRIS Otomatis",
    description:
      "Website toko online dan portal reseller grosir yang terintegrasi penuh dengan payment gateway QRIS & Virtual Account, pelacakan status pembayaran otomatis melalui webhook, serta notifikasi resi ke WhatsApp.",
    impactMetric: "Konversi transaksi langsung naik 2,4x",
    projectStatusLabel: "Produksi Live (B2B & Retail)",
    stack: ["Next.js", "Midtrans API", "Webhook", "Tailwind CSS"],
    href: "/portfolio/ecommerce-qris",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/jasa-integrasi-payment-gateway",
    relatedServiceLabel: "Pelajari Solusi Payment",
    image: {
      src: "/images/showcase-2.svg",
      alt: "Platform e-commerce dan integrasi QRIS otomatis untuk UMKM",
    },
    gallery: [
      {
        src: "/images/showcase-2.svg",
        alt: "Katalog order grosir B2B dan retail Kopi Seduh Nusantara",
      },
      {
        src: "/images/feature-payment.svg",
        alt: "Alur checkout QRIS dinamis dan Virtual Account dengan verifikasi webhook",
      },
      {
        src: "/images/service-website-1.svg",
        alt: "Dashboard manajemen reseller dan harga bertingkat per wilayah",
      },
      {
        src: "/images/service-website-2.svg",
        alt: "Tampilan mobile-friendly portal pesanan dengan notifikasi WhatsApp otomatis",
      },
    ],
  },
  {
    id: "portal-pemerintah",
    slug: "portal-pemerintah",
    segment: "Pemerintah",
    category: "PEMERINTAH • SISTEM LAYANAN PUBLIK",
    categoryLabel: "Portal Layanan Publik",
    clientName: "Dinas Pelayanan Terpadu Daerah",
    launchDate: "Desember 2025",
    publishedAt: "2025-12-10",
    title: "Portal Layanan Pengaduan & Dashboard Monitoring SLA",
    description:
      "Sistem informasi pelayanan publik dengan pelacakan status tiket transparan, disposisi lintas bidang otomatis, audit log lengkap, serta laporan kinerja SLA bulanan untuk pimpinan instansi.",
    impactMetric: "SLA penyelesaian laporan membaik 52%",
    projectStatusLabel: "Portal Instansi Daerah",
    stack: ["TypeScript", "React", "REST API", "PostgreSQL"],
    href: "/portfolio/portal-pemerintah",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/jasa-pembuatan-website",
    relatedServiceLabel: "Pelajari Jasa Website",
    image: {
      src: "/images/showcase-3.svg",
      alt: "Portal layanan publik dan dashboard monitoring SLA",
    },
    gallery: [
      {
        src: "/images/showcase-3.svg",
        alt: "Dashboard monitoring SLA penyelesaian tiket lintas bidang Dinas Pelayanan Terpadu",
      },
      {
        src: "/images/service-website-1.svg",
        alt: "Portal pengajuan layanan publik responsif dan mudah diakses warga",
      },
      {
        src: "/images/feature-clean-code.svg",
        alt: "Integrasi REST API terstruktur dengan pencatatan audit log instansi",
      },
      {
        src: "/images/about-bento.svg",
        alt: "Ringkasan metrik performa pelayanan publik dan waktu respons rata-rata",
      },
    ],
  },
  {
    id: "ai-assistant",
    slug: "ai-assistant",
    segment: "Korporasi",
    category: "KORPORASI • AI & AUTOMASI",
    categoryLabel: "AI & Automasi Bisnis",
    clientName: "Klinik Sehat Sentosa Group",
    launchDate: "November 2025",
    publishedAt: "2025-11-18",
    title: "AI Knowledge Assistant & Automasi Penjadwalan WhatsApp",
    description:
      "Asisten cerdas berbasis dokumen SOP medis dan jadwal praktik dokter multi-cabang yang menjawab pertanyaan pasien secara akurat sebelum melakukan eskalasi terstruktur ke tim administrasi klinik.",
    impactMetric: "74% pertanyaan berulang tertangani otomatis",
    projectStatusLabel: "Produksi Internal & WhatsApp Bot",
    stack: ["LLM RAG", "Vector DB", "Webhook", "Next.js"],
    href: "/portfolio/ai-assistant",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/jasa-ai",
    relatedServiceLabel: "Pelajari Jasa AI",
    image: {
      src: "/images/showcase-4.svg",
      alt: "Sistem AI knowledge assistant untuk otomasi layanan korporasi",
    },
    gallery: [
      {
        src: "/images/showcase-4.svg",
        alt: "Panel kontrol AI Knowledge Assistant dan antrean eskalasi tim administrasi",
      },
      {
        src: "/images/service-ai-1.svg",
        alt: "Pipeline Retrieval-Augmented Generation berbasis dokumen SOP internal klinik",
      },
      {
        src: "/images/service-ai-2.svg",
        alt: "Integrasi penjadwalan janji temu dokter dan webhook WhatsApp bisnis",
      },
      {
        src: "/images/service-api-1.svg",
        alt: "Orkestrasi API antar cabang dan monitoring kuota respons real-time",
      },
    ],
  },
  {
    id: "aplikasi-kurir",
    slug: "aplikasi-kurir",
    segment: "Agensi",
    category: "AGENSI • APLIKASI MOBILE",
    categoryLabel: "Aplikasi Mobile Android & iOS",
    clientName: "Karya Distribusi Kreatif",
    launchDate: "Oktober 2025",
    publishedAt: "2025-10-08",
    title: "Aplikasi Mobile Pengiriman & Verifikasi Bukti Serah Terima",
    description:
      "Aplikasi mobile lapangan untuk tim kurir dan teknisi dengan pemindaian barcode, tanda tangan digital di layar, foto geo-tagged, serta sinkronisasi antrean otomatis saat koneksi kembali stabil.",
    impactMetric: "Akurasi pelaporan lapangan mencapai 99,4%",
    projectStatusLabel: "Aplikasi Operasional Lapangan",
    stack: ["React Native", "TypeScript", "REST API", "Cloud VPS"],
    href: "/portfolio/aplikasi-kurir",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/jasa-pembuatan-aplikasi",
    relatedServiceLabel: "Pelajari Aplikasi Mobile",
    image: {
      src: "/images/showcase-5.svg",
      alt: "Aplikasi mobile pengiriman dan verifikasi bukti serah terima lapangan",
    },
    gallery: [
      {
        src: "/images/showcase-5.svg",
        alt: "Tampilan daftar rute pengiriman dan pemindaian barcode di aplikasi mobile",
      },
      {
        src: "/images/service-mobile-1.svg",
        alt: "Layar tanda tangan digital dan unggah bukti serah terima geo-tagged",
      },
      {
        src: "/images/service-mobile-2.svg",
        alt: "Mekanisme sinkronisasi mode offline dan panel pelacakan tim operasional",
      },
      {
        src: "/images/feature-support.svg",
        alt: "Dukungan pemantauan release dan dokumentasi API untuk tim internal",
      },
    ],
  },
  {
    id: "design-system-fintech",
    slug: "design-system-fintech",
    segment: "Agensi",
    category: "AGENSI • DESAIN UI/UX",
    categoryLabel: "Desain UI/UX & Design System",
    clientName: "Mitra Finansial Digital",
    launchDate: "September 2025",
    publishedAt: "2025-09-12",
    title: "Design System Multi-Produk & Redesign Dashboard Klien",
    description:
      "Standarisasi 60+ komponen UI Figma, token aksesibilitas kontras tinggi, dokumentasi state interaksi, serta perancangan ulang alur onboarding mitra usaha agar konsisten di seluruh lini produk.",
    impactMetric: "Waktu rilis fitur baru tim produk 2x lebih cepat",
    projectStatusLabel: "Design System Figma & Web",
    stack: ["Figma", "Design Tokens", "Prototyping", "UX Audit"],
    href: "/portfolio/design-system-fintech",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/services/ui-ux-design",
    relatedServiceLabel: "Pelajari Desain UI/UX",
    image: {
      src: "/images/showcase-1.svg",
      alt: "Design system multi-produk dan dashboard klien modern",
    },
    gallery: [
      {
        src: "/images/showcase-1.svg",
        alt: "Redesign dashboard utama mitra usaha dengan hierarki metrik yang jernih",
      },
      {
        src: "/images/process-overview.svg",
        alt: "Alur onboarding mitra yang diringkas dan divalidasi dengan usability audit",
      },
      {
        src: "/images/service-website-2.svg",
        alt: "Pustaka komponen UI terstandarisasi dan token responsif lintas perangkat",
      },
      {
        src: "/images/why-choose-us.svg",
        alt: "Dokumentasi handoff Figma ke frontend engineering untuk mempercepat rilis",
      },
    ],
  },
];

export function getAgencyPortfolioBySlug(
  slug: string,
): AgencyPortfolioDetail | undefined {
  return AGENCY_PORTFOLIO.find((item) => item.slug === slug || item.id === slug);
}

export function toAgencyPortfolioDetailContent(
  item: AgencyPortfolioDetail,
): PortfolioDetailContent {
  const metadata: PortfolioMetadataField[] = [
    { label: "Klien", value: item.clientName },
    { label: "Kategori", value: item.categoryLabel },
    { label: "Peluncuran", value: item.launchDate },
    { label: "Dampak", value: item.impactMetric },
    {
      label: "Tautan Proyek",
      value: item.projectStatusLabel,
      ...(item.projectUrl ? { href: item.projectUrl, external: true } : {}),
    },
  ];

  return {
    slug: item.slug,
    title: item.title,
    category: item.category,
    description: item.description,
    ...(item.projectUrl ? { previewUrl: item.projectUrl } : {}),
    metadata,
    tags: item.stack.map((tech) => tech.toUpperCase()),
    gallery: item.gallery,
    relatedServiceHref: item.relatedServiceHref,
    relatedServiceLabel: item.relatedServiceLabel,
  };
}
