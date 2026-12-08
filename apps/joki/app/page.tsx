import type { Metadata } from "next";
import {
  BrainCircuit,
  Clock,
  Cpu,
  Database,
  FileCode2,
  Globe,
  GraduationCap,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { buildPageMetadata } from "@jurukode/seo";
import {
  AboutBento,
  FaqAccordion,
  JokiAboutHeroScene,
  JokiAboutPricingScene,
  JokiAboutProjectsScene,
  JokiBriefScene,
  JokiBuildScene,
  JokiCodeExplainScene,
  JokiDemoScene,
  JokiEstimateScene,
  JokiHandoverScene,
  JokiIotScene,
  JokiJourneyScene,
  JokiMlScene,
  JokiMobileScene,
  JokiPackagesScene,
  JokiPrivacyScene,
  JokiRevisionScene,
  JokiSkripsiScene,
  JokiWebScene,
  JokiWhyBriefingScene,
  JokiWhyBudgetScene,
  JokiWhyPrivacyScene,
  JokiWhySpecsScene,
  JsonLdScript,
  NumberedFeatureAccordion,
  PricingSection,
  ProcessBentoGrid,
  ServicesExplorer,
  SplitHero,
  TestimonialGrid,
  WhatsAppConsultationSplit,
  WhyChooseUsGrid,
} from "@jurukode/ui";
import { JokiEstimatorSection } from "@/components/JokiEstimatorSection";
import { JOKI_SITE_CONFIG, getJokiSiteUrl } from "@/data/site";
import { JOKI_TESTIMONIALS_SUMMARY } from "@/data/testimonials";
import {
  getJokiPricingData,
  getJokiResolvedSettings,
  getJokiTestimonials,
} from "@/lib/cms";

const siteUrl = getJokiSiteUrl();

const baseMetadata = buildPageMetadata({
  siteUrl,
  siteName: JOKI_SITE_CONFIG.brandName,
  title:
    "JuruKode Joki — Jasa Joki Tugas IT, Coding, Skripsi, Web, Mobile & IoT",
  description:
    "Joki IT, web, aplikasi mobile, IoT, machine learning, dan pendampingan skripsi IT terpercaya untuk mahasiswa. 44 paket ramah mahasiswa mulai Rp 10.000, konsultasi gratis via WhatsApp.",
  path: "/",
  keywords: [
    "joki tugas it",
    "joki coding",
    "joki skripsi it",
    "joki website mahasiswa",
    "joki machine learning",
    "joki iot esp32",
  ],
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    absolute:
      "JuruKode Joki — Jasa Joki Tugas IT, Coding, Skripsi, Web, Mobile & IoT",
  },
};

const PARTNER_STACK_ITEMS = [
  {
    name: "Next.js & Laravel",
    subtitle: "WEB FULLSTACK",
    icon: <Globe className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "Flutter & Kotlin",
    subtitle: "MOBILE ANDROID",
    icon: <Smartphone className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "Python & PyTorch",
    subtitle: "AI & MACHINE LEARNING",
    icon: <BrainCircuit className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "ESP32 & Arduino",
    subtitle: "IOT & SENSOR",
    icon: <Cpu className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "MySQL & PostgreSQL",
    subtitle: "DATABASE & ERD",
    icon: <Database className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: "Figma & UML",
    subtitle: "UI/UX & DIAGRAM",
    icon: <Palette className="h-4 w-4" aria-hidden="true" />,
  },
];

const HOME_SERVICES = [
  {
    id: "joki-web",
    title: "Joki Website & Web App",
    description:
      "Landing page, aplikasi web CRUD fullstack (Laravel/Next.js), hingga sistem informasi skripsi siap demo lengkap dengan database SQL.",
    href: "/joki-web",
    ctaLabel: "LIHAT JOKI WEBSITE",
    icon: <Globe className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-web-1.svg",
      alt: "Antarmuka web app CRUD dan sistem informasi skripsi mahasiswa",
    },
    secondaryVisual: {
      src: "/images/service-web-2.svg",
      alt: "Desain halaman responsif dan manajemen data web",
    },
    visualContent: <JokiWebScene className="aspect-[560/320] w-full" />,
  },
  {
    id: "joki-skripsi",
    title: "Joki Skripsi & TA IT",
    description:
      "Pengerjaan fleksibel per bab (BAB 1–5), paket Sempro BAB 1–3, hingga Skripsi Full dengan aplikasi sistem dan briefing siap sidang.",
    href: "/skripsi",
    ctaLabel: "LIHAT PAKET SKRIPSI",
    icon: <GraduationCap className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-skripsi-1.svg",
      alt: "Naskah skripsi IT BAB 1 sampai 5 dan aplikasi pendukung",
    },
    secondaryVisual: {
      src: "/images/service-skripsi-2.svg",
      alt: "Pengujian Blackbox dan dokumentasi hasil penelitian",
    },
    visualContent: <JokiSkripsiScene className="aspect-[560/320] w-full" />,
  },
  {
    id: "joki-aplikasi",
    title: "Joki Aplikasi Mobile",
    description:
      "Fix bug Gradle, aplikasi mobile Firebase sederhana, hingga aplikasi Android Flutter + REST API lengkap dengan file APK siap install.",
    href: "/joki-aplikasi",
    ctaLabel: "LIHAT JOKI MOBILE",
    icon: <Smartphone className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-mobile-1.svg",
      alt: "Aplikasi mobile Android dan Flutter terhubung REST API",
    },
    secondaryVisual: {
      src: "/images/service-mobile-2.svg",
      alt: "Verifikasi build APK dan integrasi fitur GPS/QR",
    },
    visualContent: <JokiMobileScene className="aspect-[560/320] w-full" />,
  },
  {
    id: "joki-ml",
    title: "Joki Machine Learning & AI",
    description:
      "Data cleaning, training model klasifikasi/regresi, Deep Learning CNN/YOLO, hingga deployment web NLP/LLM dengan Streamlit atau FastAPI.",
    href: "/joki-machine-learning",
    ctaLabel: "LIHAT JOKI ML & AI",
    icon: <BrainCircuit className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-ml-1.svg",
      alt: "Grafik evaluasi akurasi dan confusion matrix Machine Learning",
    },
    secondaryVisual: {
      src: "/images/service-ml-2.svg",
      alt: "Deployment web demo deteksi objek dan klasifikasi AI",
    },
    visualContent: <JokiMlScene className="aspect-[560/320] w-full" />,
  },
  {
    id: "joki-iot",
    title: "Joki IoT, Diagram & Tugas IT",
    description:
      "Wiring ESP32/Arduino & dashboard IoT, tugas praktikum coding mulai Rp 10rb, desain Figma UI/UX, diagram UML/DFD, hingga deploy cPanel/VPS.",
    href: "/joki-iot",
    ctaLabel: "LIHAT LAYANAN IOT & LAINNYA",
    icon: <Cpu className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-iot-1.svg",
      alt: "Skema wiring ESP32 dan telemetry dashboard IoT real-time",
    },
    secondaryVisual: {
      src: "/images/service-iot-2.svg",
      alt: "Grafik monitoring sensor IoT dan kontrol aktuator jarak jauh",
    },
    visualContent: <JokiIotScene className="aspect-[560/320] w-full" />,
  },
];

