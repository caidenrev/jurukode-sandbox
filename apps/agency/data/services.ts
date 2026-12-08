import type {
  FaqItem,
  ProblemSolutionPair,
  ServiceMetricItem,
} from "@jurukode/ui";

export type AgencyServiceKey =
  | "website"
  | "erp"
  | "mobile"
  | "ai"
  | "uiux"
  | "payment";

export interface AgencyServiceDefinition {
  key: AgencyServiceKey;
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroTitleTop: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroImage: {
    src: string;
    alt: string;
  };
  minPrice: number;
  maxPrice: number;
  pricingCategories: string[];
  metrics: ServiceMetricItem[];
  deliverables: string[];
  problemSolutions: ProblemSolutionPair[];
  faqs: FaqItem[];
  demoVariant: "website" | "erp" | "mobile" | "ai" | "uiux" | "payment";
}

export const AGENCY_SERVICES: Record<AgencyServiceKey, AgencyServiceDefinition> = {
  website: {
    key: "website",
    slug: "/jasa-pembuatan-website",
    name: "Jasa Pembuatan Website Bisnis & Toko Online",
    seoTitle: "Jasa Pembuatan Website Murah Mulai Rp 200rb, Landing Page & Toko Online",
    seoDescription:
      "Jasa pembuatan website murah & profesional mulai Rp 200.000 untuk Starter Landing Page UMKM, Company Profile multi-halaman, katalog B2B, hingga toko online custom SEO-ready.",
    keywords: [
      "jasa pembuatan website",
      "jasa pembuatan website murah",
      "jasa landing page 200rb",
      "jasa buat landing page murah",
      "bikin website umkm murah",
      "jasa company profile murah",
      "jasa website perusahaan",
      "jasa buat toko online custom",
      "software house UMKM",
    ],
    heroTitleTop: "Website Bisnis Cepat",
    heroTitleHighlight: "& Siap Menang di Google.",
    heroSubtitle:
      "Bangun kredibilitas perusahaan, katalog B2B, hingga toko online custom tanpa template lambat. Dioptimasi untuk Core Web Vitals dan konversi langsung ke WhatsApp.",
    heroImage: {
      src: "/images/service-website-1.svg",
      alt: "Tampilan website bisnis profesional dan katalog B2B JuruKode",
    },
    minPrice: 200_000,
    maxPrice: 5_000_000,
    pricingCategories: ["Website & Company Profile"],
    metrics: [
      {
        label: "Target Skor Performa",
        value: "95+",
        description: "Arsitektur Next.js SSR/SSG dengan aset ringan dan struktur HTML semantik.",
      },
      {
        label: "Waktu Pengerjaan",
        value: "1–14 Hari",
        description: "Timeline terukur dari wireframe hingga tayang di domain bisnis Anda.",
      },
      {
        label: "Kepemilikan Penuh",
        value: "100%",
        description: "Source code, domain, dan akses server sepenuhnya menjadi milik perusahaan.",
      },
    ],
    deliverables: [
      "Desain UI responsif desktop, tablet, dan mobile sesuai identitas brand",
      "Struktur heading H1–H3, meta canonical, sitemap.xml, dan JSON-LD Schema",
      "Integrasi tombol CTA & formulir konsultasi langsung ke WhatsApp sales",
      "Panel kelola konten / MDX blog SEO-ready untuk tim pemasaran",
      "Setup domain, SSL HTTPS, dan garansi perbaikan bug pasca-rilis",
    ],
    problemSolutions: [
      {
        problem: "Website lama terasa lambat, tampil berantakan di HP, dan sulit muncul di Google.",
        solution:
          "Kami merancang ulang dengan server-side rendering Next.js, tipografi editorial rapi, dan markup SEO teknis agar Google cepat mengindeks halaman layanan Anda.",
      },
      {
        problem: "Pengunjung datang tetapi bingung cara menghubungi tim sales atau meminta penawaran.",
        solution:
          "Setiap halaman produk dan layanan dilengkapi CTA terarah ke WhatsApp dengan pesan konteks otomatis sehingga tim sales langsung menerima detail kebutuhan prospek.",
      },
    ],
    faqs: [
      {
        question: "Apakah website bisa dikelola sendiri oleh tim kami setelah selesai?",
        answer:
          "Ya. Kami menyediakan panduan pengelolaan konten serta panel/struktur yang mudah diperbarui untuk artikel blog, portofolio, maupun katalog produk.",
      },
      {
        question: "Apa beda paket Landing Page Rp 200.000 tanpa domain/hosting dengan paket yang sudah termasuk domain?",
        answer:
          "Paket Starter Landing Page Rp 200.000 hanya mencakup 1 halaman siap pakai tanpa domain & hosting berbayar (deploy gratis subdomain .vercel.app / .pages.dev + SSL HTTPS otomatis atau file source code). Paket Landing Page UMKM Rp 500.000 sudah termasuk domain .my.id/.biz.id (1 thn) & Cloud Serverless Edge CDN, Company Profile Multi-Page Rp 1.250.000 mencakup domain .com (1 thn) + 1 email bisnis, Company Profile Pro Rp 2.000.000 & Katalog B2B Rp 2.500.000 mencakup domain .com/.id (1 thn), sedangkan Business Website Rp 3.500.000 mendukung domain .com/.id/.co.id (1 thn).",
      },
      {
        question: "Berapa lama proses pembuatan website company profile?",
        answer:
          "Paket Starter Landing Page berkisar 1–2 hari kerja, Landing Page UMKM 2–4 hari kerja, Company Profile Multi-Page dan Pro berkisar 4–7 hari kerja setelah materi siap, sedangkan Business Website dan E-Commerce Custom berkisar 10–21 hari kerja.",
      },
      {
        question: "Bagaimana biaya perpanjangan domain dan hosting di tahun berikutnya?",
        answer:
          "Semua domain, hosting, dan akun cloud didaftarkan langsung atas nama klien (100% ownership, tanpa markup perpanjangan). Untuk paket Landing Page & Company Profile yang menggunakan Cloud Serverless Edge CDN, di tahun ke-2 klien cukup memperpanjang domain saja sesuai tarif resmi registrar (sekitar Rp 50rb–250rb/tahun tergantung ekstensi) tanpa tagihan sewa cPanel tahunan yang mahal. Untuk sistem E-Commerce, ERP, atau API berbasis Cloud VPS, biaya server dibayarkan langsung ke provider cloud resmi atas akun klien.",
      },
    ],
    demoVariant: "website",
  },

  erp: {
    key: "erp",
    slug: "/jasa-pembuatan-erp",
    name: "Jasa Pembuatan ERP, CRM & Sistem Informasi Custom",
    seoTitle: "Jasa Pembuatan Sistem Informasi & ERP Custom Bisnis",
    seoDescription:
      "Digitalisasi operasional perusahaan melalui pengembangan sistem ERP, CRM, manajemen gudang, dan dashboard KPI custom sesuai SOP bisnis Anda.",
    keywords: [
      "jasa pembuatan erp",
      "jasa sistem informasi perusahaan",
      "custom crm indonesia",
      "aplikasi manajemen gudang",
    ],
    heroTitleTop: "Sistem ERP & Operasional",
    heroTitleHighlight: "Sesuai SOP Perusahaan.",
    heroSubtitle:
      "Hentikan ketergantungan pada puluhan file spreadsheet terpisah. Satukan alur penjualan, pengadaan, inventaris, dan keuangan dalam satu sistem web terukur.",
    heroImage: {
      src: "/images/service-erp-1.svg",
      alt: "Dashboard sistem ERP dan operasional bisnis custom",
    },
    minPrice: 5_000_000,
    maxPrice: 15_000_000,
    pricingCategories: ["Sistem Informasi & ERP"],
    metrics: [
      {
        label: "Efisiensi Rekap Data",
        value: "3x",
        description: "Mengurangi input manual berulang antar cabang dan divisi.",
      },
      {
        label: "Kontrol Akses",
        value: "RBAC",
        description: "Pembatasan hak akses per jabatan lengkap dengan catatan audit aktivitas.",
      },
      {
        label: "Skalabilitas Modul",
        value: "Modular",
        description: "Mulai dari modul prioritas lalu perluas bertahap sesuai pertumbuhan bisnis.",
      },
    ],
    deliverables: [
      "Analisis alur bisnis (SOP mapping) & perancangan skema database PostgreSQL",
      "Dashboard KPI manajemen dengan filter cabang, periode, dan ekspor PDF/Excel",
      "Autentikasi aman, manajemen peran pengguna (Admin, Finance, Gudang, Sales)",
      "Alur approval bertingkat, pencatatan stok masuk/keluar, dan penomoran invoice",
      "Dokumentasi teknis, sesi pelatihan tim, dan garansi support pasca-implementasi",
    ],
    problemSolutions: [
      {
        problem: "Software ERP jadi terlalu kaku dan memaksa tim mengubah alur kerja yang sudah berjalan.",
        solution:
          "Kami membangun fitur yang mengikuti SOP nyata perusahaan Anda, sehingga adopsi tim lapangan berlangsung cepat tanpa biaya lisensi per-user selamanya.",
      },
      {
        problem: "Pimpinan sulit memantau posisi stok cabang dan piutang jatuh tempo secara real-time.",
        solution:
          "Dashboard operasional menyajikan ringkasan metrik harian otomatis beserta pengingat stok menipis dan tagihan yang mendekati tenggat.",
      },
    ],
    faqs: [
      {
        question: "Apakah modul ERP bisa dibangun secara bertahap per fase?",
        answer:
          "Sangat bisa. Banyak klien kami memulai dari modul inti seperti inventaris dan penjualan terlebih dahulu, kemudian menambahkan modul finance atau HR di fase berikutnya.",
      },
      {
        question: "Apakah ada biaya langganan per pengguna (per-seat)?",
        answer:
          "Tidak ada. Sistem dibangun khusus untuk perusahaan Anda tanpa biaya lisensi per pengguna.",
      },
      {
        question: "Bagaimana keamanan data transaksi perusahaan?",
        answer:
          "Kami menerapkan enkripsi HTTPS, hashing kredensial standar industri, backup database terjadwal, dan kontrol akses berbasis peran (RBAC).",
      },
    ],
    demoVariant: "erp",
  },

  mobile: {
    key: "mobile",
    slug: "/jasa-pembuatan-aplikasi",
    name: "Jasa Pembuatan Aplikasi Mobile Android & iOS",
    seoTitle: "Jasa Pembuatan Aplikasi Mobile Android & iOS Bisnis",
    seoDescription:
      "Jasa pengembangan aplikasi Android dan iOS cross-platform untuk operasional lapangan, layanan pelanggan, serta integrasi REST API real-time.",
    keywords: [
      "jasa pembuatan aplikasi",
      "jasa aplikasi android",
      "developer aplikasi mobile bisnis",
      "aplikasi kurir dan sales",
    ],
    heroTitleTop: "Aplikasi Mobile Andal",
    heroTitleHighlight: "di Android & iOS.",
    heroSubtitle:
      "Permudah tim lapangan maupun pelanggan Anda berinteraksi lewat aplikasi mobile responsif dengan fitur GPS, kamera, notifikasi real-time, dan sinkronisasi API.",
    heroImage: {
      src: "/images/service-mobile-1.svg",
      alt: "Antarmuka aplikasi mobile Android dan iOS untuk operasional bisnis",
    },
    minPrice: 8_000_000,
    maxPrice: 14_000_000,
    pricingCategories: ["Aplikasi Mobile"],
    metrics: [
      {
        label: "Cakupan Platform",
        value: "Android & iOS",
        description: "Satu basis kode modern untuk efisiensi waktu rilis dan pemeliharaan.",
      },
      {
        label: "Dukungan Lapangan",
        value: "Offline-Ready",
        description: "Antrean sinkronisasi lokal saat tim berada di area minim sinyal.",
      },
      {
        label: "Siap Publikasi",
        value: "Store Ready",
        description: "Pendampingan penyiapan build dan metadata Google Play / App Store.",
      },
    ],
    deliverables: [
      "Aplikasi mobile Android atau cross-platform Android & iOS yang teruji",
      "Integrasi kamera, pemindai QR/barcode, geolokasi GPS, dan push notification",
      "Panel admin web untuk memantau data yang dikirim dari aplikasi mobile",
      "Sinkronisasi REST API aman dengan autentikasi token pengguna",
      "Source code, build APK/AAB/IPA, dan garansi pemeliharaan pasca-rilis",
    ],
    problemSolutions: [
      {
        problem: "Tim sales atau kurir masih mengirim laporan kunjungan melalui chat pribadi yang sulit direkap.",
        solution:
          "Aplikasi lapangan mencatat check-in lokasi, foto bukti kerja, dan pesanan langsung ke database pusat secara terstruktur.",
      },
      {
        problem: "Biaya membangun dua tim terpisah untuk Android dan iOS terlalu membebani anggaran.",
        solution:
          "Pendekatan cross-platform memungkinkan satu kode berjalan mulus di kedua platform dengan pengalaman pengguna native.",
      },
    ],
    faqs: [
      {
        question: "Apakah JuruKode membantu proses upload ke Play Store dan App Store?",
        answer:
          "Ya, kami mendampingi proses konfigurasi store listing, kebijakan privasi aplikasi, hingga build rilis menggunakan akun developer perusahaan Anda.",
      },
      {
        question: "Bisakah aplikasi dihubungkan ke website atau sistem ERP yang sudah ada?",
        answer:
          "Bisa. Selama sistem eksisting memiliki API atau akses database, kami dapat menyambungkan aplikasi mobile ke sistem Anda.",
      },
    ],
    demoVariant: "mobile",
  },

  ai: {
    key: "ai",
    slug: "/jasa-ai",
    name: "Jasa AI, Chatbot RAG & Automasi Bisnis",
    seoTitle: "Jasa AI Chatbot, Machine Learning & Automasi Bisnis",
    seoDescription:
      "Implementasi AI Chatbot berbasis pengetahuan perusahaan (RAG), OCR dokumen, dan model machine learning terintegrasi API untuk efisiensi operasional.",
    keywords: [
      "jasa ai bisnis",
      "jasa chatbot ai perusahaan",
      "automasi dokumen ai",
      "machine learning api indonesia",
    ],
    heroTitleTop: "Automasi Cerdas & AI",
    heroTitleHighlight: "Berbasis Data Bisnis Anda.",
    heroSubtitle:
      "Ubah dokumen SOP, katalog produk, dan riwayat transaksi menjadi asisten AI akurat atau API prediksi yang menghemat ratusan jam kerja tim setiap bulan.",
    heroImage: {
      src: "/images/service-ai-1.svg",
      alt: "Sistem AI Chatbot RAG dan automasi dokumen bisnis JuruKode",
    },
    minPrice: 6_000_000,
    maxPrice: 9_500_000,
    pricingCategories: ["AI & Automasi Bisnis"],
    metrics: [
      {
        label: "Respons Asisten",
        value: "24/7",
        description: "Menjawab pertanyaan berulang pelanggan dan staf dalam hitungan detik.",
      },
      {
        label: "Akurasi Konteks",
        value: "RAG Grounded",
        description: "Jawaban bersumber dari dokumen internal terverifikasi untuk menekan halusinasi.",
      },
      {
        label: "Integrasi API",
        value: "REST / WA",
        description: "Terhubung mulus ke widget website, sistem internal, atau WhatsApp.",
      },
    ],
    deliverables: [
      "Pipeline ingest dokumen PDF/SOP/katalog ke basis data vektor terstruktur",
      "Chatbot atau endpoint AI dengan guardrail jawaban dan sitasi sumber",
      "Dashboard admin untuk memperbarui pengetahuan dan memantau percakapan",
      "Integrasi webhook ke WhatsApp atau mekanisme eskalasi ke staf manusia",
      "Dokumentasi arsitektur model dan kontrol biaya pemakaian token/inferensi",
    ],
    problemSolutions: [
      {
        problem: "Tim customer service kewalahan menjawab pertanyaan berulang seputar harga, stok, dan SOP.",
        solution:
          "AI Knowledge Assistant langsung merangkum jawaban akurat dari katalog dan SOP terbaru serta meneruskan kasus kompleks ke tim CS.",
      },
      {
        problem: "Pemrosesan faktur, surat jalan, atau klasifikasi data masih memakan waktu berjam-jam secara manual.",
        solution:
          "API Vision & Machine Learning mengekstraksi data penting otomatis dan mengirimkannya ke sistem ERP Anda.",
      },
    ],
    faqs: [
      {
        question: "Apakah data internal perusahaan aman saat digunakan untuk AI?",
        answer:
          "Ya. Pengetahuan perusahaan disimpan di database terisolasi milik Anda dengan kontrol akses ketat dan tidak dibagikan untuk melatih model publik.",
      },
      {
        question: "Bagaimana jika dokumen SOP atau daftar harga kami sering berubah?",
        answer:
          "Admin dapat mengunggah ulang dokumen terbaru melalui panel manajemen sehingga asisten AI langsung memakai data terkini tanpa coding ulang.",
      },
    ],
    demoVariant: "ai",
  },

  uiux: {
    key: "uiux",
    slug: "/services/ui-ux-design",
    name: "Jasa Desain UI/UX Produk & Design System",
    seoTitle: "Jasa Desain UI/UX Website, Aplikasi & Design System Figma",
    seoDescription:
      "Perancangan antarmuka web dan aplikasi di Figma yang berorientasi konversi, aksesibel, dan siap diimplementasi dengan token design system rapi.",
    keywords: [
      "jasa desain ui ux",
      "jasa desain figma",
      "design system perusahaan",
      "redesign website bisnis",
    ],
    heroTitleTop: "Desain UI/UX Rapi",
    heroTitleHighlight: "Meningkatkan Konversi.",
    heroSubtitle:
      "Kami merancang antarmuka web, dashboard SaaS, dan aplikasi mobile di Figma dengan hierarki visual tajam, alur pengguna intuitif, dan handoff bersih untuk developer.",
    heroImage: {
      src: "/images/feature-clean-code.svg",
      alt: "Perancangan desain UI/UX produk digital dan design system Figma",
    },
    minPrice: 2_000_000,
    maxPrice: 4_500_000,
    pricingCategories: ["Desain UI/UX Produk"],
    metrics: [
      {
        label: "Komponen Terstandar",
        value: "Design System",
        description: "Token warna, tipografi, dan varian komponen siap pakai tim engineering.",
      },
      {
        label: "Validasi Awal",
        value: "Prototipe Klik",
        description: "Simulasi alur interaktif di Figma sebelum masuk tahap pemrograman.",
      },
      {
        label: "Standar Aksesibilitas",
        value: "WCAG AA",
        description: "Kontras teks dan ukuran tombol dioptimalkan untuk kenyamanan pengguna.",
      },
    ],
    deliverables: [
      "Audit alur pengguna (user journey) dan wireframe struktur informasi",
      "Desain visual high-fidelity untuk layar desktop dan mobile di Figma",
      "Prototipe interaktif untuk presentasi stakeholder atau uji coba pengguna",
      "Komponen reusable, state hover/error/empty, serta panduan gaya brand",
      "Sesi serah terima desain lengkap kepada tim developer Anda atau JuruKode",
    ],
    problemSolutions: [
      {
        problem: "Tampilan produk digital terasa membingungkan sehingga calon pelanggan batal menghubungi tim Anda.",
        solution:
          "Kami menata ulang hierarki informasi, menyederhanakan formulir, dan menonjolkan proposisi nilai utama agar pengunjung langsung memahami penawaran Anda.",
      },
      {
        problem: "Tim programmer sering menebak jarak, warna, dan perilaku komponen karena tidak ada sistem desain.",
        solution:
          "Setiap proyek UI/UX disertai komponen terstruktur dan token desain yang konsisten sehingga implementasi kode jauh lebih cepat.",
      },
    ],
    faqs: [
      {
        question: "Apakah hasil desain bisa langsung dilanjutkan ke tahap development di JuruKode?",
        answer:
          "Tentu. Anda bisa memesan paket desain UI/UX terlebih dahulu untuk validasi internal lalu melanjutkannya ke paket development website atau aplikasi kami.",
      },
      {
        question: "Apakah kami mendapatkan file sumber Figma sepenuhnya?",
        answer:
          "Ya, seluruh file Figma, aset vektor, dan design system diserahkan penuh kepada klien.",
      },
    ],
    demoVariant: "uiux",
  },

  payment: {
    key: "payment",
    slug: "/jasa-integrasi-payment-gateway",
    name: "Jasa Integrasi Payment Gateway & Custom REST API",
    seoTitle: "Jasa Integrasi Payment Gateway Midtrans, Xendit & API Bisnis",
    seoDescription:
      "Integrasi pembayaran otomatis QRIS, Virtual Account, e-wallet, webhook aman, dan pengembangan REST API backend scalable untuk aplikasi bisnis Anda.",
    keywords: [
      "jasa integrasi payment gateway",
      "integrasi midtrans xendit",
      "jasa pembuatan rest api",
      "otomasi pembayaran qris",
    ],
    heroTitleTop: "Integrasi Payment Gateway",
    heroTitleHighlight: "& Backend API Andal.",
    heroSubtitle:
      "Otomatisasi penerimaan pembayaran QRIS, Virtual Account, dan e-wallet langsung ke sistem Anda lengkap dengan verifikasi signature webhook dan status invoice real-time.",
    heroImage: {
      src: "/images/service-api-1.svg",
      alt: "Integrasi API dan webhook payment gateway QRIS serta Virtual Account",
    },
    minPrice: 3_500_000,
    maxPrice: 5_500_000,
    pricingCategories: ["API & Payment Gateway", "Cloud & Maintenance"],
    metrics: [
      {
        label: "Verifikasi Pembayaran",
        value: "Real-Time",
        description: "Status lunas diperbarui otomatis dalam hitungan detik via webhook.",
      },
      {
        label: "Keamanan Signature",
        value: "HMAC / SHA",
        description: "Validasi kriptografis setiap callback dan perlindungan idempotency.",
      },
      {
        label: "Dokumentasi API",
        value: "OpenAPI 3.0",
        description: "Kontrak endpoint jelas untuk memudahkan integrasi antar aplikasi.",
      },
    ],
    deliverables: [
      "Integrasi payment gateway pilihan (Midtrans, Xendit, Duitku, atau Tripay)",
      "Handler webhook tahan duplikasi (idempotent) dengan verifikasi signature resmi",
      "Sinkronisasi status invoice, riwayat transaksi, dan notifikasi WhatsApp/email",
      "Pengembangan REST API backend terstruktur dengan rate limiting & validasi skema",
      "Pengujian skenario sukses, pending, kedaluwarsa, dan refund di sandbox hingga live",
    ],
    problemSolutions: [
      {
        problem: "Tim admin masih memeriksa mutasi rekening bank satu per satu secara manual sebelum memproses pesanan.",
        solution:
          "Webhook payment gateway memverifikasi pembayaran secara instan dan langsung mengubah status order maupun mengirim notifikasi lunas ke pelanggan.",
      },
      {
        problem: "Sistem lama sering mengalami duplikasi transaksi atau status menggantung saat koneksi tidak stabil.",
        solution:
          "Kami menerapkan idempotency key, logging terstruktur, dan mekanisme retry yang aman di sisi backend.",
      },
    ],
    faqs: [
      {
        question: "Apakah JuruKode menerima pembayaran melalui website JuruKode sendiri?",
        answer:
          "Tidak. Website JuruKode hanya menggunakan konsultasi gratis melalui WhatsApp tanpa checkout di situs kami. Layanan ini adalah jasa teknis kami membangun integrasi payment gateway di website atau aplikasi milik bisnis Anda.",
      },
      {
        question: "Provider payment gateway apa saja yang didukung?",
        answer:
          "Kami berpengalaman mengintegrasikan Midtrans, Xendit, Duitku, Tripay, hingga API perbankan atau logistik Indonesia lainnya.",
      },
    ],
    demoVariant: "payment",
  },
};

export const AGENCY_SERVICE_LIST: AgencyServiceDefinition[] = [
  AGENCY_SERVICES.website,
  AGENCY_SERVICES.erp,
  AGENCY_SERVICES.mobile,
  AGENCY_SERVICES.ai,
  AGENCY_SERVICES.uiux,
  AGENCY_SERVICES.payment,
];
