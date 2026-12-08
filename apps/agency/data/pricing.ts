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
  // 1. Website & Company Profile (7)
  {
    id: "pkg-starter-landing-200k",
    name: "Starter Landing Page (Tanpa Domain & Hosting)",
    category: "Website & Company Profile",
    price: 200_000,
    priceLabel: "Rp 200.000",
    description:
      "Upscale bisnis mulai Rp 200rb. Landing page 1 halaman ringkas untuk UMKM, promo produk, atau personal brand agar langsung tampil profesional dan terhubung ke WhatsApp.",
    turnaround: "1–2 hari kerja",
    features: [
      "1 halaman responsif mobile-first (hingga 4 section utama)",
      "Tanpa domain & hosting berbayar (deploy gratis subdomain .vercel.app / .pages.dev atau file siap pasang)",
      "SSL HTTPS otomatis via Edge CDN + tombol CTA langsung ke WhatsApp & media sosial",
      "Source code 100% milik klien tanpa biaya perpanjangan tersembunyi",
    ],
  },
  {
    id: "pkg-landing-umkm-500k",
    name: "Landing Page UMKM Siap Pakai",
    category: "Website & Company Profile",
    price: 500_000,
    priceLabel: "Rp 500.000",
    recommended: true,
    description:
      "Landing page 1 halaman lengkap terima beres untuk UMKM dan kampanye iklan, sudah termasuk setup domain ekonomis, SSL HTTPS, dan SEO on-page dasar.",
    turnaround: "2–4 hari kerja",
    features: [
      "1 halaman lengkap hingga 6 section (Hero, Layanan, Galeri, Testimoni, FAQ, CTA WA)",
      "Gratis domain .my.id / .biz.id (1 thn) atau sambungkan domain klien + SSL HTTPS otomatis",
      "Cloud Serverless Edge CDN (bandwidth s/d 100 GB/bln, bebas biaya sewa hosting tahunan)",
      "Optimasi SEO on-page dasar, Google Maps & target skor kecepatan 90+",
      "1x revisi minor & panduan ubah kontak/teks dasar",
    ],
  },
  {
    id: "pkg-company-profile-multipage",
    name: "Company Profile Multi-Page (3–5 Halaman)",
    category: "Website & Company Profile",
    price: 1_250_000,
    priceLabel: "Rp 1.250.000",
    description:
      "Website profil usaha multi-halaman dengan domain .com tahun pertama untuk meningkatkan kepercayaan mitra bisnis dan kemudahan ditemukan di Google.",
    turnaround: "4–6 hari kerja",
    features: [
      "3–5 halaman terpisah (Beranda, Tentang, Layanan, Galeri/Katalog ringkas, Kontak WA)",
      "Gratis domain .com (1 thn) + SSL HTTPS otomatis & Google Indexing",
      "Cloud Serverless Edge CDN (bandwidth s/d 100 GB/bln, tanpa biaya hosting bulanan)",
      "1 akun email bisnis (info@domain.com) via Cloudflare Routing / Zoho Mail",
      "Akses penuh akun domain (tanpa markup perpanjangan) & garansi bug 14 hari",
    ],
  },
  {
    id: "pkg-starter-website",
    name: "Company Profile Pro (5–6 Halaman)",
    category: "Website & Company Profile",
    price: 2_000_000,
    priceLabel: "Rp 2.000.000",
    description:
      "Website profil perusahaan 5–6 halaman custom untuk tampil kredibel, dilengkapi form lead, email bisnis, dan siap terindeks Google.",
    turnaround: "5–7 hari kerja",
    features: [
      "5–6 halaman custom sesuai identitas brand + form lead ke WhatsApp & email",
      "Gratis domain .com / .id (1 thn) + SSL HTTPS otomatis",
      "Cloud Edge Hosting CDN (bandwidth s/d 100 GB/bln, atau opsi Cloud Hosting NVMe 3 GB)",
      "2 akun email bisnis (info@ & sales@) + setup Google Analytics & Search Console",
      "2x revisi desain & garansi perbaikan bug 30 hari",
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
      "Hingga 8 halaman terstruktur + CMS blog SEO-ready & Schema Organization/BreadcrumbList",
      "Gratis domain .com / .id / .co.id (1 thn) + SSL HTTPS otomatis",
      "Managed Cloud Edge + Database & CDN (atau opsi Cloud Hosting NVMe 10 GB + backup harian)",
      "5 akun email bisnis + form lead terhubung langsung ke WhatsApp & email",
      "Optimasi Core Web Vitals & garansi pemeliharaan bug 30 hari",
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
      "Manajemen kategori, filter, & spesifikasi produk B2B + tombol RFQ ke WhatsApp sales",
      "Gratis domain .com / .id (1 thn) + SSL HTTPS otomatis",
      "Cloud Edge Hosting CDN + Managed Database katalog (atau opsi Cloud Hosting NVMe 5 GB)",
      "3 akun email bisnis + desain editorial modern sesuai identitas brand",
      "Dokumentasi panduan pengelolaan konten & garansi perbaikan bug 30 hari",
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
      "Toko online Next.js + integrasi Midtrans/Xendit (QRIS, VA, E-Wallet) & ongkir otomatis",
      "Gratis domain .com / .id (1 thn) + SSL HTTPS Full (Cloudflare / Let's Encrypt)",
      "Setup Cloud VPS 2 vCPU / 4 GB RAM NVMe + Managed PostgreSQL (sewa server atas akun klien)",
      "Dashboard kelola produk, stok, promo, resi & notifikasi pesanan SMTP/WA otomatis",
      "Source code 100% milik klien & garansi pemeliharaan bug 30 hari",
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
      "Hak akses multi-role (RBAC), audit trail aktivitas & ekspor laporan PDF/Excel",
      "Relasi database PostgreSQL terstruktur, aman & dokumentasi API/database",
      "Setup domain/subdomain klien + SSL HTTPS & konfigurasi firewall dasar",
      "Setup deploy Cloud VPS 2–4 vCPU / 4 GB RAM NVMe + Docker staging/produksi (akun klien)",
      "Source code penuh 100% milik perusahaan",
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
      "Arsitektur modular multi-cabang, sinkronisasi real-time & integrasi akuntansi/POS/HR",
      "Automated testing & pipeline deployment CI/CD staging/produksi",
      "Setup multi-subdomain klien + SSL Wildcard/HTTPS & proteksi WAF Cloudflare",
      "Arsitektur Cloud Server 4–8 vCPU / 8–16 GB RAM NVMe + backup lintas zona (akun klien)",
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
      "Visualisasi grafik KPI, stok masuk/keluar, omzet, filter periode & pencarian cepat",
      "Login aman multi-user untuk manajemen & staf (akses desktop maupun tablet lapangan)",
      "Setup custom domain/subdomain klien + SSL HTTPS otomatis",
      "Setup deploy Cloud VPS 2 vCPU / 2–4 GB RAM NVMe + PostgreSQL & auto-backup (akun klien)",
      "Source code penuh & panduan penggunaan tim",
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
      "6 modul terintegrasi: CRM, Purchasing, Gudang, Billing, HR, & Laporan",
      "Peringatan stok minimum & jatuh tempo invoice otomatis sesuai SOP bisnis",
      "Setup domain/subdomain klien + SSL HTTPS (opsi IP whitelist / VPN internal)",
      "Setup Cloud VPS 4 vCPU / 8 GB RAM NVMe + PostgreSQL & backup harian otomatis (akun klien)",
      "Pelatihan pengguna, dokumen SOP digital & garansi support 45 hari",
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
      "UI responsif Android + integrasi kamera, GPS, push notif & mode offline-first",
      "Sinkronisasi REST API dengan panel admin web",
      "Setup Backend API + SSL HTTPS di Cloud VPS 2 vCPU / 4 GB RAM (sewa VPS/domain akun klien)",
      "Bantuan proses rilis ke Google Play Store atas nama akun Google Play Console klien",
      "Source code penuh & garansi penyesuaian 30 hari",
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
      "Satu codebase modern Android & iOS (autentikasi biometrik, notif real-time, analitik)",
      "Design system mobile terpadu dengan backend scalable",
      "Setup Backend API + SSL HTTPS di Cloud VPS 4 vCPU / 4–8 GB RAM (akun cloud klien)",
      "Build produksi & bantuan rilis Google Play Store + Apple App Store (akun developer klien)",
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
      "Indeks SOP, katalog produk, & FAQ perusahaan ke vector database (RAG)",
      "Integrasi ke widget web atau WhatsApp Business API + guardrail sitasi sumber dokumen",
      "Dashboard monitoring riwayat percakapan & handoff ke CS",
      "Deploy container Docker + SSL HTTPS ke Cloud VPS min. 2 vCPU / 4 GB RAM (akun klien)",
      "Integrasi API key LLM langsung di akun klien agar biaya pemakaian 100% transparan",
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
      "Pipeline preprocessing data, training, evaluasi metrik & endpoint retrain terjadwal",
      "Serving API container Docker siap integrasi ke ERP/Web + logging akurasi model",
      "Deploy + SSL HTTPS ke Cloud VPS min. 4 vCPU / 8 GB RAM (atau instance GPU di akun klien)",
      "Dokumentasi teknis arsitektur, cara penggunaan API & panduan operasional",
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
      "Desain desktop & mobile di Figma lengkap dengan interactive prototype",
      "Audit copywriting CTA dan alur konversi pengunjung ke WhatsApp",
      "Aset ikon, ilustrasi vektor, & panduan warna brand",
      "File Figma rapi siap handoff (deliverable desain saja, belum termasuk coding, domain & hosting)",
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
      "User flow, wireframe, hingga 15+ layar high-fidelity + interactive prototype Figma",
      "Token tipografi, warna, spacing, & state komponen reusable lengkap",
      "Sesi handoff desain langsung bersama tim engineer",
      "File Figma & design system penuh (deliverable desain saja, belum termasuk kode, domain & hosting)",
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
      "Dukungan QRIS, Virtual Account, Transfer Bank, & E-Wallet (Midtrans / Xendit / Duitku)",
      "Validasi signature webhook aman, idempotency handler & update status invoice otomatis",
      "Setup endpoint callback HTTPS + SSL TLS 1.3 di server/VPS klien (domain & merchant akun klien)",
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
      "Endpoint RESTful terstandar (JWT/OAuth, rate limiting) & dokumentasi Swagger / OpenAPI 3.0",
      "Optimasi query database, caching & automated integration test endpoint kritikal",
      "Setup deploy container Docker + SSL HTTPS di Cloud VPS min. 2 vCPU / 2–4 GB RAM (akun klien)",
      "Source code penuh & dokumentasi deployment produksi",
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
      "Pengelolaan 1 server Cloud VPS / Hosting (s/d 4 vCPU / 8 GB RAM) & monitoring uptime 24/7 via WA",
      "Perpanjangan & monitoring SSL HTTPS otomatis, DNS/domain, serta patch Nginx/Docker",
      "Backup database harian otomatis & uji pemulihan berkala",
      "Kuota pembaruan konten minor & laporan performa keamanan bulanan",
    ],
  },
];

export function getPackagesByCategories(
  categories: readonly string[],
): PricingPackage[] {
  return AGENCY_PACKAGES.filter((pkg) => categories.includes(pkg.category));
}
