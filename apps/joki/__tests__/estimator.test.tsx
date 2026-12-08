import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { JokiEstimatorSection } from "../components/JokiEstimatorSection";

afterEach(() => {
  cleanup();
});

describe("JokiEstimatorSection", () => {
  it("renders default web estimate and updates live price + WhatsApp brief when task, urgency, and add-ons change", () => {
    const { container } = render(
      <JokiEstimatorSection
        whatsappPhone="6281234567890"
        brandName="JuruKode Joki"
      />,
    );

    expect(
      container.querySelector('[data-ui="joki-estimator"]'),
    ).toBeInTheDocument();

    const priceRange = container.querySelector(
      '[data-ui="estimator-price-range"]',
    );
    expect(priceRange?.textContent).toContain("300.000");
    expect(priceRange?.textContent).toContain("800.000");

    const waLink = screen.getByRole("link", {
      name: /Kirim Estimasi ke WhatsApp/i,
    });
    expect(waLink.getAttribute("href")).toContain("https://wa.me/6281234567890");
    expect(waLink.getAttribute("href")).toContain(
      encodeURIComponent("Website & Web CRUD"),
    );

    // Switch to Skripsi (500k - 3.6m), Ekspres 1.35x -> 675k - 4.86m, + Deploy (+75k) -> 750k - 4.935m
    fireEvent.click(
      screen.getByRole("button", { name: /Skripsi & TA IT/i }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Ekspres/i }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Setup Domain \/ Hosting \/ Deploy/i }),
    );

    expect(priceRange?.textContent).toContain("750.000");
    expect(priceRange?.textContent).toContain("4.935.000");
    expect(screen.getByText(/Estimasi ≤ 24 jam/i)).toBeInTheDocument();

    const updatedHref = waLink.getAttribute("href") ?? "";
    expect(updatedHref).toContain(
      encodeURIComponent("Skripsi & TA IT (BAB 1–5)"),
    );
    expect(updatedHref).toContain(encodeURIComponent("Ekspres (< 24 jam)"));
    expect(updatedHref).toContain(
      encodeURIComponent("Setup Domain / Hosting / Deploy"),
    );
  });
});
