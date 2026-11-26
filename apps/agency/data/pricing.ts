import type { PricingPackage } from "@jurukode/ui";

export const AGENCY_PRICING_CATEGORIES = [
  "Website & Company Profile",
  "Sistem Informasi & ERP",
  "Aplikasi Mobile",
  "AI & Automasi Bisnis",
  "Desain UI/UX Produk",
  "API & Payment Gateway",
  "Cloud & Maintenance",
] as const;

export const AGENCY_PACKAGES: PricingPackage[] = [
  // 1. Website & Company Profile (4)
  {
    id: "pkg-starter-website",
    name: "Paket Starter Website",
    category: "Website & Company Profile",
    price: 2_000_000,
    priceLabel: "Rp 2.000.000",
    description:
      "Landing page atau company profile ringkas untuk UMKM yang ingin tampil kredibel dan cepat terindeks Google.",
    turnaround: "5–7 hari kerja",
    features: [
      "Desain responsif mobile-first hingga 5 section utama",
      "Integrasi tombol konsultasi WhatsApp otomatis",
      "Optimasi SEO on-page dasar & Google Indexing",
      "Gratis setup domain, SSL, dan deploy awal",
    ],
  },
  {
    id: "pkg-business-website",
    name: "Paket Business Website",
    category: "Website & Company Profile",
    price: 3_500_000,
    priceLabel: "Rp 3.500.000",
    recommended: true,
    description:
      "Website perusahaan multi-halaman dengan CMS artikel, performa Core Web Vitals tinggi, dan struktur SEO B2B.",
    turnaround: "10–14 hari kerja",
    features: [
      "Hingga 8 halaman terstruktur + blog SEO-ready",
      "Schema markup Organization & BreadcrumbList",
      "Form lead terhubung langsung ke WhatsApp & email",
      "Garansi pemeliharaan & perbaikan bug 30 hari",
    ],
  },
  {
    id: "pkg-katalog-b2b",
    name: "Website Katalog B2B & Company Profile",
    category: "Website & Company Profile",
    price: 2_500_000,
    priceLabel: "Rp 2.500.000",
    description:
      "Website katalog produk atau jasa B2B dengan fitur filter kategori dan pengajuan penawaran RFQ via WhatsApp.",
    turnaround: "7–10 hari kerja",
    features: [
      "Manajemen kategori & spesifikasi produk terstruktur",
      "Tombol Request for Quotation langsung ke WhatsApp sales",
      "Desain editorial modern sesuai identitas brand",
      "Dokumentasi panduan pengelolaan konten untuk tim",
    ],
  },
  {
    id: "pkg-ecommerce-custom",
    name: "E-Commerce Custom & Payment Gateway",
    category: "Website & Company Profile",
    price: 5_000_000,
    priceLabel: "Rp 5.000.000",
    recommended: true,
    description:
      "Toko online custom tanpa komisi marketplace, lengkap dengan keranjang belanja, ongkir otomatis, dan QRIS/VA.",
    turnaround: "14–21 hari kerja",
    features: [
      "Integrasi Midtrans / Xendit (QRIS, Virtual Account, E-Wallet)",
      "Dashboard kelola produk, stok, promo, dan status resi",
      "Notifikasi pesanan otomatis ke pelanggan & admin",
      "Arsitektur Next.js cepat dengan keamanan SSL penuh",
    ],
  },

  // 2. Sistem Informasi & ERP (4)
  {
    id: "pkg-web-application",
    name: "Paket Web Application",
    category: "Sistem Informasi & ERP",
    price: 10_000_000,
    priceLabel: "Rp 10.000.000",
    description:
      "Aplikasi web custom untuk otomasi alur kerja internal, manajemen klien, persetujuan bertingkat, dan pelaporan.",
    turnaround: "3–5 minggu",
    features: [
      "Hak akses multi-role (RBAC) & audit trail aktivitas",
      "Relasi database PostgreSQL terstruktur & aman",
      "Ekspor laporan PDF / Excel sesuai format perusahaan",
      "Source code penuh & dokumentasi API/database",
    ],
  },
  {
    id: "pkg-custom-enterprise",
    name: "Paket Custom System / Enterprise",
    category: "Sistem Informasi & ERP",
    price: 15_000_000,
    priceLabel: "Rp 15.000.000",
    description:
      "Sistem informasi skala enterprise multi-cabang dengan integrasi antar departemen dan SLA dukungan teknis khusus.",
    turnaround: "5–8 minggu",
    features: [
      "Arsitektur modular multi-cabang & sinkronisasi real-time",
      "Integrasi dengan sistem akuntansi, POS, atau HR eksisting",
      "Automated testing & pipeline deployment staging/produksi",
      "Pendampingan onboarding tim & garansi support 60 hari",
    ],
  },
  {
    id: "pkg-si-dashboard",
    name: "Sistem Informasi & Dashboard Operasional",
    category: "Sistem Informasi & ERP",
    price: 5_000_000,
    priceLabel: "Rp 5.000.000",
    recommended: true,
    description:
      "Dashboard operasional terpusat untuk memantau penjualan, inventaris, dan KPI harian tim dalam satu layar.",
    turnaround: "2–3 minggu",
    features: [
      "Visualisasi grafik KPI, stok masuk/keluar, dan omzet",
      "Filter periode & pencarian data berkecepatan tinggi",
      "Login aman untuk manajemen dan staf operasional",
      "Siap diakses dari desktop maupun tablet lapangan",
    ],
  },
  {
    id: "pkg-erp-crm-enterprise",
    name: "Custom ERP & CRM Enterprise",
    category: "Sistem Informasi & ERP",
    price: 12_000_000,
    priceLabel: "Rp 12.000.000",
    description:
      "Modul ERP & CRM terpadu mencakup pipeline penjualan, pengadaan, gudang, hingga penagihan otomatis.",
    turnaround: "4–6 minggu",
    features: [
      "6 modul terintegrasi: CRM, Purchasing, Gudang, Billing, HR, Laporan",
      "Peringatan stok minimum & jatuh tempo invoice otomatis",
      "Desain workflow disesuaikan 100% dengan SOP bisnis Anda",
      "Pelatihan pengguna & dokumen SOP digital",
    ],
  },

  // 3. Aplikasi Mobile (2)
  {
    id: "pkg-mobile-android",
    name: "Aplikasi Mobile Bisnis Android",
    category: "Aplikasi Mobile",
    price: 8_000_000,
    priceLabel: "Rp 8.000.000",
    recommended: true,
    description:
      "Aplikasi Android native/React Native untuk tim sales lapangan, kurir, absensi GPS, atau aplikasi pelanggan.",
    turnaround: "3–5 minggu",
    features: [
      "UI responsif Android + integrasi kamera, GPS, & push notif",
      "Sinkronisasi REST API dengan panel admin web",
      "Dukungan mode offline-first untuk area sinyal terbatas",
      "Bantuan proses rilis ke Google Play Store",
    ],
  },
  {
    id: "pkg-mobile-cross-platform",
    name: "Cross-Platform Mobile Android & iOS",
    category: "Aplikasi Mobile",
    price: 14_000_000,
    priceLabel: "Rp 14.000.000",
    description:
      "Satu codebase modern untuk aplikasi Android dan iOS sekaligus dengan performa halus dan pengalaman konsisten.",
    turnaround: "5–7 minggu",
    features: [
      "Build produksi untuk Google Play Store & Apple App Store",
      "Autentikasi biometrik, notifikasi real-time, & analitik",
      "Design system mobile terpadu dengan backend scalable",
      "Garansi pemeliharaan & penyesuaian OS 45 hari",
    ],
  },

  // 4. AI & Automasi Bisnis (2)
  {
    id: "pkg-ai-chatbot",
    name: "AI Chatbot & Knowledge Assistant",
    category: "AI & Automasi Bisnis",
    price: 6_000_000,
    priceLabel: "Rp 6.000.000",
    recommended: true,
    description:
      "Asisten AI berbasis dokumen perusahaan (RAG) yang menjawab pertanyaan pelanggan dan staf secara akurat 24/7.",
    turnaround: "2–3 minggu",
    features: [
      "Indeks SOP, katalog produk, & FAQ perusahaan ke vector DB",
      "Integrasi ke widget web atau WhatsApp Business API",
      "Guardrail jawaban akurat dengan sitasi sumber dokumen",
      "Dashboard monitoring riwayat percakapan & handoff ke CS",
    ],
  },
  {
    id: "pkg-ml-vision-api",
    name: "Custom Machine Learning & Vision API",
    category: "AI & Automasi Bisnis",
    price: 9_500_000,
    priceLabel: "Rp 9.500.000",
    description:
      "Pengembangan model prediksi permintaan, OCR dokumen faktur, atau deteksi kualitas visual via API terintegrasi.",
    turnaround: "3–5 minggu",
    features: [
      "Pipeline preprocessing data, training, & evaluasi metrik",
      "Serving API container Docker siap integrasi ke ERP/Web",
      "Endpoint retrain terjadwal & logging akurasi model",
      "Dokumentasi teknis arsitektur & cara penggunaan API",
    ],
  },

  // 5. Desain UI/UX Produk (2)
  {
    id: "pkg-uiux-landing",
    name: "Desain UI/UX Landing & Company Profile",
    category: "Desain UI/UX Produk",
    price: 2_000_000,
    priceLabel: "Rp 2.000.000",
    description:
      "Perancangan tampilan website bisnis di Figma yang fokus pada kejelasan pesan, hierarki visual, dan konversi WhatsApp.",
    turnaround: "5–7 hari kerja",
    features: [
      "Desain desktop & mobile di Figma lengkap dengan prototipe",
      "Audit copywriting CTA dan alur konversi pengunjung",
      "Aset ikon, ilustrasi vektor, & panduan warna brand",
      "File Figma rapi siap serah terima ke tim developer",
    ],
  },
  {
    id: "pkg-uiux-design-system",
    name: "Product UI/UX & Design System",
    category: "Desain UI/UX Produk",
    price: 4_500_000,
    priceLabel: "Rp 4.500.000",
    recommended: true,
    description:
      "Perancangan produk SaaS, dashboard, atau aplikasi mobile lengkap dengan komponen reusable dan token desain Figma.",
    turnaround: "10–14 hari kerja",
    features: [
      "User flow, wireframe, hingga 15+ layar high-fidelity",
      "Interactive prototype Figma untuk validasi stakeholder",
      "Token tipografi, warna, spacing, & state komponen lengkap",
      "Sesi handoff desain langsung bersama tim engineer",
    ],
  },

  // 6. API & Payment Gateway (2)
  {
    id: "pkg-payment-gateway",
    name: "Integrasi Payment Gateway & Webhook",
    category: "API & Payment Gateway",
    price: 3_500_000,
    priceLabel: "Rp 3.500.000",
    recommended: true,
    description:
      "Integrasi pembayaran otomatis Midtrans, Xendit, atau Duitku lengkap dengan verifikasi signature webhook dan rekonsiliasi.",
    turnaround: "5–10 hari kerja",
    features: [
      "Dukungan QRIS, Virtual Account, Transfer Bank, & E-Wallet",
      "Validasi signature webhook aman & idempotency handler",
      "Update status invoice & kirim bukti bayar otomatis",
      "Pengujian menyeluruh di mode sandbox hingga live production",
    ],
  },
  {
    id: "pkg-custom-rest-api",
    name: "Custom REST API & Backend Scalable",
    category: "API & Payment Gateway",
    price: 5_500_000,
    priceLabel: "Rp 5.500.000",
    description:
      "Pembangunan layanan backend terstruktur dengan dokumentasi OpenAPI, autentikasi JWT/OAuth, dan rate limiting.",
    turnaround: "2–3 minggu",
    features: [
      "Endpoint RESTful terstandar dengan validasi skema ketat",
      "Dokumentasi interaktif Swagger / OpenAPI 3.0",
      "Optimasi query database & caching untuk beban tinggi",
      "Automated integration test untuk endpoint kritikal",
    ],
  },

  // 7. Cloud & Maintenance (1)
  {
    id: "pkg-cloud-maintenance",
    name: "Maintenance Website & Cloud VPS",
    category: "Cloud & Maintenance",
    price: 1_000_000,
    priceLabel: "Rp 1.000.000",
    recommended: true,
    description:
      "Pemeliharaan berkala, pemantauan uptime, backup harian otomatis, dan optimasi keamanan server produksi Anda.",
    turnaround: "Berlangganan bulanan / per siklus",
    features: [
      "Monitoring uptime 24/7 & alert cepat via WhatsApp",
      "Backup database harian otomatis & uji pemulihan",
      "Patch keamanan dependensi, SSL, & konfigurasi Nginx/Docker",
      "Kuota pembaruan konten minor & laporan performa bulanan",
    ],
  },
];

export function getPackagesByCategories(
  categories: readonly string[],
): PricingPackage[] {
  return AGENCY_PACKAGES.filter((pkg) => categories.includes(pkg.category));
}
