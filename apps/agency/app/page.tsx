import type { Metadata } from "next";
import {
  Bot,
  Briefcase,
  Cpu,
  CreditCard,
  Globe,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { buildPageMetadata } from "@jurukode/seo";
import {
  AboutBento,
  AboutHeroScene,
  AboutRingScene,
  AboutTilesScene,
  ChatScene,
  CleanScene,
  DeployScene,
  FaqAccordion,
  GuardScene,
  JsonLdScript,
  KonsulScene,
  NumberedFeatureAccordion,
  PayScene,
  PriceScene,
  PricingSection,
  ProcessBentoGrid,
  RoiScene,
  ScaleScene,
  ScopeScene,
  SeoScene,
  ServicesExplorer,
  ShowcaseGrid,
  SplitHero,
  SprintScene,
  StepScene,
  TestimonialGrid,
  UatScene,
  WhatsAppConsultationSplit,
  WhyChooseUsGrid,
} from "@jurukode/ui";
import { CleanCodeComparisonToggle } from "@/components/ServiceInteractiveDemos";
import { JokiStudentCtaSection } from "@/components/JokiStudentCtaSection";
import { ServiceShowcaseVisuals } from "@/components/ServiceShowcaseVisuals";
import {
  AGENCY_SITE_CONFIG,
  getAgencyJokiStorefrontUrl,
  getAgencyJokiWhatsAppCta,
  getAgencySiteUrl,
} from "@/data/site";
import { AGENCY_TESTIMONIALS_SUMMARY } from "@/data/testimonials";
import {
  getAgencyPortfolios,
  getAgencyPricingData,
  getAgencyResolvedSettings,
  getAgencyTestimonials,
} from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

const HOMEPAGE_TITLE =
  "JuruKode Technology — Jasa Website Mulai Rp 200rb, ERP, Aplikasi & AI Bisnis";

const baseMetadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: HOMEPAGE_TITLE,
  description:
    "Upscale bisnis mulai Rp 200.000 untuk jasa pembuatan landing page & website UMKM murah, hingga sistem ERP/CRM custom, aplikasi mobile, payment gateway, dan automasi AI.",
  path: "/",
  keywords: [
    "software house indonesia",
    "jasa pembuatan website bisnis",
    "jasa pembuatan website murah",
    "jasa landing page 200rb",
    "jasa landing page murah",
    "bikin website umkm murah",
    "jasa pembuatan erp",
    "jasa pembuatan aplikasi",
    "integrasi payment gateway",
  ],
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    absolute: HOMEPAGE_TITLE,
  },
};

const CLIENT_PARTNER_ITEMS = [
  {
    name: "Badan Gizi Nasional",
    subtitle: "Instansi Pemerintah",
    image: {
      src: "/images/clients/bgn.png",
      alt: "Logo Badan Gizi Nasional Republik Indonesia",
      className: "h-10 w-auto max-w-[170px] object-contain sm:h-11",
    },
    showLabel: false,
  },
  {
    name: "Bank BRI",
    subtitle: "Perbankan & BUMN",
    image: {
      src: "/images/clients/bri.png",
      alt: "Logo Bank Rakyat Indonesia (BRI)",
      className: "h-7 w-auto max-w-[140px] object-contain sm:h-8",
    },
    showLabel: false,
  },
  {
    name: "Crave",
    subtitle: "Perusahaan Swasta",
    image: {
      src: "/images/clients/crave.png",
      alt: "Logo Crave",
      className: "h-8 w-auto object-contain sm:h-9",
    },
    showLabel: true,
  },
  {
    name: "UNJ",
    subtitle: "Universitas Negeri Jakarta",
    image: {
      src: "/images/clients/unj.png",
      alt: "Logo Universitas Negeri Jakarta (UNJ)",
      className: "h-10 w-auto object-contain sm:h-11",
    },
    showLabel: true,
  },
  {
    name: "UNPAM",
    subtitle: "Universitas Pamulang",
    image: {
      src: "/images/clients/unpam.png",
      alt: "Logo Universitas Pamulang (UNPAM)",
      className: "h-10 w-auto object-contain sm:h-11",
    },
    showLabel: true,
  },
  {
    name: "Universitas Indraprasta PGRI",
    subtitle: "Perguruan Tinggi",
    image: {
      src: "/images/clients/unindra.png",
      alt: "Logo Universitas Indraprasta PGRI (UNINDRA)",
      className: "h-9 w-auto max-w-[175px] object-contain sm:h-10",
    },
    showLabel: false,
  },
  {
    name: "IPTEK School",
    subtitle: "Institusi Pendidikan",
    image: {
      src: "/images/clients/iptek-school.png",
      alt: "Logo IPTEK School",
      className: "h-10 w-auto object-contain sm:h-11",
    },
    showLabel: true,
  },
  {
    name: "SMP Gelora / Sekolah Ghama",
    subtitle: "Institusi Pendidikan",
    image: {
      src: "/images/clients/smp-gelora.png",
      alt: "Logo SMP Gelora / Sekolah Ghama",
      className: "h-10 w-auto max-w-[170px] object-contain sm:h-11",
    },
    showLabel: false,
  },
];

