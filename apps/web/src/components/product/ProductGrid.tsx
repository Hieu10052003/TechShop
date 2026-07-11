"use client";

import { memo } from "react";
import { Product } from "@/types";
import { ProductCard, ProductCardVariant } from "./ProductCard";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  staggerContainer,
  staggerItem,
  fadeUp,
  spring,
} from "@/utils/motion";

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  badge?: string;
  viewAllHref?: string;
  isLoading?: boolean;
  columns?: 2 | 3 | 4 | 5;
  variant?: ProductCardVariant;
  limit?: number;
}

export const ProductGrid = memo(function ProductGrid({
  products,
  title,
  subtitle,
  badge,
  viewAllHref,
  isLoading,
  columns = 4,
  variant = "full",
  limit,
}: ProductGridProps) {
  const gridCols = {
    2: "grid-cols-2 sm:grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
    5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  };

  const gapClass = variant === "section" ? "gap-4 md:gap-6" : "gap-2 md:gap-3";
  const displayProducts = limit ? products.slice(0, limit) : products;

  return (
    <section className="py-10 md:py-14" aria-label={title || "Sản phẩm"}>
      <div className="container mx-auto px-4">
        {/* Header — hidden when no title */}
        {(title || subtitle) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            className="flex items-end justify-between mb-6 md:mb-8"
          >
            <div>
              {badge && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  {badge}
                </span>
              )}
              {title && (
                <h2 className="text-xl md:text-2xl font-black text-foreground tracking-tight">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
            {viewAllHref && (
              <Button asChild variant="ghost" className="font-bold hidden sm:inline-flex hover:bg-secondary/60">
                <Link href={viewAllHref}>
                  Xem tất cả <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </motion.div>
        )}

        {/* Grid */}
        {isLoading ? (
          <div className={`grid ${gridCols[columns]} ${gapClass}`}>
            {[...Array(columns === 4 ? 8 : columns === 3 ? 6 : 4)].map((_, i) => (
              <div
                key={i}
                className={`bg-zinc-100 overflow-hidden flex flex-col ${variant === "section" ? "rounded-2xl" : "rounded-xl"}`}
                aria-hidden="true"
              >
                <div className="aspect-square bg-gradient-to-br from-zinc-100 to-zinc-200" />
                <div className="p-3.5 space-y-2">
                  <div className="h-2.5 w-1/3 bg-zinc-200 rounded" />
                  <div className="h-3.5 w-full bg-zinc-200 rounded" />
                  <div className="h-3.5 w-2/3 bg-zinc-200 rounded" />
                  <div className="h-5 w-1/2 bg-zinc-200 rounded mt-2" />
                  {variant === "full" && (
                    <div className="h-9 w-full bg-zinc-200 rounded-lg mt-2" />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : displayProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-muted-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <p className="text-base font-semibold text-muted-foreground">
              Không tìm thấy sản phẩm
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
            </p>
          </div>
        ) : (
          <motion.div
            className={`grid ${gridCols[columns]} ${gapClass}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={staggerContainer}
          >
            {displayProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={staggerItem}
                transition={spring.smooth}
              >
                <ProductCard
                  product={product}
                  index={index}
                  variant={variant}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Mobile CTA */}
        {viewAllHref && (
          <div className="mt-6 flex justify-center sm:hidden">
            <Button asChild variant="outline" className="font-bold">
              <Link href={viewAllHref}>
                Xem tất cả <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
});
