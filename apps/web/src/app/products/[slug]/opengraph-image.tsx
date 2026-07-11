import { ImageResponse } from "next/og";
import { MOCK_PRODUCTS } from "@/data/products";
import { siteConfig } from "@/config/site";

export const alt = "TechShop - Cửa hàng công nghệ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: { slug: string };
}) {
  const product = MOCK_PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #E11B22 0%, #FF6B6B 100%)",
            color: "white",
            fontSize: 80,
            fontWeight: 900,
          }}
        >
          {siteConfig.name}
        </div>
      ),
      { ...size }
    );
  }

  const priceFormatted = new Intl.NumberFormat("vi-VN").format(product.price);
  const originalFormatted = new Intl.NumberFormat("vi-VN").format(
    product.originalPrice
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%)",
          fontFamily: "system-ui",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "32px 60px",
            background: "white",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 32,
              fontWeight: 900,
              color: "#E11B22",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                background: "#E11B22",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 24,
              }}
            >
              T
            </div>
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#71717A",
              fontWeight: 600,
            }}
          >
            {product.brand.name}
          </div>
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flex: 1,
            padding: 60,
            gap: 40,
          }}
        >
          {/* Left - product image placeholder */}
          <div
            style={{
              display: "flex",
              width: 480,
              height: 480,
              background: "white",
              borderRadius: 24,
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              fontSize: 32,
              color: "#A1A1AA",
              fontWeight: 700,
            }}
          >
            📦 {product.name}
          </div>

          {/* Right - info */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: 18,
                  color: "#E11B22",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  marginBottom: 12,
                }}
              >
                {product.category.name}
              </div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#18181B",
                  lineHeight: 1.1,
                  marginBottom: 20,
                }}
              >
                {product.name}
              </div>
              <div
                style={{
                  fontSize: 22,
                  color: "#52525B",
                  lineHeight: 1.4,
                }}
              >
                {product.shortDescription}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 16,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#E11B22",
                  }}
                >
                  {priceFormatted}₫
                </div>
                {product.discount > 0 && (
                  <div
                    style={{
                      fontSize: 28,
                      color: "#A1A1AA",
                      textDecoration: "line-through",
                    }}
                  >
                    {originalFormatted}₫
                  </div>
                )}
              </div>
              {product.discount > 0 && (
                <div
                  style={{
                    display: "flex",
                  }}
                >
                  <div
                    style={{
                      background: "#FEE2E2",
                      color: "#E11B22",
                      fontSize: 24,
                      fontWeight: 900,
                      padding: "8px 20px",
                      borderRadius: 12,
                    }}
                  >
                    Tiết kiệm {product.discount}%
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}