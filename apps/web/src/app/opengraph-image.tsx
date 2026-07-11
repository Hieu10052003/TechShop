import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #E11B22 0%, #FF6B6B 50%, #F59E0B 100%)",
          color: "white",
          fontFamily: "system-ui",
          position: "relative",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 9999,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -150,
            left: -100,
            width: 500,
            height: 500,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 9999,
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              background: "white",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#E11B22",
              fontSize: 48,
              fontWeight: 900,
            }}
          >
            T
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: -1,
            }}
          >
            {siteConfig.name}
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            opacity: 0.95,
            marginBottom: 12,
          }}
        >
          Cửa hàng công nghệ #1 Việt Nam
        </div>
        <div
          style={{
            fontSize: 24,
            opacity: 0.85,
            maxWidth: 800,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          Hàng chính hãng · Giá tốt nhất · Giao hàng 2h · Trả góp 0%
        </div>

        {/* Badges */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 40,
          }}
        >
          {["🚚 Giao 2h", "💳 Trả góp 0%", "↩️ Đổi 30 ngày", "✓ Chính hãng"].map(
            (b) => (
              <div
                key={b}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  padding: "12px 24px",
                  borderRadius: 9999,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {b}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}