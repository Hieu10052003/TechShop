"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  /** max products shown — default 8 (4 cols × 2 rows trên desktop) */
  limit?: number;
  isLoading?: boolean;
  variant?: "full" | "section" | "compact";
}

/**
 * Grid sản phẩm (section variant):
 *  - Desktop: 4 cols (gap-6)
 *  - Tablet: 3 cols
 *  - Mobile: 2 cols
 *  - Cards cao bằng nhau (flex flex-col + h-full)
 *  - Animation khi đổi tab: fade-in + stagger
 *  - Skeleton loading state
 */
export function ProductGrid({
  products,
  limit = 8,
  isLoading,
  variant = "section",
}: ProductGridProps) {
  const shown = React.useMemo(
    () => products.slice(0, limit),
    [products, limit]
  );

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {Array.from({ length: limit }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl overflow-hidden flex flex-col border border-[#E5E7EB]"
            aria-hidden="true"
          >
            <div className="aspect-square bg-gradient-to-br from-zinc-100 to-zinc-200 animate-pulse" />
            <div className="p-4 space-y-2.5">
              <div className="h-3 bg-zinc-100 rounded animate-pulse w-3/4" />
              <div className="h-3 bg-zinc-100 rounded animate-pulse w-1/2" />
              <div className="h-6 bg-zinc-100 rounded animate-pulse w-2/3" />
              <div className="flex gap-1.5">
                <div className="h-4 bg-zinc-100 rounded animate-pulse flex-1" />
                <div className="h-4 bg-zinc-100 rounded animate-pulse flex-1" />
              </div>
              <div className="space-y-1 pt-1">
                <div className="h-2 bg-zinc-100 rounded animate-pulse w-full" />
                <div className="h-2 bg-zinc-100 rounded animate-pulse w-5/6" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (shown.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 mb-4">
          <span className="text-2xl">📦</span>
        </div>
        <p className="text-sm font-bold text-zinc-700">Không có sản phẩm nào</p>
        <p className="text-xs text-zinc-500 mt-1">
          Thử chọn thương hiệu hoặc danh mục khác nhé
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={shown.map((p) => p.id).join(",")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
      >
        {shown.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            variant={variant}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