const HOME_SERVICES = [
  {
    id: "website-webapp",
    title: "Website & Web App",
    description:
      "Company profile berkecepatan tinggi, katalog B2B, hingga e-commerce custom SEO-ready yang langsung mengonversi pengunjung ke WhatsApp tim sales.",
    href: "/jasa-pembuatan-website",
    ctaLabel: "LIHAT LAYANAN WEBSITE",
    icon: <Globe className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-website-1.svg",
      alt: "Antarmuka website bisnis dan katalog B2B modern",
    },
    secondaryVisual: {
      src: "/images/service-website-2.svg",
      alt: "Sistem komponen dan performa web berkecepatan tinggi",
    },
    visualContent: <ServiceShowcaseVisuals variant="website" />,
  },
  {
    id: "erp-crm",
    title: "ERP / CRM & Sistem Bisnis",
    description:
      "Digitalisasi alur penjualan, pengadaan, gudang multi-cabang, dan penagihan otomatis sesuai SOP perusahaan tanpa biaya lisensi per-user.",
    href: "/jasa-pembuatan-erp",
    ctaLabel: "PELAJARI SOLUSI ERP",
    icon: <Workflow className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-erp-1.svg",
      alt: "Dashboard ERP manajemen stok dan KPI perusahaan",
    },
    secondaryVisual: {
      src: "/images/service-erp-2.svg",
      alt: "Daftar modul persetujuan dan invoice otomatis",
    },
    visualContent: <ServiceShowcaseVisuals variant="erp" />,
  },
  {
    id: "aplikasi-mobile",
    title: "Aplikasi Mobile Android & iOS",
    description:
      "Aplikasi mobile untuk tim lapangan, kurir, sales order, hingga portal pelanggan dengan dukungan GPS, kamera, dan mode offline-first.",
    href: "/jasa-pembuatan-aplikasi",
    ctaLabel: "LIHAT APLIKASI MOBILE",
    icon: <Smartphone className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-mobile-1.svg",
      alt: "Tampilan aplikasi mobile Android dan iOS bisnis",
    },
    secondaryVisual: {
      src: "/images/service-mobile-2.svg",
      alt: "Sinkronisasi data lapangan dan GPS check-in",
    },
    visualContent: <ServiceShowcaseVisuals variant="mobile" />,
  },
  {
    id: "ai-automasi",
    title: "AI & Automasi Bisnis",
    description:
      "Bangun AI Knowledge Assistant berbasis SOP internal serta API Machine Learning untuk ekstraksi dokumen dan prediksi operasional.",
    href: "/jasa-ai",
    ctaLabel: "EKSPLORASI JASA AI",
    icon: <Bot className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-ai-1.svg",
      alt: "AI Knowledge Assistant berbasis dokumen internal perusahaan",
    },
    secondaryVisual: {
      src: "/images/service-ai-2.svg",
      alt: "Alur automasi layanan pelanggan dan pemrosesan dokumen",
    },
    visualContent: <ServiceShowcaseVisuals variant="ai" />,
  },
  {
    id: "api-cloud-integrasi",
    title: "API, Cloud & Integrasi",
    description:
      "Integrasi payment gateway QRIS & Virtual Account (Midtrans/Xendit), REST API scalable, serta pemeliharaan Cloud VPS 24/7.",
    href: "/jasa-integrasi-payment-gateway",
    ctaLabel: "LIHAT INTEGRASI API",
    icon: <CreditCard className="h-4 w-4" aria-hidden="true" />,
    primaryVisual: {
      src: "/images/service-api-1.svg",
      alt: "Integrasi payment gateway QRIS dan Virtual Account otomatis",
    },
    secondaryVisual: {
      src: "/images/service-api-2.svg",
      alt: "Arsitektur webhook dan REST API berstandar keamanan tinggi",
    },
    visualContent: <ServiceShowcaseVisuals variant="api" />,
  },
];

