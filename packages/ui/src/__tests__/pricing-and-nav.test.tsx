import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AboutBento,
  AboutHeroScene,
  AboutRingScene,
  AboutSrcScene,
  AboutTilesScene,
  AnnouncementBar,
  BrandLogo,
  FaqAccordion,
  FloatingWhatsAppButton,
  JokiAboutHeroScene,
  JokiCodeExplainScene,
  JokiJourneyScene,
  JokiWebScene,
  JokiWhyBudgetScene,
  JsonLdScript,
  MotionProvider,
  NumberedFeatureAccordion,
  PortfolioCardMedia,
  PortfolioDetailView,
  PricingSection,
  ProcessBentoGrid,
  ServicePageTemplate,
  ServicesExplorer,
  ShowcaseGrid,
  SiteFooter,
  SiteHeader,
  SplitHero,
  SquadArchScene,
  SquadBackScene,
  SquadFrontScene,
  SquadQaScene,
  TeamOrganizationGrid,
  TestimonialGrid,
  WhatsAppConsultationSplit,
  WhyChooseUsGrid,
  type FaqItem,
  type NumberedFeatureItem,
  type PricingPackage,
  type ServiceExplorerItem,
} from "../index";

afterEach(() => {
  cleanup();
});

describe("BrandLogo", () => {
  it("renders agency logo as JuruKode with zero joki occurrences anywhere in DOM", () => {
    const { container } = render(<BrandLogo variant="agency" />);
    expect(screen.getByRole("img", { name: "Logo JuruKode" })).toBeInTheDocument();
    expect(container.textContent).toContain("JuruKode");
    expect(container.innerHTML.toLowerCase()).not.toContain("joki");
  });

  it("renders joki logo with distinct aria-label and Joki badge", () => {
    const { container } = render(<BrandLogo variant="joki" />);
    expect(
      screen.getByRole("img", { name: "Logo JuruKode Joki" }),
    ).toBeInTheDocument();
    expect(container.textContent).toContain("JuruKode");
    expect(container.textContent).toContain("Joki");
  });
});

describe("SplitHero", () => {
  it("renders hero h1 and CTAs visible immediately at opacity 1 without hidden SSR state", () => {
    render(
      <SplitHero
        title="Bangun Sistem & Kembangkan Bisnis"
        subtitle="Solusi website, ERP, dan aplikasi mobile untuk UMKM dan korporasi."
        primaryCta={{
          label: "Konsultasi Gratis",
          href: "https://wa.me/6285100000000",
        }}
        secondaryCta={{
          label: "Lihat Paket Harga",
          href: "#harga",
        }}
        heroImage={{
          src: "/hero-preview.png",
          alt: "Preview sistem bisnis JuruKode",
        }}
      />,
    );

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Bangun Sistem & Kembangkan Bisnis");
    expect(heading).toBeVisible();
    expect(heading.style.opacity).not.toBe("0");
    expect(
      screen.getByRole("link", { name: "Konsultasi Gratis" }),
    ).toHaveAttribute("href", "https://wa.me/6285100000000");
  });

  it("renders looping client logo marquee with responsive left and right edge fades", () => {
    const { container } = render(
      <SplitHero
        title="Partner Digital Bisnis"
        subtitle="Solusi sistem informasi."
        primaryCta={{ label: "Konsultasi", href: "https://wa.me/6285100000000" }}
        partnerStrip={{
          title: "Dipercaya Instansi & Perusahaan",
          marquee: true,
          items: [
            {
              name: "Badan Gizi Nasional",
              image: { src: "/images/clients/bgn.png", alt: "Logo BGN" },
              showLabel: false,
            },
            {
              name: "Crave",
              subtitle: "Perusahaan Swasta",
              image: { src: "/images/clients/crave.png", alt: "Logo Crave" },
              showLabel: true,
            },
          ],
        }}
      />,
    );

    expect(
      container.querySelector('[data-ui="brands-marquee"]'),
    ).toBeInTheDocument();
    const fadeLeft = container.querySelector('[data-ui="marquee-fade-left"]');
    const fadeRight = container.querySelector('[data-ui="marquee-fade-right"]');
    expect(fadeLeft).toHaveClass("w-5", "sm:w-20");
    expect(fadeRight).toHaveClass("w-5", "sm:w-20");

    expect(screen.getAllByText("Crave")).toHaveLength(2);
    expect(screen.getAllByAltText("Logo BGN")).toHaveLength(2);
    expect(
      container.querySelector('.jk-marquee-track [aria-hidden="true"]'),
    ).toBeInTheDocument();
  });

  it("aligns bottom-mockup hero image flush to the bottom edge of the hero section", () => {
    const { container } = render(
      <SplitHero
        title="Bangun Sistem"
        subtitle="Solusi software house."
        primaryCta={{ label: "Konsultasi", href: "https://wa.me/6285100000000" }}
        heroImage={{
          src: "/images/hero-laptop-whatsapp.png",
          alt: "Konsultasi WhatsApp Desktop JuruKode",
          variant: "bottom-mockup",
        }}
      />,
    );

    expect(container.querySelector('[data-ui="hero-section"]')).toHaveClass(
      "border-b",
      "border-[#E5E7EB]",
    );
    expect(container.querySelector('[data-ui="hero-visual-slot"]')).toHaveClass(
      "flex",
      "items-end",
    );
    expect(
      screen.getByAltText("Konsultasi WhatsApp Desktop JuruKode"),
    ).toHaveClass("object-contain", "object-bottom", "align-bottom");
  });
});

