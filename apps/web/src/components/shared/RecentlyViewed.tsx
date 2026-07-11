"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, X, ChevronRight, History, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useRecentlyViewedStore } from "@/store";
import { formatPrice, cn } from "@/utils";

export function RecentlyViewed() {
  const items = useRecentlyViewedStore((s) => s.items);
  const removeItem = useRecentlyViewedStore((s) => s.removeItem);
  const clearAll = useRecentlyViewedStore((s) => s.clearAll);

  if (items.length === 0) return null;

  return (
    <section
      className="py-10 md:py-14 bg-muted/30 border-t border-border/50"
      aria-label="Sản phẩm đã xem gần đây"
    >
      <Container>
        <div className="flex items-end justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary mb-1.5">
              <History className="h-3 w-3" />
              Đã xem gần đây
            </span>
            <h2 className="text-xl md:text-2xl font-black text-foreground tracking-tight">
              Bạn vừa xem
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              {items.length} sản phẩm trong lịch sử
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (confirm("Xoá toàn bộ lịch sử xem?")) clearAll();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-bold text-zinc-500 hover:text-red-500 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              Xoá lịch sử
            </button>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:gap-2 transition-all"
            >
              Xem tất cả
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.div
                key={item.productId}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.2) }}
                className="shrink-0 w-[180px] sm:w-[200px] relative group"
              >
                {/* Remove button */}
                <button
                  onClick={() => removeItem(item.productId)}
                  className="absolute top-1.5 right-1.5 z-20 h-6 w-6 rounded-full bg-white/90 backdrop-blur-sm text-zinc-500 inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:text-red-500"
                  aria-label="Xoá"
                >
                  <X className="h-3 w-3" />
                </button>

                <Link
                  href={`/products/${item.slug}`}
                  className="block rounded-2xl bg-card border border-border/60 hover:border-primary/40 transition-all overflow-hidden hover:shadow-md"
                >
                  {/* Image */}
                  <div className="relative aspect-square bg-gradient-to-b from-white to-zinc-50">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="200px"
                      className="object-contain p-3"
                      unoptimized
                    />
                    {item.discount > 0 && (
                      <span className="absolute bottom-1.5 left-1.5 inline-flex items-center px-1.5 py-0.5 rounded-md bg-primary text-primary-foreground text-[10px] font-extrabold">
                        -{item.discount}%
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-2.5">
                    <h3 className="text-xs font-bold text-foreground line-clamp-2 leading-tight min-h-[32px]">
                      {item.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className="text-sm font-black text-primary tabular-nums">
                        {formatPrice(item.price)}
                      </span>
                      {item.discount > 0 && (
                        <span className="text-[10px] text-zinc-400 line-through tabular-nums">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

/**
 * Hook để track khi user xem sản phẩm
 * Gọi trong ProductDetailPage useEffect
 */
export function useTrackProductView() {
  const addView = useRecentlyViewedStore((s) => s.addView);
  return React.useCallback(
    (product: {
      id: string;
      slug: string;
      name: string;
      images: string[];
      price: number;
      originalPrice: number;
      discount: number;
    }) => {
      addView({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price: product.price,
        originalPrice: product.originalPrice,
        discount: product.discount,
      });
    },
    [addView]
  );
}