const HOME_NUMBERED_FEATURES = [
  {
    id: "clean-code",
    number: "01.",
    title: "Standar Clean Code & TypeScript Strict",
    description:
      "Kode disusun modular dengan TypeScript strict, validasi skema input, dan automated testing sehingga mudah dirawat serta siap diserahterimakan ke tim internal Anda.",
    href: "/about",
    ctaLabel: "LIHAT STANDAR TEKNIS",
    visual: <CleanScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-clean-code.svg",
      alt: "Perbandingan kualitas kode clean code dan arsitektur modular",
    },
  },
  {
    id: "seo-architecture",
    number: "02.",
    title: "Arsitektur SEO & Core Web Vitals B2B",
    description:
      "Setiap halaman layanan dan artikel dirender di server (SSR/SSG) dengan canonical URL, Schema.org JSON-LD, dan skor performa tinggi untuk memaksimalkan visibilitas Google.",
    href: "/jasa-pembuatan-website",
    ctaLabel: "PELAJARI ARSITEKTUR WEB",
    visual: <SeoScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-architecture.svg",
      alt: "Arsitektur SEO teknis dan rendering cepat Next.js",
    },
  },
  {
    id: "payment-api",
    number: "03.",
    title: "Integrasi Payment Gateway & Webhook Idempotent",
    description:
      "Midtrans dan Xendit bisa mengirim notifikasi dua kali. Kami memastikan tiap invoice hanya diproses sekali lewat verifikasi signature serta transaksi atomik.",
    href: "/jasa-integrasi-payment-gateway",
    ctaLabel: "LIHAT INTEGRASI PAYMENT",
    visual: <PayScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-payment.svg",
      alt: "Verifikasi webhook payment gateway otomatis dan aman",
    },
  },
  {
    id: "dedicated-support",
    number: "04.",
    title: "Garansi Pemeliharaan & Source Code 100% Milik Klien",
    description:
      "Tidak ada ketergantungan vendor terkunci. Seluruh repositori kode, dokumentasi API, dan akses server diserahkan penuh kepada perusahaan disertai garansi perbaikan bug.",
    href: "/harga",
    ctaLabel: "LIHAT PAKET & GARANSI",
    visual: <GuardScene className="aspect-[420/240] w-full" />,
    image: {
      src: "/images/feature-support.svg",
      alt: "Jaminan kepemilikan kode penuh dan dukungan teknis pasca-rilis",
    },
  },
];