describe("ServicesExplorer & NumberedFeatureAccordion", () => {
  const services: ServiceExplorerItem[] = [
    {
      id: "web",
      title: "Website & Web App",
      description: "Company profile dan portal web cepat dengan SEO optimal.",
      href: "/jasa-pembuatan-website",
      primaryVisual: { src: "/web-1.png", alt: "Web 1" },
      secondaryVisual: { src: "/web-2.png", alt: "Web 2" },
    },
    {
      id: "erp",
      title: "Sistem ERP & CRM",
      description: "Otomatisasi inventaris, invoice, dan laporan cabang real-time.",
      href: "/jasa-pembuatan-erp",
      primaryVisual: { src: "/erp-1.png", alt: "ERP 1" },
      secondaryVisual: { src: "/erp-2.png", alt: "ERP 2" },
    },
  ];

  it("switches active service description and CTA link when clicking another service", () => {
    render(
      <ServicesExplorer
        headingTop="Layanan"
        headingMuted="Rekayasa Digital"
        subtitle="Solusi teknologi terukur untuk pertumbuhan bisnis."
        services={services}
      />,
    );

    expect(
      screen.getByText("Company profile dan portal web cepat dengan SEO optimal."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LIHAT LAYANAN" })).toHaveAttribute(
      "href",
      "/jasa-pembuatan-website",
    );

    fireEvent.click(screen.getByRole("button", { name: /Sistem ERP & CRM/i }));

    expect(
      screen.getByText(
        "Otomatisasi inventaris, invoice, dan laporan cabang real-time.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LIHAT LAYANAN" })).toHaveAttribute(
      "href",
      "/jasa-pembuatan-erp",
    );
  });

  const features: NumberedFeatureItem[] = [
    {
      id: "f1",
      number: "01.",
      title: "Arsitektur Clean Code",
      description: "Kode modular TypeScript yang mudah dirawat dan diskalakan.",
      href: "/jasa-pembuatan-website",
      image: { src: "/f1.png", alt: "Clean Code" },
    },
    {
      id: "f2",
      number: "02.",
      title: "Optimasi SEO Teknis",
      description: "Struktur heading, JSON-LD, dan Core Web Vitals siap peringkat.",
      href: "/jasa-pembuatan-erp",
      image: { src: "/f2.png", alt: "SEO Teknis" },
    },
  ];

  it("expands item 01 by default and reveals row 02 details when clicked", () => {
    render(
      <NumberedFeatureAccordion
        headingTop="Standar"
        headingMuted="Kualitas Kode"
        subtitle="Setiap baris kode dibangun untuk ketahanan jangka panjang."
        items={features}
      />,
    );

    expect(
      screen.getByText("Kode modular TypeScript yang mudah dirawat dan diskalakan."),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(
        "Struktur heading, JSON-LD, dan Core Web Vitals siap peringkat.",
      ),
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /02\.\s*Optimasi SEO Teknis/i }),
    );

    expect(
      screen.getByText(
        "Struktur heading, JSON-LD, dan Core Web Vitals siap peringkat.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /LIHAT DETAIL/i })).toHaveAttribute(
      "href",
      "/jasa-pembuatan-erp",
    );
  });

  it("stays collapsed on hover and requires click to open before navigating on second click", () => {
    render(
      <NumberedFeatureAccordion
        headingTop="Kualitas"
        headingMuted="Standar"
        subtitle="Penjelasan standar layanan."
        items={features}
      />,
    );

    const row2Btn = screen.getByRole("button", {
      name: /02\.\s*Optimasi SEO Teknis/i,
    });

    // Hovering should NOT expand the row unexpectedly
    fireEvent.pointerEnter(row2Btn.parentElement as HTMLElement, {
      pointerType: "mouse",
    });
    expect(
      screen.queryByText(
        "Struktur heading, JSON-LD, dan Core Web Vitals siap peringkat.",
      ),
    ).not.toBeInTheDocument();

    // First click opens row 02; second click hits the rendered link to href
    fireEvent.click(row2Btn);
    expect(
      screen.getByText(
        "Struktur heading, JSON-LD, dan Core Web Vitals siap peringkat.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /LIHAT DETAIL/i })).toHaveAttribute(
      "href",
      "/jasa-pembuatan-erp",
    );
  });
});

