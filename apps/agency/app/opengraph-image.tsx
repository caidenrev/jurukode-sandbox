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
          backgroundColor: "#F8FAFC",
          backgroundImage:
            "linear-gradient(135deg, #FFFFFF 0%, #F3F6FF 58%, #E6EEFF 100%)",
          color: "#111827",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Accent Bar */}
        <div
          style={{
            width: "100%",
            height: "8px",
            backgroundColor: "#145CF2",
            display: "flex",
          }}
        />

        {/* Main Split Layout */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "48px 56px",
            gap: "44px",
          }}
        >
          {/* Left Content Column */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            {/* Brand Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "10px",
                  backgroundColor: "#145CF2",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  fontWeight: 700,
                }}
              >
                JK
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ fontSize: "24px", fontWeight: 700, color: "#111827" }}>
                  JuruKode Technology
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#145CF2" }}>
                  SOFTWARE HOUSE B2B INDONESIA
                </div>
              </div>
            </div>

            {/* Hero Headline & Subtitle */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  fontSize: "46px",
                  lineHeight: 1.12,
                  fontWeight: 700,
                  color: "#111827",
                  letterSpacing: "-0.02em",
                }}
              >
                Bangun Sistem, Website, ERP &amp; AI untuk Bisnis Anda
              </div>
              <div
                style={{
                  fontSize: "20px",
                  lineHeight: 1.45,
                  color: "#4B5563",
                }}
              >
                Solusi digital custom untuk UMKM hingga korporasi dengan arsitektur
                modern dan full source code ownership.
              </div>
            </div>

            {/* Service Pills */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {["Website & Web App", "ERP / CRM", "Mobile App", "AI & Integrasi"].map(
                (label) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: "#FFFFFF",
                      border: "1.5px solid #D6E2FF",
                      borderRadius: "999px",
                      padding: "8px 16px",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#145CF2",
                    }}
                  >
                    {label}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Right Architectural Highlight Card */}
          <div
            style={{
              width: "350px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: "#0F172A",
              borderRadius: "20px",
              padding: "28px",
              color: "#FFFFFF",
              boxShadow: "0 20px 40px rgba(15, 23, 42, 0.16)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                borderRadius: "999px",
                padding: "8px 14px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#E2E8F0",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  backgroundColor: "#22C55E",
                  display: "flex",
                }}
              />
              Konsultasi Arsitektur Gratis
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                  paddingBottom: "14px",
                }}
              >
                <div style={{ fontSize: "26px", fontWeight: 700, color: "#FFFFFF" }}>
                  99,9% SLA
                </div>
                <div style={{ fontSize: "14px", color: "#94A3B8" }}>
                  Monitoring &amp; Maintenance 24/7
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                  paddingBottom: "14px",
                }}
              >
                <div style={{ fontSize: "26px", fontWeight: 700, color: "#FFFFFF" }}>
                  100% Ownership
                </div>
                <div style={{ fontSize: "14px", color: "#94A3B8" }}>
                  Full Source Code &amp; Dokumentasi
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ fontSize: "26px", fontWeight: 700, color: "#FFFFFF" }}>
                  QRIS &amp; API Ready
                </div>
                <div style={{ fontSize: "14px", color: "#94A3B8" }}>
                  Midtrans • Xendit • WhatsApp Bot
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#145CF2",
                borderRadius: "10px",
                padding: "14px 18px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              Konsultasi via WhatsApp
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