const HOME_NUMBERED_FEATURES = [
  {
    id: "kode-paham",
    number: "01.",
    title: "Kode Rapi + Penjelasan Sampai Paham",
    description:
      "Setiap baris kode diberi komentar jelas dan panduan cara menjalankan di laptop Anda. Saat ditanya dosen atau penguji, Anda paham alur programnya.",
    href: "/joki-coding",
    ctaLabel: "LIHAT JOKI CODING",
    visual: <JokiCodeExplainScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-bimbingan.svg",
      alt: "Kode program terstruktur dengan komentar penjelasan untuk mahasiswa",
    },
  },
  {
    id: "revisi-fleksibel",
    number: "02.",
    title: "Bebas Revisi Mengikuti Catatan Dosen",
    description:
      "Revisi tampilan, penyesuaian struktur diagram BAB 3, atau perbaikan alur fitur akibat feedback bimbingan ditangani cepat sesuai kesepakatan awal.",
    href: "/skripsi",
    ctaLabel: "LIHAT LAYANAN SKRIPSI",
    visual: <JokiRevisionScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-revisi.svg",
      alt: "Alur revisi cepat mengikuti catatan dosen pembimbing",
    },
  },
  {
    id: "privasi-terjaga",
    number: "03.",
    title: "Privasi Identitas & File 100% Aman",
    description:
      "Data kampus, nama mahasiswa, judul skripsi, dan repositori tugas Anda dijaga kerahasiaannya sepenuhnya serta tidak pernah dipublikasikan.",
    href: "/privacy",
    ctaLabel: "BACA KEBIJAKAN PRIVASI",
    visual: <JokiPrivacyScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-privasi.svg",
      alt: "Perlindungan privasi file tugas dan identitas mahasiswa",
    },
  },
  {
    id: "harga-mahasiswa",
    number: "04.",
    title: "44 Paket Terstruktur Mulai Rp 10.000",
    description:
      "Tidak perlu bayar mahal untuk bug kecil. Pilih paket sesuai kebutuhan: Quick Fix Rp 10rb, praktikum mingguan Rp 50rb, hingga Skripsi Full.",
    href: "/harga",
    ctaLabel: "CEK 44 PAKET HARGA",
    visual: <JokiPackagesScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-cepat.svg",
      alt: "Pilihan paket harga ramah mahasiswa mulai Rp 10.000",
    },
  },
];

