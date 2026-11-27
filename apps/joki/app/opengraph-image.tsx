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
              backgroundColor: "#4F46E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            JK
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700 }}>
            JuruKode Joki
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "52px",
              lineHeight: 1.12,
              fontWeight: 700,
              maxWidth: "960px",
            }}
          >
            Joki IT, Skripsi, Web, Mobile, IoT &amp; Machine Learning
          </div>
          <div style={{ fontSize: "24px", color: "#9CA3AF" }}>
            joki.jurukode.id • Mulai Rp 10.000 • Konsultasi Gratis via WhatsApp
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