describe("PricingSection", () => {
  const samplePackages: PricingPackage[] = Array.from({ length: 10 }, (_, i) => ({
    id: `pkg-${i + 1}`,
    name: `Paket Bisnis ${i + 1}`,
    category: i < 8 ? "Website & Company Profile" : "Aplikasi Mobile",
    price: 2000000 + i * 500000,
    description: `Deskripsi paket ke-${i + 1}`,
    features: [`Fitur A${i + 1}`, `Fitur B${i + 1}`],
    recommended: i === 1,
  }));

  it("paginates Semua Paket at pageSize 8, encodes WhatsApp CTA, and resets to page 1 on category change", () => {
    render(
      <PricingSection
        headingTop="Pilihan Paket"
        headingMuted="Transparan"
        subtitle="Semua harga mulai dari dan dapat disesuaikan dengan kebutuhan."
        categories={["Website & Company Profile", "Aplikasi Mobile"]}
        packages={samplePackages}
        whatsappPhone="0851-1122-3344"
        brandName="JuruKode"
      />,
    );

    // Page 1 shows 8 items + Direkomendasikan badge
    expect(screen.getByText("Paket Bisnis 1")).toBeInTheDocument();
    expect(screen.getByText("Paket Bisnis 8")).toBeInTheDocument();
    expect(screen.queryByText("Paket Bisnis 9")).not.toBeInTheDocument();
    expect(screen.getByText("Direkomendasikan")).toBeInTheDocument();

    // WhatsApp CTA encodes package name cleanly
    const card2 = screen.getByText("Paket Bisnis 2").closest("article");
    expect(card2).not.toBeNull();
    const ctaLink = within(card2 as HTMLElement).getByRole("link");
    expect(ctaLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/6285111223344?text="),
    );
    expect(decodeURIComponent(ctaLink.getAttribute("href") ?? "")).toContain(
      "Paket Bisnis 2",
    );

    // Tablist renders as single-row horizontal scroll (no flex-wrap stacking)
    const tablist = screen.getByRole("tablist", { name: "Filter kategori paket" });
    expect(tablist).toHaveClass("flex-nowrap", "overflow-x-auto");
    expect(
      screen.getByRole("tab", { name: "Website & Company Profile" }),
    ).toHaveClass("shrink-0", "whitespace-nowrap");

    // Switch to page 2
    fireEvent.click(screen.getByRole("button", { name: "Halaman 2" }));
    expect(screen.getByText("Paket Bisnis 9")).toBeInTheDocument();
    expect(screen.getByText("Paket Bisnis 10")).toBeInTheDocument();
    expect(screen.queryByText("Paket Bisnis 1")).not.toBeInTheDocument();

    // Switch to 2-item category -> MUST reset pagination back to page 1 and display both items
    fireEvent.click(screen.getByRole("tab", { name: "Aplikasi Mobile" }));
    expect(screen.getByText("Paket Bisnis 9")).toBeInTheDocument();
    expect(screen.getByText("Paket Bisnis 10")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Halaman 2" }),
    ).not.toBeInTheDocument();
  });

  it("updates active step detail when clicking stage tabs in ProcessBentoGrid interactiveStepper", () => {
    render(
      <ProcessBentoGrid
        headingTop="Alur Kerja"
        headingMuted="Dari Brief ke Live"
        subtitle="Lima tahapan transparan."
        interactiveStepper
        steps={[
          {
            stepLabel: "01 Konsultasi",
            title: "Diskusi Kebutuhan",
            description: "Bahas fitur lewat WhatsApp.",
          },
          {
            stepLabel: "02 Penawaran",
            title: "Scope & Estimasi",
            description: "Spesifikasi & jadwal milestone.",
          },
          {
            stepLabel: "03 Sprint",
            title: "Desain & Dev",
            description: "Build bertahap dengan staging.",
          },
        ]}
      />,
    );

    expect(screen.getByText("Tahap 3 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Konsultasi" }));
    expect(screen.getByText("Tahap 1 / 3")).toBeInTheDocument();
    expect(screen.getByText("1. Diskusi Kebutuhan")).toBeInTheDocument();
  });
});

