import type { ShowcaseItem } from "@jurukode/ui";

export interface AgencyPortfolioDetail extends ShowcaseItem {
  segment: "Pemerintah" | "Korporasi" | "Agensi" | "UMKM";
  clientName: string;
  impactMetric: string;
  stack: string[];
}

export const AGENCY_PORTFOLIO: AgencyPortfolioDetail[] = [
  {
    id: "erp-distribusi",
    segment: "Korporasi",
    category: "KORPORASI • ERP & DISTRIBUSI",
    clientName: "PT Nusantara Logistik Niaga",
    title: "Sistem ERP & Manajemen Gudang Multi-Cabang Terpadu",
    description:
      "Menggantikan rekap spreadsheet terpisah menjadi satu platform ERP web dengan pemantauan stok real-time di 8 gudang regional dan penerbitan surat jalan otomatis.",
    impactMetric: "Waktu rekonsiliasi stok turun 68%",
    stack: ["Next.js", "PostgreSQL", "Node.js", "Docker"],
    href: "/jasa-pembuatan-erp",
    ctaLabel: "PELAJARI SOLUSI ERP",
    image: {
      src: "/images/showcase-1.svg",
      alt: "Antarmuka dashboard ERP manajemen gudang multi-cabang JuruKode",
    },
  },
  {
    id: "ecommerce-qris",
    segment: "UMKM",
    category: "UMKM • E-COMMERCE & PAYMENT",
    clientName: "Kopi Seduh Nusantara",
    title: "Platform Order B2B & Retail dengan Rekonsiliasi QRIS Otomatis",
    description:
      "Website toko online dan portal reseller grosir yang terintegrasi penuh dengan payment gateway QRIS & Virtual Account serta notifikasi resi otomatis ke WhatsApp.",
    impactMetric: "Konversi transaksi langsung naik 2,4x",
    stack: ["Next.js", "Midtrans API", "Webhook", "Tailwind CSS"],
    href: "/jasa-integrasi-payment-gateway",
    ctaLabel: "LIHAT SOLUSI PAYMENT",
    image: {
      src: "/images/showcase-2.svg",
      alt: "Platform e-commerce dan integrasi QRIS otomatis untuk UMKM",
    },
  },
  {
    id: "portal-pemerintah",
    segment: "Pemerintah",
    category: "PEMERINTAH • SISTEM LAYANAN PUBLIK",
    clientName: "Dinas Pelayanan Terpadu Daerah",
    title: "Portal Layanan Pengaduan & Dashboard Monitoring SLA",
    description:
      "Sistem informasi pelayanan publik dengan pelacakan status tiket transparan, disposisi lintas bidang otomatis, dan laporan kinerja bulanan untuk pimpinan.",
    impactMetric: "SLA penyelesaian laporan membaik 52%",
    stack: ["TypeScript", "React", "REST API", "PostgreSQL"],
    href: "/jasa-pembuatan-website",
    ctaLabel: "LIHAT LAYANAN WEB",
    image: {
      src: "/images/showcase-3.svg",
      alt: "Portal layanan publik dan dashboard monitoring SLA",
    },
  },
  {
    id: "ai-assistant",
    segment: "Korporasi",
    category: "KORPORASI • AI & AUTOMASI",
    clientName: "Klinik Sehat Sentosa Group",
    title: "AI Knowledge Assistant & Automasi Penjadwalan WhatsApp",
    description:
      "Asisten cerdas berbasis dokumen SOP medis dan jadwal dokter yang menjawab pertanyaan pasien otomatis sebelum diteruskan ke tim administrasi klinik.",
    impactMetric: "74% pertanyaan berulang tertangani otomatis",
    stack: ["LLM RAG", "Vector DB", "Webhook", "Next.js"],
    href: "/jasa-ai",
    ctaLabel: "EKSPLORASI JASA AI",
    image: {
      src: "/images/showcase-4.svg",
      alt: "Sistem AI knowledge assistant untuk otomasi layanan korporasi",
    },
  },
  {
    id: "aplikasi-kurir",
    segment: "Agensi",
    category: "AGENSI • APLIKASI MOBILE",
    clientName: "Karya Distribusi Kreatif",
    title: "Aplikasi Mobile Pengiriman & Verifikasi Bukti Serah Terima",
    description:
      "Aplikasi Android lapangan untuk tim kurir dan teknisi dengan pemindaian barcode, tanda tangan digital, foto geo-tagged, serta sinkronisasi mode offline.",
    impactMetric: "Akurasi pelaporan lapangan mencapai 99,4%",
    stack: ["React Native", "TypeScript", "REST API", "Cloud VPS"],
    href: "/jasa-pembuatan-aplikasi",
    ctaLabel: "LIHAT APLIKASI MOBILE",
    image: {
      src: "/images/showcase-5.svg",
      alt: "Aplikasi mobile pengiriman dan verifikasi bukti serah terima lapangan",
    },
  },
  {
    id: "design-system-fintech",
    segment: "Agensi",
    category: "AGENSI • DESAIN UI/UX",
    clientName: "Mitra Finansial Digital",
    title: "Design System Multi-Produk & Redesign Dashboard Klien",
    description:
      "Standarisasi 60+ komponen UI Figma, token aksesibilitas kontras tinggi, dan perancangan ulang alur onboarding mitra usaha.",
    impactMetric: "Waktu rilis fitur baru tim produk 2x lebih cepat",
    stack: ["Figma", "Design Tokens", "Prototyping", "UX Audit"],
    href: "/services/ui-ux-design",
    ctaLabel: "LIHAT DESAIN UI/UX",
    image: {
      src: "/images/showcase-1.svg",
      alt: "Design system multi-produk dan dashboard klien modern",
    },
  },
];
