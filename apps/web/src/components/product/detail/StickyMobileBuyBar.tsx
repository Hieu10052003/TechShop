"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Zap, Heart } from "lucide-react";
import { useState } from "react";
import { formatPrice, cn } from "@/utils";
import type { Product } from "@/types";

interface StickyMobileBuyBarProps {
  product: Product;
  price: number;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

/**
 * Sticky bar dưới màn hình mobile — luôn hiển thị khi scroll,
 * chứa quick actions: Add to cart + Buy now + price snapshot.
 * Desktop thì ẩn (ProductActions đã đủ).
 */
export function StickyMobileBuyBar({
  product,
  price,
  onAddToCart,
  onBuyNow,
}: StickyMobileBuyBarProps) {
  const [showHeart, setShowHeart] = useState(false);
  const isOutOfStock = product.stock === 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-zinc-200 shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.12)]"
        role="region"
        aria-label="Thanh mua nhanh"
      >
        <div className="container mx-auto px-3 py-3 flex items-stretch gap-2">
          {/* Price + heart */}
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <div className="text-[10px] text-zinc-500 leading-none uppercase tracking-wider font-semibold">
              Giá đã VAT
            </div>
            <div className="text-lg font-black text-primary tabular-nums leading-tight tracking-tight mt-0.5">
              {formatPrice(price)}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowHeart(!showHeart)}
            aria-label="Yêu thích"
            className={cn(
              "shrink-0 self-center inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 transition-all duration-200",
              showHeart
                ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/25 scale-105"
                : "border-zinc-200 text-zinc-500 hover:border-primary/40 hover:text-primary"
            )}
          >
            <Heart
              className={cn("h-5 w-5 transition-transform", showHeart && "fill-current scale-110")}
              aria-hidden="true"
            />
          </button>

          <motion.button
            type="button"
            onClick={onAddToCart}
            disabled={isOutOfStock}
            whileTap={{ scale: 0.96 }}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 h-11 px-3.5 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-xs transition-all disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span>Thêm</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onBuyNow}
            disabled={isOutOfStock}
            whileTap={{ scale: 0.96 }}
            className="relative shrink-0 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-gradient-to-r from-primary to-primary/85 text-primary-foreground font-bold text-sm shadow-lg shadow-primary/30 overflow-hidden group disabled:opacity-50"
          >
            <span className="absolute inset-0 -translate-x-full group-active:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <Zap className="h-4 w-4 fill-current relative" aria-hidden="true" />
            <span className="relative">Mua ngay</span>
          </motion.button>
        </div>
        {/* Safe-area cho iPhone notch */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </motion.div>
    </AnimatePresence>
  );
}