describe("WhatsAppConsultationSplit", () => {
  it("builds a live WhatsApp deep link from name, service, and note without backend submission", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(
      <WhatsAppConsultationSplit
        heading="Konsultasi Gratis"
        subtitle="Diskusikan kebutuhan sistem bisnis Anda bersama tim kami."
        whatsappPhone="081234567890"
        brandName="JuruKode"
        contactItems={[
          { label: "WhatsApp", value: "+62 812-3456-7890" },
          { label: "Email", value: "halo@jurukode.id" },
          { label: "Jam Operasional", value: "Senin - Sabtu, 09.00 - 21.00 WIB" },
          { label: "Lokasi", value: "Jakarta & Remote Seluruh Indonesia" },
        ]}
        serviceOptions={["Pengembangan Website", "Sistem ERP & CRM"]}
      />,
    );

    fireEvent.change(screen.getByLabelText("Nama Lengkap"), {
      target: { value: "Budi Santoso" },
    });
    fireEvent.change(screen.getByLabelText("Layanan yang Dibutuhkan"), {
      target: { value: "Sistem ERP & CRM" },
    });
    fireEvent.change(screen.getByLabelText("Catatan Kebutuhan"), {
      target: { value: "Butuh modul stok untuk 3 gudang." },
    });

    const waButton = screen.getByRole("link", { name: /Kirim via WhatsApp/i });
    const href = waButton.getAttribute("href") ?? "";
    expect(href.startsWith("https://wa.me/6281234567890?text=")).toBe(true);
    const decoded = decodeURIComponent(href);
    expect(decoded).toContain("Budi Santoso");
    expect(decoded).toContain("Sistem ERP & CRM");
    expect(decoded).toContain("Butuh modul stok untuk 3 gudang.");
    expect(fetchSpy).not.toHaveBeenCalled();

    fetchSpy.mockRestore();
  });
});

describe("FaqAccordion", () => {
  const faqs: FaqItem[] = [
    {
      question: "Apakah ada biaya konsultasi awal?",
      answer: "Tidak ada biaya, konsultasi awal bersama tim kami 100% gratis.",
    },
    {
      question: "Berapa lama pengerjaan website company profile?",
      answer: "Rata-rata selesai dalam 7 hingga 14 hari kerja.",
    },
  ];

  it("toggles aria-expanded and reveals answer text", () => {
    render(
      <FaqAccordion
        headingTop="Pertanyaan"
        headingMuted="Umum"
        subtitle="Jawaban atas pertanyaan yang paling sering diajukan klien."
        items={faqs}
      />,
    );

    const firstBtn = screen.getByRole("button", {
      name: /Apakah ada biaya konsultasi awal/i,
    });
    const secondBtn = screen.getByRole("button", {
      name: /Berapa lama pengerjaan website company profile/i,
    });

    expect(firstBtn).toHaveAttribute("aria-expanded", "true");
    expect(secondBtn).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByText("Rata-rata selesai dalam 7 hingga 14 hari kerja."),
    ).not.toBeInTheDocument();

    fireEvent.click(secondBtn);
    expect(secondBtn).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Rata-rata selesai dalam 7 hingga 14 hari kerja."),
    ).toBeInTheDocument();
  });
});