const HOME_PROCESS_STEPS = [
  {
    stepLabel: "01 Kirim Detail",
    title: "Konsultasi & Pengiriman Kebutuhan",
    description:
      "Diskusikan tujuan bisnis, fitur prioritas, serta target waktu melalui WhatsApp tanpa biaya konsultasi awal.",
    visual: <KonsulScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "02 Scope & Estimasi",
    title: "Pemetaan Ruang Lingkup & Penawaran",
    description:
      "Tim engineer merumuskan spesifikasi teknis, arsitektur sistem, jadwal milestone, dan estimasi biaya transparan.",
    visual: <ScopeScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "03 Desain & Sprint",
    title: "Perancangan UI/UX & Pengembangan",
    description:
      "Eksekusi bertahap per sprint dengan tautan staging berkala agar Anda dapat memantau progres secara langsung.",
    visual: <SprintScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "04 UAT & Revisi",
    title: "Pengujian Kualitas & Penyesuaian",
    description:
      "Uji skenario bisnis (UAT), pengecekan performa, keamanan endpoint, dan penyempurnaan akhir sebelum rilis.",
    visual: <UatScene className="my-2 aspect-[420/260] w-full" />,
  },
  {
    stepLabel: "05 Pelunasan",
    title: "Deploy Produksi, Serah Terima & Garansi",
    description:
      "Peluncuran ke domain perusahaan, penyerahan penuh source code beserta dokumentasi, dan aktivasi garansi pasca-rilis.",
    visual: <DeployScene className="my-2 aspect-[420/260] w-full" />,
  },
];

const WHY_CHOOSE_US_ITEMS = [
  {
    title: "Fokus ROI & Kebutuhan Bisnis Nyata",
    description:
      "Solusi dirancang untuk mempercepat alur kerja tim dan konversi pelanggan, bukan sekadar tampilan kosmetik.",
    icon: <Briefcase className="h-5 w-5" aria-hidden="true" />,
    visual: <RoiScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/portfolio",
  },
  {
    title: "Harga Transparan Tanpa Biaya Tersembunyi",
    description:
      "20 paket terstruktur mulai Rp 200 ribu untuk landing page hingga sistem enterprise custom dengan ruang lingkup jelas di awal.",
    icon: <CreditCard className="h-5 w-5" aria-hidden="true" />,
    visual: <PriceScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/harga",
  },
  {
    title: "Arsitektur Skalabel & Siap Dikembangkan",
    description:
      "Basis kode bersih berbasis TypeScript dan PostgreSQL memudahkan ekspansi modul di masa depan.",
    icon: <Cpu className="h-5 w-5" aria-hidden="true" />,
    visual: <ScaleScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/jasa-pembuatan-erp",
  },
  {
    title: "Komunikasi Langsung dengan Tim Engineer",
    description:
      "Diskusi teknis cepat via WhatsApp dengan tim yang membangun produk Anda dari awal hingga live.",
    icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
    visual: <ChatScene className="mt-2 aspect-[420/260] w-full" />,
    href: "/about",
  },
];

const HOME_FAQS = [
  {
    question: "Bagaimana alur memesan jasa pengembangan sistem di JuruKode?",
    answer:
      "Klik tombol Chat Sekarang atau pilih paket harga untuk langsung terhubung ke WhatsApp tim kami. Kami akan menjadwalkan sesi konsultasi gratis guna memetakan kebutuhan fitur, estimasi waktu, dan rincian biaya sebelum pengerjaan dimulai.",
  },
  {
    question: "Apakah source code dan akses server sepenuhnya menjadi milik perusahaan?",
    answer:
      "Ya. Setelah pelunasan tahap akhir, seluruh repositori source code, skema database, file desain Figma, dan akses akun cloud/domain diserahkan 100% kepada perusahaan klien.",
  },
  {
    question: "Apakah website JuruKode menyediakan checkout pembayaran langsung?",
    answer:
      "Tidak. Situs jurukode.id berfokus pada konsultasi gratis via WhatsApp agar setiap proyek diawali dengan kesepakatan ruang lingkup yang jelas. Untuk klien yang membutuhkan sistem pembayaran otomatis di situs mereka sendiri, kami menyediakan layanan khusus Integrasi Payment Gateway.",
  },
  {
    question: "Bisakah JuruKode mengintegrasikan sistem baru dengan ERP atau aplikasi lama kami?",
    answer:
      "Bisa. Tim backend kami berpengalaman membangun jembatan REST API, webhook sinkronisasi stok/order, dan migrasi data terstruktur dari sistem atau spreadsheet eksisting.",
  },
  {
    question: "Apakah ada garansi pemeliharaan setelah aplikasi tayang?",
    answer:
      "Setiap proyek mendapatkan garansi perbaikan bug pasca-rilis sesuai paket (30–60 hari), dan tersedia pula paket Maintenance Website & Cloud VPS bulanan untuk pemantauan berkelanjutan.",
  },
];

