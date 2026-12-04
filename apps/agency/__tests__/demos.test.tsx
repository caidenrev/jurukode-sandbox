// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CleanCodeComparisonToggle,
  ServiceInteractiveDemos,
} from "../components/ServiceInteractiveDemos";
import { ServiceShowcaseVisuals } from "../components/ServiceShowcaseVisuals";

afterEach(() => {
  cleanup();
});

describe("CleanCodeComparisonToggle", () => {
  it("toggles between Sesudah and Sebelum states cleanly", () => {
    render(<CleanCodeComparisonToggle />);

    const sebelumBtn = screen.getByRole("button", { name: "Sebelum" });
    const sesudahBtn = screen.getByRole("button", { name: "Sesudah" });

    expect(sesudahBtn).toHaveAttribute("aria-pressed", "true");
    expect(sebelumBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("services/order.service.ts")).toBeInTheDocument();
    expect(
      screen.getByText("Keunggulan Clean Code JuruKode"),
    ).toBeInTheDocument();

    fireEvent.click(sebelumBtn);

    expect(sebelumBtn).toHaveAttribute("aria-pressed", "true");
    expect(sesudahBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("legacy-order-handler.js")).toBeInTheDocument();
    expect(screen.getByText("Risiko Kode Konvensional")).toBeInTheDocument();

    fireEvent.click(sesudahBtn);

    expect(sesudahBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("services/order.service.ts")).toBeInTheDocument();
  });

  it("runs interactive code quality checks to Lulus state", () => {
    vi.useFakeTimers();
    try {
      render(<CleanCodeComparisonToggle />);

      expect(screen.getAllByText("Menunggu")).toHaveLength(4);

      fireEvent.click(
        screen.getByRole("button", { name: "Jalankan pemeriksaan" }),
      );

      act(() => {
        vi.advanceTimersByTime(2200);
      });

      expect(screen.getAllByText("Lulus")).toHaveLength(4);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("ServiceInteractiveDemos", () => {
  it("switches website variant tabs between Landing Page, Dashboard, and Sistem Info", () => {
    render(<ServiceInteractiveDemos variant="website" />);

    const landingTab = screen.getByRole("tab", { name: "Landing Page" });
    const dashboardTab = screen.getByRole("tab", { name: "Dashboard" });
    const sistemInfoTab = screen.getByRole("tab", { name: "Sistem Info" });

    expect(landingTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText("Company Profile & Konversi WhatsApp"),
    ).toBeInTheDocument();
    expect(screen.getByText("98 / 100")).toBeInTheDocument();

    fireEvent.click(dashboardTab);
    expect(dashboardTab).toHaveAttribute("aria-selected", "true");
    expect(landingTab).toHaveAttribute("aria-selected", "false");
    expect(
      screen.getByText("Dashboard KPI & Penjualan Harian"),
    ).toBeInTheDocument();
    expect(screen.getByText("< 45 ms")).toBeInTheDocument();

    fireEvent.click(sistemInfoTab);
    expect(sistemInfoTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText("Portal Layanan & Alur Persetujuan"),
    ).toBeInTheDocument();
    expect(screen.getByText("Real-Time")).toBeInTheDocument();
  });

  it("steps through all 6 ERP modules on erp variant", () => {
    render(<ServiceInteractiveDemos variant="erp" />);

    expect(screen.getByText("Modul 1 dari 6")).toBeInTheDocument();
    expect(screen.getByText("Aktif • 24 Prospek")).toBeInTheDocument();

    const expectedModules = [
      { step: 1, name: "CRM & Pipeline Penawaran", status: "Aktif • 24 Prospek" },
      { step: 2, name: "Pengadaan & Supplier", status: "Aktif • 12 PO Berjalan" },
      { step: 3, name: "Gudang Multi-Cabang", status: "Aktif • 8 Gudang Tersinkron" },
      { step: 4, name: "Penagihan & Invoice", status: "Aktif • 98% Tertagih" },
      { step: 5, name: "HR & Operasional Staf", status: "Aktif • 64 Karyawan" },
      { step: 6, name: "Laporan Eksekutif", status: "Aktif • Real-Time" },
    ];

    for (const mod of expectedModules) {
      const btn = screen.getByRole("button", {
        name: new RegExp(`Modul 0${mod.step}`),
      });
      fireEvent.click(btn);
      expect(btn).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText(`Modul ${mod.step} dari 6`)).toBeInTheDocument();
      expect(screen.getByText(mod.status)).toBeInTheDocument();
    }
  });

  it("updates vector index status and version on ai Latih ulang click", () => {
    render(<ServiceInteractiveDemos variant="ai" />);

    expect(
      screen.getByText(
        "142 dokumen SOP & katalog terindeks siap menjawab pertanyaan.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Versi Indeks Aktif: v1\.1/),
    ).toBeInTheDocument();

    const retrainBtn = screen.getByRole("button", { name: /Latih ulang/i });
    fireEvent.click(retrainBtn);

    expect(
      screen.getByText(
        "Pembaruan indeks #2 selesai: 158 dokumen SOP & katalog terbaru aktif digunakan.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Versi Indeks Aktif: v1\.2/),
    ).toBeInTheDocument();
  });

  it("switches payment channels on payment variant", () => {
    render(<ServiceInteractiveDemos variant="payment" />);

    const qrisBtn = screen.getByRole("button", { name: "QRIS Dinamis" });
    const vaBtn = screen.getByRole("button", { name: "Virtual Account BCA" });
    const ewalletBtn = screen.getByRole("button", { name: "E-Wallet Bisnis" });

    expect(qrisBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/payment\.settled/)).toBeInTheDocument();

    fireEvent.click(vaBtn);
    expect(vaBtn).toHaveAttribute("aria-pressed", "true");
    expect(qrisBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(/va\.paid/)).toBeInTheDocument();
    expect(screen.getByText(/Rp 10\.000\.000/)).toBeInTheDocument();

    fireEvent.click(ewalletBtn);
    expect(ewalletBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/ewallet\.captured/)).toBeInTheDocument();
    expect(screen.getByText(/Rp 2\.500\.000/)).toBeInTheDocument();
  });

  it("simulates idempotent webhook delivery and ignores duplicate invoice events", () => {
    vi.useFakeTimers();
    try {
      render(<ServiceInteractiveDemos variant="payment" />);

      fireEvent.click(
        screen.getByRole("button", { name: "Virtual Account BCA" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Kirim webhook" }));

      expect(
        screen.getByText(/Virtual Account BCA lunas INV-1042 Rp 10\.000\.000/),
      ).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(900);
      });

      expect(
        screen.getByText(/Webhook ganda INV-1042 diabaikan/),
      ).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("ServiceShowcaseVisuals", () => {
  it("renders framed browser/phone UI previews and box-free n8n workflow for AI", () => {
    const { rerender, container } = render(
      <ServiceShowcaseVisuals variant="website" />,
    );
    expect(screen.getAllByText("UPFLUENCE").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("WE GROW CREATORS,").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("START GROWING").length).toBeGreaterThanOrEqual(4);
    expect(container.querySelector(".mbp-mockup-wrapper")).toBeInTheDocument();
    expect(container.querySelector("iphone-16-max")).toBeInTheDocument();

    rerender(<ServiceShowcaseVisuals variant="erp" />);
    expect(container.querySelector(".mbp-mockup-wrapper")).toBeInTheDocument();
    expect(screen.getAllByText("Next-Gen ERP System").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("₹1,20,90,920").length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector("pixel-9-pro")).toBeInTheDocument();

    rerender(<ServiceShowcaseVisuals variant="mobile" size="hero" />);
    expect(screen.getByText("1250 kcal")).toBeInTheDocument();
    expect(screen.getByText(/Decoded By AI/)).toBeInTheDocument();
    expect(container.querySelector("iphone-16-max")).toBeInTheDocument();
    expect(container.querySelector("pixel-9-pro")).toBeInTheDocument();

    rerender(<ServiceShowcaseVisuals variant="ai" />);
    const workflow = container.querySelector('[data-ui="ai-n8n-workflow"]');
    expect(workflow).toBeInTheDocument();
    expect(screen.getByText("Knowledge Router")).toBeInTheDocument();
    expect(screen.getByText("WhatsApp Webhook")).toBeInTheDocument();
    expect(container.querySelectorAll(".jk-workflow-line").length).toBeGreaterThanOrEqual(4);

    rerender(<ServiceShowcaseVisuals variant="api" />);
    expect(container.querySelector(".mbp-mockup-wrapper")).toBeInTheDocument();
    expect(screen.getAllByText("Cognify").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("Project Management Overview").length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector("iphone-16-max")).toBeInTheDocument();

    rerender(<ServiceShowcaseVisuals variant="uiux" />);
    expect(container.querySelector(".mbp-mockup-wrapper")).toBeInTheDocument();
    expect(
      screen.getByText("Design System • Figma Tokens"),
    ).toBeInTheDocument();
  });
});
