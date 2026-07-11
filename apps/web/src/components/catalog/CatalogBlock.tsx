"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils";
import { ProductGrid } from "@/components/product-section/ProductGrid";
import { CategoryTabs } from "@/components/product-section/CategoryTabs";
import { CategorySlider } from "@/components/product-section/CategorySlider";
import { BrandFilter } from "@/components/product-section/BrandFilter";
import type { Product } from "@/types";
import type {
  SectionProduct,
  SectionBanner,
  BrandChip,
} from "@/types/product-section";
import type { CatalogBlockData, CatalogBrand } from "@/data/catalog";
import { SideBannerStack } from "./SideBannerStack";

interface CatalogBlockProps {
  data: CatalogBlockData;
  /** 2 banner dọc. Không truyền = block full-width (chỉ 1 cột). */
  sideBanners?: [SectionBanner, SectionBanner];
}

/**
 * Convert SectionProduct[] thành Product[] để truyền cho ProductGrid chung.
 */
function toProducts(sections: SectionProduct[]): Product[] {
  return sections.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: "",
    shortDescription: "",
    brand: {
      id: "",
      name: p.brand,
      slug: "",
      logo: "",
      country: "",
      productCount: 0,
    },
    category: {
      id: "",
      name: "",
      slug: "",
      icon: "",
      image: "",
      productCount: 0,
    },
    images: [p.image],
    price: p.price,
    originalPrice: p.originalPrice,
    discount: p.discount,
    rating: p.rating,
    reviewCount: p.reviewCount,
    stock: p.inStock ? 10 : 0,
    isFeatured: false,
    isFlashSale: false,
    isNew: false,
    tags: [],
    specs: [],
    createdAt: "",
    updatedAt: "",
  }));
}

/** Map CatalogBrand → BrandChip cho BrandFilter (text-only, không logo). */
function toBrandChips(brands: CatalogBrand[]): BrandChip[] {
  return brands.map((b) => ({
    id: b.id,
    label: b.label,
    slug: b.slug,
  }));
}

/**
 * CatalogBlock — 1 block khám phá theo danh mục CellphoneS-style.
 *
 * Layout desktop (khi có banner, banner ở TRÁI):
 *
 *  ┌─ LEFT 2 banner (18%) ─┬─ MIDDLE tabs/grid (1fr) ─┐
 *  │ SideBannerStack        │ CategoryTabs              │
 *  │ (sticky)               │ CategorySlider            │
 *  │                        │ BrandFilter (text pill)   │
 *  │                        │ ProductGrid 4 cols        │
 *  │                        │ "Xem tất cả" CTA          │
 *  └────────────────────────┴──────────────────────────┘
 *
 * Khi `sideBanners` undefined: 1 cột full-width, các phần xếp dọc.
 */
export function CatalogBlock({ data, sideBanners }: CatalogBlockProps) {
  const [activeTabId, setActiveTabId] = React.useState(
    data.categoryTabs[0]?.id ?? ""
  );
  const [activeBrandId, setActiveBrandId] = React.useState("all");

  // Reset brand về "all" khi đổi tab
  React.useEffect(() => {
    setActiveBrandId("all");
  }, [activeTabId]);

  const activeTab = data.categoryTabs.find((t) => t.id === activeTabId);
  const subCategories = data.subCategoriesByCategory[activeTabId] ?? [];
  const allProducts = data.productsByCategory[activeTabId] ?? [];

  // Filter theo brand
  const filtered = React.useMemo<SectionProduct[]>(() => {
    if (activeBrandId === "all") return allProducts;
    const brand = data.brands.find((b) => b.id === activeBrandId);
    if (!brand) return allProducts;
    return allProducts.filter((p) => p.brand === brand.label);
  }, [allProducts, activeBrandId, data.brands]);

  const brandChips = React.useMemo(
    () => toBrandChips(data.brands),
    [data.brands]
  );
  const hasBanner = Boolean(sideBanners);

  return (
    <section
      className="py-6 md:py-8 lg:py-10 border-t border-[#E5E7EB] first:border-t-0"
      aria-label={data.title}
    >
      <div className="container mx-auto px-4">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-5 md:mb-6"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight leading-tight">
            {data.title}
          </h2>
        </motion.div>

        {/* Main grid — banner bên TRÁI */}
        <div
          className={cn(
            "grid gap-5 lg:gap-6",
            hasBanner
              ? "grid-cols-1 lg:grid-cols-[18%_1fr]"
              : "grid-cols-1"
          )}
        >
          {/* ── LEFT: 2 banner dọc ── */}
          {hasBanner && sideBanners && (
            <aside
              className="hidden lg:block lg:sticky lg:top-[80px] lg:self-start"
              aria-label="Banner khuyến mãi"
            >
              <SideBannerStack banners={sideBanners} />
            </aside>
          )}

          {/* ── MIDDLE: Tabs + slider + brand chips + grid + CTA ── */}
          <div className="flex flex-col gap-5 min-w-0">
            {/* 1. Category Tabs */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden bg-white border border-[#E5E7EB]"
            >
              <CategoryTabs
                tabs={data.categoryTabs}
                activeId={activeTabId}
                onChange={setActiveTabId}
              />
            </motion.div>

            {/* 2. Category Slider */}
            {subCategories.length > 0 && (
              <motion.div
                key={`slider-${activeTabId}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <CategorySlider items={subCategories} />
              </motion.div>
            )}

            {/* 3. Brand filter — text-only chip pill, trên grid */}
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-white border border-[#E5E7EB] px-4 py-3.5"
            >
              <div className="overflow-x-auto scrollbar-hide">
                <BrandFilter
                  brands={brandChips}
                  activeId={activeBrandId}
                  onChange={setActiveBrandId}
                />
              </div>
            </motion.div>

            {/* 4. Product Grid */}
            <motion.div
              key={`grid-${activeTabId}-${activeBrandId}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <ProductGrid
                products={toProducts(filtered)}
                limit={8}
                variant="section"
              />
            </motion.div>

            {/* 5. Bottom CTA — Xem tất cả */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex justify-center pt-1"
            >
              <Link
                href={`/categories/${activeTab?.slug ?? ""}`}
                className={cn(
                  "group inline-flex items-center gap-2 px-6 py-3 rounded-full",
                  "bg-white border-2 border-[#E11B22] text-[#E11B22]",
                  "hover:bg-[#E11B22] hover:text-white",
                  "text-sm font-bold transition-all duration-300",
                  "shadow-sm hover:shadow-lg hover:shadow-[#E11B22]/20"
                )}
              >
                Xem tất cả {(activeTab?.label ?? "").toLowerCase()}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}