export default async function HomePage() {
  const [settings, portfolios, pricingData, testimonials] = await Promise.all([
    getAgencyResolvedSettings(),
    getAgencyPortfolios(),
    getAgencyPricingData(),
    getAgencyTestimonials(),
  ]);
  const waCta = settings.getWaCta();
  const phoneDigits = settings.phoneDigits;
  const jokiUrl = getAgencyJokiStorefrontUrl();
  const jokiWaCta = getAgencyJokiWhatsAppCta();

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
            Bangun Sistem &amp;{" "}
            <span className="text-[var(--brand-accent,#145CF2)]">
              Kembangkan Bisnis
            </span>
          </>
        }
        subtitle="Partner software house B2B terpercaya untuk UMKM hingga korporasi di Indonesia. Kami merancang website berkinerja tinggi, sistem ERP custom, aplikasi mobile, dan automasi AI yang terukur."
        primaryCta={{
          label: "Konsultasi Gratis via WA",
          href: waCta,
        }}
        secondaryCta={{
          label: "Lihat Paket Harga",
          href: "#harga",
        }}
        ratingProof={{
          avatars: [
            { src: "/images/avatar-1.svg", alt: "Klien Korporasi JuruKode" },
            { src: "/images/avatar-2.svg", alt: "Klien UMKM JuruKode" },
            { src: "/images/avatar-3.svg", alt: "Klien Agensi JuruKode" },
          ],
          stars: 5,
          ratingText: "4.9 / 5 dari 40+ proyek bisnis, agensi, dan korporasi",
        }}
        heroImage={{
          src: "/images/hero-client-happy.png",
          alt: "Pemilik usaha UMKM, founder bisnis B2B memegang ponsel dan MacBook, serta mahasiswa membawa ransel dan laptop tersenyum bersama JuruKode",
          variant: "bottom-mockup",
        }}
        partnerStrip={{
          title:
            "Dipercaya Instansi Pemerintah, Perusahaan Swasta, Sekolah & Perguruan Tinggi",
          items: CLIENT_PARTNER_ITEMS,
          marquee: true,
        }}
      />

      <ServicesExplorer
        headingTop="Solusi Digital"
        headingMuted="Sesuai Skala Bisnis"
        subtitle="Pilih kategori layanan utama untuk melihat pendekatan teknis dan hasil akhir yang kami bangun."
        services={HOME_SERVICES}
      />

      <AboutBento
        headingTop="Partner Engineering"
        headingMuted="Untuk Pertumbuhan Nyata"
        description="JuruKode Technology menggabungkan disiplin arsitektur perangkat lunak modern dengan pemahaman proses operasional bisnis di Indonesia, mulai dari UMKM berkembang hingga sistem multi-cabang."
        visualSlot={
          <AboutHeroScene className="aspect-[560/300] w-full self-center lg:h-full lg:self-stretch" />
        }
        metrics={[
          {
            title: "Proyek Bisnis Terselesaikan",
            value: "40+",
            description:
              "Mencakup website B2B, ERP gudang, aplikasi mobile, dan integrasi API.",
            visual: <AboutTilesScene className="my-2 aspect-[300/130] w-full" />,
          },
          {
            title: "Tingkat Kepuasan Klien",
            value: "98%",
            description:
              "Didukung komunikasi transparan, milestone jelas, dan garansi pasca-rilis.",
            visual: <AboutRingScene className="my-2 aspect-[300/130] w-full" />,
          },
        ]}
      />

      <NumberedFeatureAccordion
        headingTop="Standar Kualitas"
        headingMuted="Di Setiap Baris Kode"
        subtitle="Kami membangun fondasi sistem yang mudah dirawat, cepat diindeks mesin pencari, dan aman untuk transaksi bisnis Anda."
        items={HOME_NUMBERED_FEATURES}
      />

      <section className="w-full bg-white pb-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <CleanCodeComparisonToggle />
        </div>
      </section>

      <ProcessBentoGrid
        headingTop="Alur Kerja Rapi"
        headingMuted="Dari Brief ke Live"
        subtitle="Lima tahapan transparan mulai dari konsultasi gratis hingga peluncuran sistem dan penyerahan kode penuh."
        visualSlot={
          <StepScene className="aspect-[420/260] w-full md:aspect-auto md:h-full md:self-stretch" />
        }
        interactiveStepper
        steps={HOME_PROCESS_STEPS}
      />

      <WhyChooseUsGrid
        headingTop="Mengapa Perusahaan"
        headingMuted="Memilih JuruKode"
        subtitle="Pendekatan engineering yang terukur, transparan, dan berorientasi langsung pada efisiensi operasional serta konversi."
        items={WHY_CHOOSE_US_ITEMS}
      />

      <ShowcaseGrid
        headingTop="Portofolio Proyek"
        headingMuted="Lintas Sektor Bisnis"
        subtitle="Studi kasus nyata implementasi website, ERP, aplikasi mobile, dan AI bagi klien UMKM, agensi, korporasi, hingga instansi."
        items={portfolios.slice(0, 5)}
        viewAllLink={{
          label: "Lihat Semua Studi Kasus",
          href: "/portfolio",
        }}
      />

      <PricingSection
        headingTop="Upscale Bisnis"
        headingMuted="Mulai Rp 200 Ribu"
        subtitle="Tersedia mulai Starter Landing Page Rp 200rb (tanpa domain & hosting) hingga Company Profile, ERP, dan aplikasi enterprise. Klik konsultasi via WhatsApp."
        categories={pricingData.categories}
        packages={pricingData.packages}
        previewCount={4}
        brandName={settings.brandName}
        whatsappPhone={phoneDigits}
        showAllLink={{
          label: `Lihat Semua ${pricingData.packages.length} Paket Harga`,
          href: "/harga",
        }}
      />

      <JokiStudentCtaSection jokiUrl={jokiUrl} whatsappHref={jokiWaCta} />

      <TestimonialGrid
        headingTop="Dipercaya Pemilik Usaha"
        headingMuted="& Tim Operasional"
        subtitle="Pengalaman nyata klien setelah mengimplementasikan website, ERP, payment gateway, dan asisten AI bersama JuruKode."
        summary={AGENCY_TESTIMONIALS_SUMMARY}
        items={testimonials}
      />

      <FaqAccordion
        headingTop="Pertanyaan Umum"
        headingMuted="Seputar Layanan B2B"
        subtitle="Jawaban ringkas mengenai proses kerja, kepemilikan kode, estimasi biaya, dan garansi pemeliharaan."
        items={HOME_FAQS}
      />

      <WhatsAppConsultationSplit
        heading="Diskusikan Kebutuhan Sistem Bisnis Anda"
        subtitle="Ceritakan tantangan operasional atau target digitalisasi perusahaan Anda. Konsultasi awal gratis tanpa komitmen pembelian."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
