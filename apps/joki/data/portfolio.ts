import type {
  PortfolioDetailContent,
  PortfolioGalleryItem,
  PortfolioMetadataField,
  ShowcaseItem,
} from "@jurukode/ui";

export interface JokiPortfolioDetail extends ShowcaseItem {
  slug: string;
  segment:
    | "Skripsi IT"
    | "Web & Mobile"
    | "IoT"
    | "Machine Learning"
    | "Tugas Kuliah";
  categoryLabel: string;
  campusLevel: string;
  launchDate: string;
  publishedAt: string;
  outcomeMetric: string;
  projectUrl?: string;
  projectStatusLabel: string;
  stack: string[];
  gallery: PortfolioGalleryItem[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
}

export const JOKI_PORTFOLIO: JokiPortfolioDetail[] = [
  {
    id: "skripsi-web-akademik",
    slug: "skripsi-web-akademik",
    segment: "Skripsi IT",
    category: "SKRIPSI IT • SISTEM PENDUKUNG KEPUTUSAN",
    categoryLabel: "Skripsi & Sistem Pendukung Keputusan",
    campusLevel: "Tugas Akhir S1 Teknik Informatika",
    launchDate: "Februari 2026",
    publishedAt: "2026-02-10",
    title: "Sistem Informasi Rekomendasi Beasiswa Metode TOPSIS & SAW",
    description:
      "Aplikasi web fullstack Next.js dengan perhitungan bobot kriteria dinamis, perbandingan skor kandidat real-time, ekspor berita acara PDF, serta panduan lengkap alur BAB 4 untuk presentasi sidang.",
    outcomeMetric: "Lulus sidang dengan nilai A & demo zero-error",
    projectStatusLabel: "Aplikasi Akademik (Privat Mahasiswa)",
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS", "TOPSIS"],
    href: "/portfolio/skripsi-web-akademik",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/skripsi",
    relatedServiceLabel: "Lihat Layanan Skripsi IT",
    image: {
      src: "/images/showcase-1.svg",
      alt: "Dashboard sistem informasi skripsi metode TOPSIS JuruKode Joki",
    },
    gallery: [
      {
        src: "/images/showcase-1.svg",
        alt: "Dashboard utama perbandingan peringkat kandidat beasiswa metode TOPSIS & SAW",
      },
      {
        src: "/images/service-skripsi-1.svg",
        alt: "Form input bobot kriteria dinamis dan matriks normalisasi keputusan",
      },
      {
        src: "/images/service-skripsi-2.svg",
        alt: "Ringkasan hasil seleksi siap ekspor ke berita acara PDF BAB 4",
      },
      {
        src: "/images/feature-bimbingan.svg",
        alt: "Panduan penjelasan alur kode dan sesi briefing persiapan tanya-jawab sidang",
      },
    ],
  },
  {
    id: "ml-computer-vision",
    slug: "ml-computer-vision",
    segment: "Machine Learning",
    category: "MACHINE LEARNING • COMPUTER VISION",
    categoryLabel: "AI & Computer Vision",
    campusLevel: "Skripsi S1 Ilmu Komputer",
    launchDate: "Januari 2026",
    publishedAt: "2026-01-18",
    title: "Klasifikasi Penyakit Daun Padi Menggunakan MobileNetV2 & Web Demo",
    description:
      "Pipeline preprocessing dataset citra, augmentasi data seimbang, training arsitektur CNN dengan kurva akurasi dan confusion matrix lengkap, serta antarmuka upload gambar berbasis Streamlit.",
    outcomeMetric: "Akurasi validasi 94,6% + confusion matrix lengkap",
    projectStatusLabel: "Notebook Jupyter & Web Demo Lokal",
    stack: ["Python", "TensorFlow", "MobileNetV2", "Streamlit"],
    href: "/portfolio/ml-computer-vision",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/joki-machine-learning",
    relatedServiceLabel: "Lihat Joki Machine Learning",
    image: {
      src: "/images/showcase-2.svg",
      alt: "Antarmuka klasifikasi citra Machine Learning CNN untuk skripsi",
    },
    gallery: [
      {
        src: "/images/showcase-2.svg",
        alt: "Antarmuka web demo Streamlit untuk unggah foto daun padi dan prediksi kelas penyakit",
      },
      {
        src: "/images/service-ml-1.svg",
        alt: "Pipeline pelatihan model MobileNetV2, epoch history, dan confusion matrix",
      },
      {
        src: "/images/service-ml-2.svg",
        alt: "Evaluasi metrik precision, recall, F1-score siap lampiran BAB 4 skripsi",
      },
      {
        src: "/images/feature-revisi.svg",
        alt: "Dokumentasi notebook terstruktur lengkap dengan komentar per blok sel",
      },
    ],
  },
  {
    id: "iot-smart-greenhouse",
    slug: "iot-smart-greenhouse",
    segment: "IoT",
    category: "IOT & HARDWARE • ESP32 CLOUD",
    categoryLabel: "IoT & Mikrokontroler ESP32",
    campusLevel: "Tugas Akhir D4/S1 Teknik Elektro & Informatika",
    launchDate: "Desember 2025",
    publishedAt: "2025-12-12",
    title: "Smart Greenhouse Monitoring Kelembapan Tanah & Pompa Otomatis",
    description:
      "Integrasi ESP32 dengan sensor DHT22 dan soil moisture yang mengirim telemetry secara real-time via MQTT ke dashboard Next.js, dilengkapi kontrol relay pompa otomatis dan notifikasi Telegram.",
    outcomeMetric: "Latensi sinkronisasi sensor < 1,2 detik saat demo",
    projectStatusLabel: "Firmware Arduino + Cloud Dashboard",
    stack: ["ESP32", "C++ Arduino", "MQTT", "Next.js Dashboard"],
    href: "/portfolio/iot-smart-greenhouse",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/joki-iot",
    relatedServiceLabel: "Lihat Joki IoT & Arduino",
    image: {
      src: "/images/showcase-3.svg",
      alt: "Dashboard monitoring sensor IoT ESP32 real-time",
    },
    gallery: [
      {
        src: "/images/showcase-3.svg",
        alt: "Dashboard grafik kelembapan tanah, suhu udara, dan status relay pompa otomatis",
      },
      {
        src: "/images/service-iot-1.svg",
        alt: "Skema pengkabelan ESP32, sensor DHT22, sensor tanah, dan modul relay 5V",
      },
      {
        src: "/images/service-iot-2.svg",
        alt: "Log komunikasi broker MQTT dan integrasi alert ambang batas ke Telegram",
      },
      {
        src: "/images/feature-cepat.svg",
        alt: "Panduan flashing firmware dan pengujian live demo jarak jauh",
      },
    ],
  },
  {
    id: "mobile-presensi-flutter",
    slug: "mobile-presensi-flutter",
    segment: "Web & Mobile",
    category: "APLIKASI MOBILE • FLUTTER & REST API",
    categoryLabel: "Aplikasi Mobile Android & API",
    campusLevel: "Proyek Tugas Akhir Sistem Informasi",
    launchDate: "November 2025",
    publishedAt: "2025-11-15",
    title: "Aplikasi Mobile Presensi Mahasiswa Berbasis QR Code & Geofencing",
    description:
      "Aplikasi Android Flutter dengan pemindaian QR dinamis per sesi kuliah, validasi radius koordinat GPS kampus, riwayat absensi mahasiswa, serta panel admin dosen berbasis Laravel.",
    outcomeMetric: "Siap install APK & lulus uji UAT pembimbing",
    projectStatusLabel: "APK Release + Panel Laravel",
    stack: ["Flutter", "Laravel REST API", "MySQL", "Google Maps"],
    href: "/portfolio/mobile-presensi-flutter",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/joki-aplikasi",
    relatedServiceLabel: "Lihat Joki Aplikasi Mobile",
    image: {
      src: "/images/showcase-4.svg",
      alt: "Aplikasi mobile presensi QR dan GPS berbasis Flutter",
    },
    gallery: [
      {
        src: "/images/showcase-4.svg",
        alt: "Layar utama presensi QR dinamis dan status geofencing radius ruang kelas",
      },
      {
        src: "/images/service-mobile-1.svg",
        alt: "Tampilan Flutter riwayat kehadiran mahasiswa dan detail mata kuliah",
      },
      {
        src: "/images/service-mobile-2.svg",
        alt: "Panel web dosen Laravel untuk generate sesi QR dan ekspor rekap absensi",
      },
      {
        src: "/images/service-web-1.svg",
        alt: "Arsitektur REST API dan skema relasi tabel presensi MySQL",
      },
    ],
  },
  {
    id: "diagram-erp-campus",
    slug: "diagram-erp-campus",
    segment: "Tugas Kuliah",
    category: "DIAGRAM SISTEM & UI/UX • PROYEK RPL",
    categoryLabel: "Diagram Sistem & UI/UX",
    campusLevel: "Tugas Besar Rekayasa Perangkat Lunak",
    launchDate: "Oktober 2025",
    publishedAt: "2025-10-20",
    title: "Paket Dokumen SRS, UML Lengkap, ERD & Prototype Figma E-Library",
    description:
      "Penyusunan dokumen SRS standar IEEE, Use Case, Activity, Sequence, dan Class Diagram UML 2.5, ERD ternormalisasi, hingga clickable prototype Figma 12 screen siap presentasi.",
    outcomeMetric: "ACC langsung di presentasi UTS & UAS RPL",
    projectStatusLabel: "Dokumen SRS, Diagram & Figma",
    stack: ["Figma", "UML 2.5", "DFD Level 0–2", "MySQL ERD"],
    href: "/portfolio/diagram-erp-campus",
    ctaLabel: "LIHAT DETAIL PROYEK",
    relatedServiceHref: "/joki-diagram-sistem",
    relatedServiceLabel: "Lihat Joki Diagram Sistem",
    image: {
      src: "/images/showcase-5.svg",
      alt: "Diagram UML, ERD, dan prototype Figma untuk tugas RPL",
    },
    gallery: [
      {
        src: "/images/showcase-5.svg",
        alt: "Ringkasan Use Case, Sequence Diagram, dan struktur ERD sistem E-Library kampus",
      },
      {
        src: "/images/process-overview.svg",
        alt: "Alur proses sistem dan DFD Level 0–2 yang konsisten dari konteks hingga detail",
      },
      {
        src: "/images/service-web-2.svg",
        alt: "Wireframe dan prototype interaktif Figma 12 screen untuk demo presentasi RPL",
      },
      {
        src: "/images/feature-privasi.svg",
        alt: "Checklist kelengkapan dokumen SRS IEEE dan privasi data proyek mahasiswa",
      },
    ],
  },
];

export function getJokiPortfolioBySlug(
  slug: string,
): JokiPortfolioDetail | undefined {
  return JOKI_PORTFOLIO.find((item) => item.slug === slug || item.id === slug);
}

export function toJokiPortfolioDetailContent(
  item: JokiPortfolioDetail,
): PortfolioDetailContent {
  const metadata: PortfolioMetadataField[] = [
    { label: "Jenjang", value: item.campusLevel },
    { label: "Kategori", value: item.categoryLabel },
    { label: "Selesai", value: item.launchDate },
    { label: "Hasil", value: item.outcomeMetric },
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
