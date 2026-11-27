import type { ShowcaseItem } from "@jurukode/ui";

export interface JokiPortfolioDetail extends ShowcaseItem {
  segment: "Skripsi IT" | "Web & Mobile" | "IoT" | "Machine Learning" | "Tugas Kuliah";
  campusLevel: string;
  outcomeMetric: string;
  stack: string[];
}

export const JOKI_PORTFOLIO: JokiPortfolioDetail[] = [
  {
    id: "skripsi-web-akademik",
    segment: "Skripsi IT",
    category: "SKRIPSI IT • SISTEM PENDUKUNG KEPUTUSAN",
    campusLevel: "Tugas Akhir S1 Teknik Informatika",
    title: "Sistem Informasi Rekomendasi Beasiswa Metode TOPSIS & SAW",
    description:
      "Aplikasi web fullstack Next.js dengan perhitungan bobot kriteria dinamis, perbandingan skor kandidat, ekspor berita acara PDF, dan panduan lengkap BAB 4.",
    outcomeMetric: "Lulus sidang dengan nilai A & demo zero-error",
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS", "TOPSIS"],
    href: "/skripsi",
    ctaLabel: "LIHAT LAYANAN SKRIPSI",
    image: {
      src: "/images/showcase-1.svg",
      alt: "Dashboard sistem informasi skripsi metode TOPSIS JuruKode Joki",
    },
  },
  {
    id: "ml-computer-vision",
    segment: "Machine Learning",
    category: "MACHINE LEARNING • COMPUTER VISION",
    campusLevel: "Skripsi S1 Ilmu Komputer",
    title: "Klasifikasi Penyakit Daun Padi Menggunakan MobileNetV2 & Web Demo",
    description:
      "Pipeline preprocessing dataset citra, augmentasi data, training CNN dengan kurva evaluasi lengkap, serta antarmuka upload gambar berbasis Streamlit.",
    outcomeMetric: "Akurasi validasi 94,6% + confusion matrix lengkap",
    stack: ["Python", "TensorFlow", "MobileNetV2", "Streamlit"],
    href: "/joki-machine-learning",
    ctaLabel: "EKSPLORASI JOKI ML",
    image: {
      src: "/images/showcase-2.svg",
      alt: "Antarmuka klasifikasi citra Machine Learning CNN untuk skripsi",
    },
  },
  {
    id: "iot-smart-greenhouse",
    segment: "IoT",
    category: "IOT & HARDWARE • ESP32 CLOUD",
    campusLevel: "Tugas Akhir D4/S1 Teknik Elektro & Informatika",
    title: "Smart Greenhouse Monitoring Kelembapan Tanah & Pompa Otomatis",
    description:
      "Integrasi ESP32 dengan sensor DHT22 & soil moisture yang mengirim telemetry ke dashboard web real-time via MQTT dan notifikasi Telegram.",
    outcomeMetric: "Latensi sinkronisasi sensor < 1,2 detik saat demo",
    stack: ["ESP32", "C++ Arduino", "MQTT", "Next.js Dashboard"],
    href: "/joki-iot",
    ctaLabel: "LIHAT JOKI IOT",
    image: {
      src: "/images/showcase-3.svg",
      alt: "Dashboard monitoring sensor IoT ESP32 real-time",
    },
  },
  {
    id: "mobile-presensi-flutter",
    segment: "Web & Mobile",
    category: "APLIKASI MOBILE • FLUTTER & REST API",
    campusLevel: "Proyek Tugas Akhir Sistem Informasi",
    title: "Aplikasi Mobile Presensi Mahasiswa Berbasis QR Code & Geofencing",
    description:
      "Aplikasi Android Flutter dengan pemindaian QR dinamis, validasi radius GPS kampus, dan rekap kehadiran dosen di panel web Laravel.",
    outcomeMetric: "Siap install APK & lulus uji UAT pembimbing",
    stack: ["Flutter", "Laravel REST API", "MySQL", "Google Maps"],
    href: "/joki-aplikasi",
    ctaLabel: "LIHAT JOKI APLIKASI",
    image: {
      src: "/images/showcase-4.svg",
      alt: "Aplikasi mobile presensi QR dan GPS berbasis Flutter",
    },
  },
  {
    id: "diagram-erp-campus",
    segment: "Tugas Kuliah",
    category: "DIAGRAM SISTEM & UI/UX • PROYEK RPL",
    campusLevel: "Tugas Besar Rekayasa Perangkat Lunak",
    title: "Paket Dokumen SRS, UML Lengkap, ERD & Prototype Figma E-Library",
    description:
      "Penyusunan dokumen SRS IEEE, Use Case, Sequence, Class Diagram, ERD ternormalisasi, hingga clickable prototype Figma 12 screen.",
    outcomeMetric: "ACC langsung di presentasi UTS & UAS RPL",
    stack: ["Figma", "UML 2.5", "DFD Level 0–2", "MySQL ERD"],
    href: "/joki-diagram-sistem",
    ctaLabel: "LIHAT JOKI DIAGRAM",
    image: {
      src: "/images/showcase-5.svg",
      alt: "Diagram UML, ERD, dan prototype Figma untuk tugas RPL",
    },
  },
];