describe("SiteFooter & SiteHeader", () => {
  it("renders giant footer wordmark and shows Indonesian confirmation on newsletter submit", () => {
    render(
      <SiteFooter
        brandPrimary="JuruKode"
        brandSecondary="Technology"
        description="Mitra rekayasa perangkat lunak untuk UMKM dan perusahaan Indonesia."
        columns={[
          {
            title: "LAYANAN",
            links: [
              { label: "Jasa Website", href: "/jasa-pembuatan-website" },
              { label: "Jasa ERP", href: "/jasa-pembuatan-erp" },
            ],
          },
        ]}
        contact={{
          email: "halo@jurukode.id",
          phone: "+62 812-3456-7890",
          address: "Jakarta, Indonesia",
        }}
        newsletter={{
          title: "Buletin Teknologi",
          placeholder: "Masukkan email bisnis Anda",
          submitLabel: "Langganan",
        }}
        copyrightText="© 2026 JuruKode. Hak cipta dilindungi."
      />,
    );

    expect(screen.getByText("JuruKode")).toBeInTheDocument();
    expect(screen.getByText("Technology")).toBeInTheDocument();

    const emailInput = screen.getByPlaceholderText("Masukkan email bisnis Anda");
    fireEvent.change(emailInput, { target: { value: "founder@umkm.id" } });
    fireEvent.submit(emailInput.closest("form") as HTMLFormElement);

    expect(
      screen.getByText(/terima kasih/i),
    ).toBeInTheDocument();
  });

  it("renders SiteHeader with service mega-menu and mobile drawer toggle", () => {
    render(
      <SiteHeader
        variant="agency"
        links={[
          { label: "Tentang", href: "/about" },
          { label: "Harga", href: "/harga" },
        ]}
        serviceMenu={{
          label: "Layanan",
          cards: [
            {
              title: "Pengembangan Website",
              description: "Company profile dan web app modern.",
              href: "/jasa-pembuatan-website",
            },
          ],
          footerLink: { label: "Lihat Semua Testimoni", href: "/testimonials" },
        }}
        cta={{ label: "Chat Sekarang", href: "https://wa.me/6285100000000" }}
      />,
    );

    const navTrigger = screen.getByRole("button", { name: /Layanan/i });
    expect(navTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(navTrigger);
    expect(navTrigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Pengembangan Website")).toBeInTheDocument();
  });

  it("renders numbered accordion dropdown rows inside the mobile drawer on click", () => {
    render(
      <SiteHeader
        variant="agency"
        links={[{ label: "Harga", href: "/harga" }]}
        serviceMenu={{
          label: "Layanan",
          cards: [
            {
              title: "Pengembangan Website",
              description: "Company profile dan web app modern.",
              href: "/jasa-pembuatan-website",
            },
          ],
          quickLinksTitle: "Layanan Spesialis",
          quickLinks: [
            { label: "ERP & Sistem Bisnis", href: "/jasa-pembuatan-erp" },
            {
              label: "API & Payment Gateway",
              href: "/jasa-integrasi-payment-gateway",
            },
          ],
          footerLink: { label: "Lihat Semua Testimoni", href: "/testimonials" },
        }}
        portfolioMenu={{
          label: "Portofolio",
          cards: [
            {
              title: "Portal ERP Korporasi",
              description: "Integrasi stok multi-gudang.",
              href: "/portfolio",
            },
          ],
          footerLink: { label: "Lihat Semua Portofolio", href: "/portfolio" },
        }}
        cta={{ label: "Chat Sekarang", href: "https://wa.me/6285100000000" }}
      />,
    );

    const mobileToggle = screen.getByRole("button", {
      name: "Buka menu navigasi",
    });
    expect(mobileToggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Layanan Spesialis")).not.toBeInTheDocument();

    fireEvent.click(mobileToggle);
    expect(mobileToggle).toHaveAttribute("aria-expanded", "true");

    expect(screen.getByText("01.")).toBeInTheDocument();
    expect(screen.getByText("02.")).toBeInTheDocument();
    expect(screen.getByText("03.")).toBeInTheDocument();
    expect(screen.queryByText("Layanan Spesialis")).not.toBeInTheDocument();

    const mobileServiceRow = screen
      .getAllByRole("button", { name: /Layanan/i })
      .find((btn) => btn.textContent?.includes("01."));
    expect(mobileServiceRow).toBeDefined();
    fireEvent.click(mobileServiceRow as HTMLButtonElement);

    expect(screen.getByText("Layanan Spesialis")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "ERP & Sistem Bisnis" }),
    ).toHaveAttribute("href", "/jasa-pembuatan-erp");
    expect(
      screen.getByRole("link", { name: "API & Payment Gateway" }),
    ).toHaveAttribute("href", "/jasa-integrasi-payment-gateway");
    expect(
      screen.getByRole("link", { name: "Lihat Semua Testimoni" }),
    ).toHaveAttribute("href", "/testimonials");

    const mobilePortfolioRow = screen
      .getAllByRole("button", { name: /Portofolio/i })
      .find((btn) => btn.textContent?.includes("02."));
    expect(mobilePortfolioRow).toBeDefined();
    fireEvent.click(mobilePortfolioRow as HTMLButtonElement);

    expect(
      screen.getByRole("link", { name: "Lihat Semua Portofolio" }),
    ).toHaveAttribute("href", "/portfolio");
  });
});

describe("Editorial sections, ServicePageTemplate, FloatingWhatsAppButton, and JsonLdScript", () => {
  it("renders editorial layout sections, floating WA CTA, ServicePageTemplate, and JSON-LD script", () => {
    const { container } = render(
      <MotionProvider>
        <AnnouncementBar
          items={[
            "Garansi Maintenance",
            "Konsultasi Gratis via WhatsApp",
            "Arsitektur SEO-First",
          ]}
        />
        <AboutBento
          headingTop="Tentang"
          headingMuted="JuruKode"
          description="Tim engineer berdedikasi untuk sistem digital bisnis Indonesia."
          image={{ src: "/about.png", alt: "Tim JuruKode" }}
          metrics={[
            {
              title: "Proyek Selesai",
              value: "120+",
              description: "Sistem web & aplikasi produksi",
            },
            {
              title: "Retensi Klien",
              value: "96%",
              description: "Klien puas & melanjutkan pengembangan",
            },
          ]}
        />
        <ProcessBentoGrid
          headingTop="Alur Kerja"
          headingMuted="Transparan"
          subtitle="Dari konsultasi awal hingga serah terima kode."
          visualImage={{ src: "/process.png", alt: "Proses kerja" }}
          steps={[
            {
              stepLabel: "Langkah 1",
              title: "Konsultasi Gratis",
              description: "Diskusi kebutuhan dan target bisnis.",
            },
          ]}
        />
        <WhyChooseUsGrid
          headingTop="Mengapa"
          headingMuted="Memilih Kami"
          subtitle="Standar kode rapi dan dukungan purna jual jelas."
          image={{ src: "/why.png", alt: "Keunggulan kami" }}
          items={[
            {
              title: "Arsitektur Rapi",
              description: "Mudah dikembangkan ulang di masa depan.",
            },
          ]}
        />
        <ShowcaseGrid
          headingTop="Studi Kasus"
          headingMuted="Pilihan"
          subtitle="Proyek nyata yang kami bangun untuk berbagai industri."
          items={[
            {
              id: "sc-1",
              category: "KORPORASI",
              title: "Portal ERP Multi-Cabang",
              description: "Sinkronisasi stok gudang real-time.",
              href: "/portfolio",
              image: { src: "/sc1.png", alt: "Studi kasus 1" },
            },
          ]}
        />
        <ServicePageTemplate
          hero={{
            title: "Jasa Pembuatan Website Bisnis",
            subtitle: "Website cepat, SEO-ready, dan konversi tinggi.",
            primaryCta: {
              label: "Konsultasi Gratis",
              href: "https://wa.me/6281234567890",
            },
          }}
          metrics={[
            { label: "Skor Lighthouse", value: "95+" },
            { label: "Estimasi Rilis", value: "7-14 Hari" },
            { label: "Garansi Bug", value: "30 Hari" },
          ]}
          demoSlot={<div>Interactive Demo Slot</div>}
          deliverables={["Source code penuh", "Setup SEO & JSON-LD"]}
          problemSolutions={[
            {
              problem: "Website lambat & sulit masuk halaman 1 Google.",
              solution: "Static rendering Next.js + schema terstruktur.",
            },
          ]}
          pricing={{
            headingTop: "Paket",
            headingMuted: "Website",
            subtitle: "Pilih paket sesuai tahap bisnis Anda.",
            packages: [
              {
                id: "starter",
                name: "Paket Starter Website",
                category: "Website",
                price: 2000000,
                description: "Company profile cepat & responsif.",
                features: ["5 Halaman Utama", "Optimasi Mobile"],
                recommended: true,
              },
            ],
            brandName: "JuruKode",
            whatsappPhone: "081234567890",
            previewCount: 1,
            showAllLink: { label: "Lihat Semua Paket", href: "/harga" },
          }}
          testimonials={{
            headingTop: "Kata",
            headingMuted: "Klien",
            subtitle: "Ulasan asli dari klien kami.",
            summary: {
              label: "Ulasan Klien (120+)",
              score: "4.9",
              description: "Rating kepuasan rata-rata.",
            },
            items: [
              {
                id: "t1",
                quote: "Proses cepat dan hasilnya sangat rapi.",
                author: "Andi Wijaya",
                rating: 5,
                chatProofLabel: "Bukti Chat",
              },
            ],
          }}
          faqs={{
            headingTop: "FAQ",
            headingMuted: "Layanan",
            subtitle: "Pertanyaan seputar pembuatan website.",
            items: [
              {
                question: "Apakah termasuk domain & hosting?",
                answer: "Tersedia opsi bantuan setup domain dan cloud hosting.",
              },
            ],
          }}
          consultation={{
            heading: "Mulai Konsultasi",
            subtitle: "Terhubung langsung dengan tim engineer kami.",
            brandName: "JuruKode",
            whatsappPhone: "081234567890",
            contactItems: [{ label: "Email", value: "halo@jurukode.id" }],
            serviceOptions: ["Pengembangan Website"],
          }}
        />
        <FloatingWhatsAppButton
          brandName="JuruKode"
          whatsappPhone="081234567890"
          label="Chat Admin WA"
        />
        <JsonLdScript
          data={{
            "@type": "Organization",
            name: "JuruKode </script><script>alert(1)</script>",
          }}
        />
      </MotionProvider>,
    );

    expect(screen.getByText("Garansi Maintenance")).toBeInTheDocument();
    expect(screen.getByText("120+")).toBeInTheDocument();
    expect(screen.getByText("Langkah 1")).toBeInTheDocument();
    expect(screen.getByText("Arsitektur Rapi")).toBeInTheDocument();
    expect(screen.getByText("Portal ERP Multi-Cabang")).toBeInTheDocument();
    expect(screen.getByText("Interactive Demo Slot")).toBeInTheDocument();
    expect(screen.getByText("Bukti Chat")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Lihat Semua Paket" }),
    ).toHaveAttribute("href", "/harga");
    const waButton = screen.getByRole("link", {
      name: "Chat Admin WA via WhatsApp",
    });
    expect(waButton).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/6281234567890"),
    );
    expect(waButton.querySelector('svg[data-icon="whatsapp"]')).toBeInTheDocument();
    expect(
      container.querySelectorAll('svg[data-icon="whatsapp"]').length,
    ).toBeGreaterThanOrEqual(2);
    expect(
      container.querySelector('[data-ui="announcement-bar"] path[d*="7.3 4.7"]'),
    ).toBeNull();

    const ldScript = container.querySelector(
      'script[type="application/ld+json"]',
    );
    expect(ldScript?.innerHTML).toContain('"Organization"');
    expect(ldScript?.innerHTML).toContain("\\u003c/script>");
    expect(ldScript?.innerHTML).not.toContain("</script>");
  });
});

