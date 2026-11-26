import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0B0E",
          color: "#FFFFFF",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              backgroundColor: "#145CF2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            JK
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700 }}>
            JuruKode Technology
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "54px",
              lineHeight: 1.12,
              fontWeight: 700,
              maxWidth: "960px",
            }}
          >
            Bangun Sistem, Website, ERP &amp; AI untuk Bisnis Anda
          </div>
          <div style={{ fontSize: "24px", color: "#9CA3AF" }}>
            jurukode.id • Konsultasi Arsitektur Gratis via WhatsApp
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