const HOME_PROCESS_STEPS = [
  {
    stepLabel: "01 Kirim Brief",
    title: "Kirim Soal, Modul atau Judul via WA",
    description:
      "Chat admin WhatsApp dengan melampirkan detail tugas, tenggat waktu, dan bahasa/framework yang diminta dosen.",
    visual: <JokiBriefScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "02 Cek Estimasi",
    title: "Konsultasi Gratis & Pilih Paket",
    description:
      "Kami rekomendasikan paket paling hemat dari 44 opsi harga kami beserta estimasi waktu selesai sebelum dikerjakan.",
    visual: <JokiEstimateScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "03 Pengerjaan",
    title: "Eksekusi Cepat oleh Tim Praktisi IT",
    description:
      "Proyek dikerjakan oleh engineer sesuai bidangnya (Web, Mobile, ML, IoT, UI/UX, atau Skripsi) dengan update progres berkala.",
    visual: <JokiBuildScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "04 Demo & Revisi",
    title: "Preview Hasil, Revisi & Penjelasan",
    description:
      "Anda cek hasil lewat video demo/staging, ajukan revisi jika perlu, dan dapatkan penjelasan alur kerja programnya.",
    visual: <JokiDemoScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "05 Siap Kumpul",
    title: "Serah Terima File Lengkap",
    description:
      "Seluruh source code, SQL database, diagram HD, dan dokumen siap dikumpulkan atau didemokan di ruang sidang.",
    visual: <JokiHandoverScene className="my-2 aspect-[420/260] w-full" />,
  },
];

const WHY_CHOOSE_US_ITEMS = [
  {
    title: "Ramah Kantong Mahasiswa",
    description:
      "Harga transparan mulai Rp 10.000 untuk perbaikan bug cepat dan Rp 50.000 untuk modul praktikum atau diagram.",
    icon: <Clock className="h-5 w-5" aria-hidden="true" />,
    visual: <JokiWhyBudgetScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/harga",
  },
  {
    title: "11 Spesialisasi Lengkap",
    description:
      "Satu tempat untuk Web, Mobile, IoT, Machine Learning, Skripsi BAB 1–5, UI/UX, UML/DFD, SQL, hingga Deploy VPS.",
    icon: <Server className="h-5 w-5" aria-hidden="true" />,
    visual: <JokiWhySpecsScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/joki-tugas-it",
  },
  {
    title: "Dibantu Paham Sebelum Sidang",
    description:
      "Tidak sekadar lempar file—kami sertakan panduan instalasi dan penjelasan alur kode supaya Anda siap tanya-jawab.",
    icon: <FileCode2 className="h-5 w-5" aria-hidden="true" />,
    visual: <JokiWhyBriefingScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/skripsi",
  },
  {
    title: "Privasi & Keamanan Terjamin",
    description:
      "Konsultasi langsung lewat WhatsApp tanpa form publik yang membocorkan identitas atau judul tugas akhir Anda.",
    icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
    visual: <JokiWhyPrivacyScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/privacy",
  },
];

