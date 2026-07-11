"use client";

import { motion } from "framer-motion";
import { ChevronRight, Trash2 } from "lucide-react";
import { formatPrice } from "@/utils";

interface StickyCartBarProps {
  totalItems: number;
  totalPrice: number;
  selectedCount: number;
  onCheckout: () => void;
  onClearSelected: () => void;
  isCheckingOut?: boolean;
}

/**
 * Sticky bar dưới màn hình mobile cho cart page —
 * compact summary + checkout CTA, luôn trong tầm tay ngón cái.
 */
export function StickyCartBar({
  totalItems,
  totalPrice,
  selectedCount,
  onCheckout,
  onClearSelected,
  isCheckingOut,
}: StickyCartBarProps) {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-zinc-200 shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.08)]"
      role="region"
      aria-label="Thanh thanh toán"
    >
      <div className="container mx-auto px-3 py-3 flex items-stretch gap-2">
        <button
          type="button"
          onClick={onClearSelected}
          disabled={selectedCount === 0}
          aria-label={`Xoá ${selectedCount} sản phẩm`}
          className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:border-primary/40 hover:text-primary disabled:opacity-30 transition-colors"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="text-[10px] text-zinc-500 leading-none">
            {selectedCount > 0
              ? `${selectedCount}/${totalItems} sản phẩm`
              : `${totalItems} sản phẩm`}
          </div>
          <div className="text-lg font-black text-primary tabular-nums leading-tight tracking-tight">
            {formatPrice(totalPrice)}
          </div>
        </div>

        <button
          type="button"
          onClick={onCheckout}
          disabled={selectedCount === 0 || isCheckingOut}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm shadow-sm shadow-primary/30 transition-colors disabled:opacity-50 disabled:bg-zinc-300 disabled:shadow-none"
        >
          {isCheckingOut ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              <span>Đang xử lý</span>
            </>
          ) : (
            <>
              <span>Thanh toán</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </motion.div>
  );
}
