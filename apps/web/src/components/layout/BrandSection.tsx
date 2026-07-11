"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/shared";
import { BrandLogo } from "@/components/common/BrandLogo";
import { BRANDS } from "@/constants";
import { MOCK_PRODUCTS } from "@/data/products";

/**
 * FEATURED_BRANDS — những brand sẽ hiển thị nổi bật dạng card lớn.
 * Nếu trùng slug với BRANDS sẽ lấy data từ đó.
 */
const FEATURED_SLUGS = ["apple", "samsung", "xiaomi", "sony", "asus", "logitech"];

export function BrandSection() {
  const brandsWithCount = BRANDS.map((b) => ({
    ...b,
    realCount: MOCK_PRODUCTS.filter((p) => p.brand.name === b.name).length,
  }));

  const featured = FEATURED_SLUGS
    .map((slug) => brandsWithCount.find((b) => b.slug === slug))
    .filter((b): b is (typeof brandsWithCount)[number] => Boolean(b));

  const others = brandsWithCount.filter(
    (b) => !FEATURED_SLUGS.includes(b.slug)
  );

  return (
    <section
      className="py-10 md:py-14 bg-background"
      aria-label="Thương hiệu nổi bật"
    >
      <Container>
        {/* Header */}
        <div className="flex items-end justify-between mb-6 md:mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary mb-1.5">
              <Sparkles className="h-3 w-3" />
              Đối tác chính hãng
            </span>
            <h2 className="text-xl md:text-2xl font-black text-foreground tracking-tight">
              Thương hiệu <span className="text-primary">nổi bật</span>
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              Hơn {BRANDS.length} thương hiệu uy tín · 100% chính hãng
            </p>
          </div>
          <Link
            href="/brands"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-primary hover:gap-2 transition-all"
          >
            Xem tất cả
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Featured brands — grid lớn */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-4 md:mb-5">
          {featured.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <Link
                href={`/brands/${brand.slug}`}
                className="group relative block rounded-2xl bg-card border border-border/60 hover:border-primary/40 transition-all overflow-hidden"
                aria-label={`Xem sản phẩm ${brand.name}`}
              >
                {/* Decorative blur */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative p-5 flex flex-col items-center text-center">
                  <div className="h-12 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <BrandLogo
                      name={brand.name}
                      className="h-7 w-auto opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <p className="text-xs font-bold text-foreground leading-tight">
                    {brand.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 tabular-nums">
                    {brand.realCount} sản phẩm
                  </p>
                </div>

                {/* Hover arrow */}
                <div className="absolute top-2.5 right-2.5 h-6 w-6 rounded-full bg-primary/10 inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-3 w-3 text-primary" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Other brands — horizontal scroll */}
        <div className="rounded-2xl bg-muted/30 border border-border/40 p-3 md:p-4">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
            <span className="shrink-0 text-xs font-black uppercase tracking-wider text-muted-foreground pl-1">
              Khác
            </span>
            {others.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands/${brand.slug}`}
                className="group shrink-0 flex items-center gap-2.5 h-11 px-3.5 rounded-xl bg-background border border-border/60 hover:border-primary/40 hover:shadow-sm transition-all"
                aria-label={`Xem ${brand.name}`}
              >
                <BrandLogo
                  name={brand.name}
                  className="h-5 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <span className="text-xs font-bold text-foreground whitespace-nowrap">
                  {brand.name}
                </span>
                <span className="text-[10px] text-muted-foreground tabular-nums">
                  {brand.realCount}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}