const HOME_FAQS = [
  {
    question: "Bagaimana cara pesan joki tugas atau skripsi di JuruKode Joki?",
    answer:
      "Klik tombol Konsultasi Gratis atau pilih salah satu dari 44 paket di halaman Harga untuk langsung terhubung ke WhatsApp admin kami. Kirimkan file soal, modul praktikum, atau judul skripsi untuk mendapatkan estimasi waktu dan biaya secara gratis.",
  },
  {
    question: "Apakah website ini memiliki checkout atau payment gateway otomatis?",
    answer:
      "Tidak. Semua konsultasi, pengecekan brief, dan kesepakatan pengerjaan dilakukan langsung via WhatsApp agar Anda bisa memastikan kecocokan spesifikasi tugas dan harga sebelum memulai.",
  },
  {
    question: "Apakah saya akan dijelaskan cara kerja kodenya sebelum demo atau sidang?",
    answer:
      "Ya! Setiap penyerahan aplikasi atau tugas coding disertai panduan cara menjalankan di laptop Anda serta penjelasan alur kode/algoritma via WhatsApp agar Anda percaya diri saat presentasi.",
  },
  {
    question: "Bisa pesan revisi kalau ada catatan dari dosen pembimbing?",
    answer:
      "Bisa. Setiap paket proyek dan skripsi memiliki jaminan revisi penyesuaian sesuai ruang lingkup yang disepakati di awal tanpa biaya tersembunyi.",
  },
  {
    question: "Apakah tersedia pengerjaan cepat untuk deadline mepet?",
    answer:
      "Tersedia. Untuk error bug fix, tugas praktikum mingguan, maupun diagram sistem tersedia opsi pengerjaan ekspres 1–24 jam tergantung antrean dan kompleksitas.",
  },
];