describe("PortfolioDetailView", () => {
  it("renders sticky metadata table, tags, gallery figures, and WhatsApp consultation CTA", () => {
    render(
      <MotionProvider>
        <PortfolioDetailView
          brandName="JuruKode"
          whatsappPhone="081234567890"
          detail={{
            slug: "erp-distribusi",
            title: "Sistem ERP Multi-Cabang",
            category: "KORPORASI • ERP & DISTRIBUSI",
            description: "Platform manajemen gudang regional terpadu.",
            metadata: [
              { label: "Klien", value: "PT Nusantara Logistik Niaga" },
              { label: "Kategori", value: "ERP & Distribusi" },
              { label: "Peluncuran", value: "Februari 2026" },
              {
                label: "Tautan Proyek",
                value: "portal.contoh.id",
                href: "https://portal.contoh.id",
                external: true,
              },
            ],
            tags: ["NEXT.JS", "POSTGRESQL", "DOCKER"],
            gallery: [
              { src: "/images/showcase-1.svg", alt: "Mockup utama ERP" },
              { src: "/images/service-erp-1.svg", alt: "Detail laporan gudang" },
            ],
            relatedServiceHref: "/jasa-pembuatan-erp",
            relatedServiceLabel: "Pelajari Solusi ERP",
          }}
        />
      </MotionProvider>,
    );

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Sistem ERP Multi-Cabang");
    expect(screen.getByText("PT Nusantara Logistik Niaga")).toBeInTheDocument();
    expect(screen.getByText("Februari 2026")).toBeInTheDocument();
    expect(screen.getByText("POSTGRESQL")).toBeInTheDocument();

    const externalLink = screen.getByRole("link", { name: "portal.contoh.id" });
    expect(externalLink).toHaveAttribute("href", "https://portal.contoh.id");
    expect(externalLink).toHaveAttribute("target", "_blank");

    const waLink = screen.getByRole("link", { name: /Konsultasi Proyek Serupa/i });
    expect(waLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/6281234567890"),
    );

    expect(
      screen.getByRole("link", { name: /Pelajari Solusi ERP/i }),
    ).toHaveAttribute("href", "/jasa-pembuatan-erp");

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute("loading", "eager");
    expect(images[1]).toHaveAttribute("loading", "lazy");
  });

  it("renders uncropped 16:10 thumbnail and auto-scaled live iframe preview when previewUrl is valid", () => {
    const { rerender, container } = render(
      <PortfolioCardMedia
        image={{ src: "/erp-thumb.png", alt: "ERP Landing Thumbnail" }}
      />,
    );

    const img = screen.getByRole("img", { name: "ERP Landing Thumbnail" });
    expect(img.className).toContain("object-contain");
    expect(container.querySelector("iframe")).toBeNull();

    rerender(
      <PortfolioCardMedia
        image={{ src: "/erp-thumb.png", alt: "ERP Live Preview" }}
        previewUrl="https://crave-hrm.vercel.app"
      />,
    );

    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe).toHaveAttribute("src", "https://crave-hrm.vercel.app/");
    expect(screen.getByText("crave-hrm.vercel.app")).toBeInTheDocument();

    rerender(
      <PortfolioCardMedia
        image={{ src: "/erp-thumb.png", alt: "Unsafe URL Rejected" }}
        previewUrl="javascript:alert(1)"
      />,
    );
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("renders isometric Partner Engineering visuals inside AboutBento without raster images", () => {
    const { container } = render(
      <AboutBento
        headingTop="Partner Engineering"
        headingMuted="Untuk Pertumbuhan Nyata"
        description="Arsitektur modern untuk pertumbuhan bisnis."
        visualSlot={<AboutHeroScene className="aspect-[560/300] w-full" />}
        metrics={[
          {
            title: "Proyek Bisnis Terselesaikan",
            value: "40+",
            description: "Website, ERP, mobile, dan API.",
            visual: <AboutTilesScene className="aspect-[300/130] w-full" />,
          },
          {
            title: "Tingkat Kepuasan Klien",
            value: "98%",
            description: "Komunikasi transparan dan garansi.",
            visual: <AboutRingScene className="aspect-[300/130] w-full" />,
          },
        ]}
      />,
    );

    expect(screen.getByText("40+")).toBeInTheDocument();
    expect(screen.getByText("98%")).toBeInTheDocument();
    expect(container.querySelectorAll("svg.iso-scene")).toHaveLength(3);
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });

  it("renders isometric Disiplin Teknis source handover and Squad engineering scenes", () => {
    const { container } = render(
      <div>
        <AboutSrcScene className="aspect-[300/130] w-full" />
        <SquadArchScene className="aspect-[420/260] w-full" />
        <SquadFrontScene className="aspect-[420/260] w-full" />
        <SquadBackScene className="aspect-[420/260] w-full" />
        <SquadQaScene className="aspect-[420/260] w-full" />
      </div>,
    );

    expect(container.querySelectorAll("svg.iso-scene")).toHaveLength(5);
    expect(screen.getByText("Database")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("REST API")).toBeInTheDocument();
    expect(screen.getByText("LLM RAG")).toBeInTheDocument();
  });

  it("renders TeamOrganizationGrid as auto-slide marquee with edge fades, solid division badges, photos, safe profile links, and initial fallback", () => {
    const { container } = render(
      <TeamOrganizationGrid
        headingTop="Struktur Organisasi"
        headingMuted="Tim Inti JuruKode"
        subtitle="Susunan tim lintas disiplin."
        members={[
          {
            id: "lead-1",
            name: "Reza Pratama",
            role: "Principal Solution Architect",
            division: "Architecture",
            bio: "Merancang arsitektur sistem B2B.",
            photoSrc: "/images/team-reza.jpg",
            linkedinUrl: "https://linkedin.com/in/reza-pratama",
            isLead: true,
          },
          {
            id: "eng-1",
            name: "Dina Lestari",
            role: "Lead Product Designer",
            division: "UI/UX Design",
            bio: "Mengawal pengalaman pengguna dan design system.",
            linkedinUrl: JSON.stringify([
              "https://instagram.com/dinalestari",
              "https://github.com/dinalestari",
              "javascript:alert(1)",
            ]),
            isLead: false,
          },
        ]}
      />,
    );

    expect(container.querySelector('[data-ui="team-marquee"]')).toBeInTheDocument();
    expect(container.querySelector('[data-ui="marquee-fade-left"]')).toBeInTheDocument();
    expect(container.querySelector('[data-ui="marquee-fade-right"]')).toBeInTheDocument();

    const leadDivision = screen.getAllByText("Architecture")[0];
    expect(leadDivision).toHaveClass("text-[#6B7280]");
    expect(leadDivision).not.toHaveClass("rounded-full");

    const leadName = screen.getAllByText("Reza Pratama")[0];
    expect(leadName).toHaveClass("text-[#111827]");

    const leadRole = screen.getAllByText("Principal Solution Architect")[0];
    expect(leadRole).toHaveClass("text-[#6B7280]");

    const memberDivision = screen.getAllByText("UI/UX Design")[0];
    expect(memberDivision).toHaveClass("text-[#6B7280]");
    expect(memberDivision).not.toHaveClass("rounded-full");

    expect(screen.queryByText("Inti")).not.toBeInTheDocument();

    expect(
      screen.getAllByAltText("Foto Reza Pratama — Principal Solution Architect")[0],
    ).toHaveAttribute("src", "/images/team-reza.jpg");
    expect(screen.getAllByText("DL").length).toBeGreaterThanOrEqual(1);

    const singleProfileLink = screen.getByRole("link", { name: "LinkedIn" });
    expect(singleProfileLink).toHaveAttribute(
      "href",
      "https://linkedin.com/in/reza-pratama",
    );
    expect(singleProfileLink).toHaveClass("text-[#6B7280]");

    const instagramLink = screen.getByRole("link", { name: "Instagram" });
    expect(instagramLink).toHaveAttribute("href", "https://instagram.com/dinalestari");
    expect(instagramLink).toHaveClass("text-[#6B7280]");

    const githubLink = screen.getByRole("link", { name: "GitHub" });
    expect(githubLink).toHaveAttribute("href", "https://github.com/dinalestari");

    expect(screen.queryAllByRole("link")).toHaveLength(3);
  });

  it("renders Joki isometric scenes with blueprint SVGs and brand tones", () => {
    const { container } = render(
      <div>
        <JokiWebScene />
        <JokiAboutHeroScene />
        <JokiCodeExplainScene />
        <JokiJourneyScene />
        <JokiWhyBudgetScene />
      </div>,
    );

    const scenes = container.querySelectorAll("svg.iso-scene");
    expect(scenes).toHaveLength(5);

    const brandScenes = container.querySelectorAll('svg.iso-scene[data-tone="brand"]');
    expect(brandScenes).toHaveLength(2);
  });
});
