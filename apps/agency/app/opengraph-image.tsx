import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

async function loadHeroPortraitDataUri(): Promise<string | null> {
  try {
    const filePath = join(
      process.cwd(),
      "public",
      "images",
      "hero-client-happy.png",
    );
    const buffer = await readFile(filePath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const heroPortrait = await loadHeroPortraitDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#F3F4F6",
          color: "#111827",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top White Navbar Strip */}
        <div
          style={{
            width: "100%",
            height: "72px",
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #ECEEF2",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <svg
              width="36"
              height="36"
              viewBox="0 0 256 256"
            >
              <g transform="translate(-14.98 -13.86) scale(1.117)">
                <path
                  fill="#111827"
                  d="M 78 32 H 118 V 172 A 50 50 0 0 1 18 172 V 152 H 58 V 172 A 10 10 0 0 0 78 172 V 32 Z"
                />
                <path
                  fill="#145CF2"
                  d="M 142 128 L 196 34 H 238 L 184 128 L 238 222 H 196 L 142 128 Z"
                />
              </g>
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "22px",
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ fontWeight: 700, color: "#111827" }}>Juru</span>
              <span style={{ fontWeight: 500, color: "#145CF2" }}>Kode</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#145CF2",
              color: "#FFFFFF",
              borderRadius: "8px",
              padding: "10px 18px",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            CHAT SEKARANG
          </div>
        </div>

        {/* Hero Split Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingLeft: "56px",
            paddingRight: "28px",
            position: "relative",
          }}
        >
          {/* Left Copy Column */}
          <div
            style={{
              width: "560px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "52px",
                lineHeight: 1.08,
                fontWeight: 600,
                letterSpacing: "-0.03em",
              }}
            >
              <span style={{ color: "#111827" }}>Bangun Sistem &amp;</span>
              <span style={{ color: "#145CF2" }}>Kembangkan Bisnis</span>
            </div>

            <div
              style={{
                fontSize: "18px",
                lineHeight: 1.5,
                color: "#6B7280",
                maxWidth: "510px",
              }}
            >
              Partner software house B2B terpercaya untuk UMKM hingga korporasi di
              Indonesia. Website berkinerja tinggi, ERP custom, aplikasi mobile, dan
              automasi AI.
            </div>

            {/* Dual CTA Buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "4px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#145CF2",
                  color: "#FFFFFF",
                  borderRadius: "8px",
                  padding: "13px 20px",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              >
                KONSULTASI GRATIS VIA WA
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#FFFFFF",
                  color: "#111827",
                  border: "1.5px solid #D1D5DB",
                  borderRadius: "8px",
                  padding: "13px 20px",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              >
                LIHAT PAKET HARGA
              </div>
            </div>

            {/* Trust Avatars & Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "6px" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {[
                  { label: "HW", bg: "#145CF2" },
                  { label: "RK", bg: "#111827" },
                  { label: "DP", bg: "#2563EB" },
                ].map((av, idx) => (
                  <div
                    key={av.label}
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "999px",
                      backgroundColor: av.bg,
                      color: "#FFFFFF",
                      border: "2px solid #FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: 700,
                      marginLeft: idx === 0 ? "0px" : "-8px",
                    }}
                  >
                    {av.label}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <svg
                      key={idx}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="#111827"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <div style={{ fontSize: "13px", color: "#6B7280" }}>
                  4.9 / 5 dari 40+ proyek bisnis, agensi, dan korporasi
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Trio Portrait */}
          <div
            style={{
              width: "560px",
              height: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              overflow: "hidden",
            }}
          >
            {heroPortrait && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={heroPortrait}
                alt="Tim dan klien JuruKode Technology"
                style={{
                  width: "560px",
                  height: "540px",
                  objectFit: "contain",
                  objectPosition: "bottom right",
                }}
              />
            )}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