export default async function JokiHomePage() {
  const [settings, pricingData, testimonials] = await Promise.all([
    getJokiResolvedSettings(),
    getJokiPricingData(),
    getJokiTestimonials(),
  ]);
  const waCta = settings.getWaCta();
  const phoneDigits = settings.phoneDigits;

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.legalName,
    url: settings.siteUrl,
    inLanguage: "id-ID",
  };

  return (
    <>
      <JsonLdScript data={websiteJsonLd} />

      <SplitHero
        title={
          <>
            Joki IT, Web &amp;{" "}
            <span className="text-[var(--brand-accent,#4F46E5)]">
              Aplikasi Terpercaya
            </span>
          </>
        }
        subtitle="Solusi cepat dan aman untuk tugas coding, praktikum, website, aplikasi mobile, IoT, Machine Learning, hingga pendampingan Skripsi IT BAB 1–5. Harga mahasiswa mulai Rp 10.000 dengan konsultasi gratis via WhatsApp."
        primaryCta={{
          label: "Konsultasi Gratis via WA",
          href: waCta,
        }}
        secondaryCta={{
          label: "Lihat 44 Paket Harga",
          href: "#harga",
        }}
        ratingProof={{
          avatars: [
            { src: "/images/avatar-1.svg", alt: "Mahasiswa S1 Informatika" },
            { src: "/images/avatar-2.svg", alt: "Pejuang Skripsi IT" },
            { src: "/images/avatar-3.svg", alt: "Peserta Tugas Besar Kuliah" },
          ],
          stars: 5,
          ratingText: "4.9 / 5 dari 350+ tugas kuliah, proyek & skripsi IT",
        }}
        heroImage={{
          src: "/images/hero-joki-students.png",
          alt: "Tiga mahasiswa informatika Indonesia membawa laptop, tablet, dan ponsel kode tersenyum bersama JuruKode Joki",
          variant: "bottom-mockup",
        }}
        partnerStrip={{
          title: "Teknologi & Mata Kuliah yang Kami Tangani Setiap Hari",
          items: PARTNER_STACK_ITEMS,
        }}
      />

      <ServicesExplorer
        headingTop="11 Layanan Spesialis"
        headingMuted="Untuk Mahasiswa & Tugas IT"
        subtitle="Pilih bidang yang sedang Anda kerjakan—dari fix error ringan hingga sistem skripsi terpadu."
        services={HOME_SERVICES}
      />

      <AboutBento
        headingTop="Bukan Sekadar Joki,"
        headingMuted="Tapi Partner Belajar & Sidang"
        description="JuruKode Joki membantu Anda melewati deadline tugas praktikum, tugas besar, dan tugas akhir tanpa stres—dengan kode bersih, komentar yang mudah dipahami, serta briefing sebelum presentasi."
        visualSlot={
          <JokiAboutHeroScene className="aspect-[560/300] w-full self-center lg:h-full lg:self-stretch" />
        }
        metrics={[
          {
            title: "Proyek & Tugas Selesai",
            value: "350+",
            description:
              "Mencakup website, mobile Flutter, Machine Learning, IoT, dan skripsi IT.",
            visual: (
              <JokiAboutProjectsScene className="my-2 aspect-[300/130] w-full" />
            ),
          },
          {
            title: "Rentang Harga Transparan",
            value: "Rp 10rb+",
            description:
              "44 paket terstruktur ramah kantong mahasiswa hingga sistem skripsi lengkap.",
            visual: (
              <JokiAboutPricingScene className="my-2 aspect-[300/130] w-full" />
            ),
          },
        ]}
      />

      <NumberedFeatureAccordion
        headingTop="Standar Pengerjaan"
        headingMuted="Aman, Rapi & Siap Demo"
        subtitle="Empat komitmen kami agar tugas Anda selesai tepat waktu dan nyaman dipresentasikan."
        items={HOME_NUMBERED_FEATURES}
      />

      <ProcessBentoGrid
        headingTop="Alur Pesan Mudah"
        headingMuted="Dari Kirim Soal ke Siap Kumpul"
        subtitle="Lima langkah cepat tanpa ribet registrasi atau checkout—cukup chat WhatsApp dan kami bantu estimasi."
        visualSlot={
          <JokiJourneyScene className="aspect-[420/260] w-full md:aspect-auto md:h-full md:self-stretch" />
        }
        interactiveStepper
        steps={HOME_PROCESS_STEPS}
      />

      <WhyChooseUsGrid
        headingTop="Kenapa Mahasiswa"
        headingMuted="Memilih JuruKode Joki"
        subtitle="Tarif jujur sesuai tingkat kesulitan, privasi terjaga, dan dukungan teknis sampai aplikasi berjalan di laptop Anda."
        items={WHY_CHOOSE_US_ITEMS}
      />

      <JokiEstimatorSection
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
      />

      <PricingSection
        headingTop={`${pricingData.packages.length} Paket Harga`}
        headingMuted="Mulai Rp 10.000"
        subtitle="Filter berdasarkan kategori layanan untuk melihat estimasi tarif. Klik konsultasi untuk membahas brief Anda via WhatsApp."
        categories={pricingData.categories}
        packages={pricingData.packages}
        previewCount={8}
        brandName={settings.brandName}
        whatsappPhone={phoneDigits}
        showAllLink={{
          label: `Lihat Semua ${pricingData.packages.length} Paket Harga`,
          href: "/harga",
        }}
      />

      <TestimonialGrid
        headingTop="Kata Mahasiswa"
        headingMuted="Yang Sudah Terbantu"
        subtitle="Cerita nyata pengguna layanan coding, Machine Learning, IoT, dan skripsi JuruKode Joki."
        summary={JOKI_TESTIMONIALS_SUMMARY}
        items={testimonials}
      />

      <FaqAccordion
        headingTop="Pertanyaan Umum"
        headingMuted="Seputar JuruKode Joki"
        subtitle="Semua hal yang sering ditanyakan sebelum mengirim brief tugas atau judul skripsi ke admin WhatsApp."
        items={HOME_FAQS}
      />

      <WhatsAppConsultationSplit
        heading="Kirim Tugas atau Judul Skripsi Anda Sekarang"
        subtitle="Konsultasi 100% gratis tanpa kewajiban order. Ceritakan deadline dan kebutuhan Anda via WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
