"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { HotProduct } from "@/types/megamenu";
import { cn } from "@/lib/utils";

const BADGE_STYLES: Record<NonNullable<HotProduct["badge"]>, string> = {
  HOT: "bg-[#E11B22] text-white",
  NEW: "bg-emerald-500 text-white",
  SALE: "bg-amber-500 text-white",
};

export function HotProductChip({ product }: { product: HotProduct }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          "group/hp relative flex items-center justify-between w-full",
          "h-14 px-3.5 rounded-2xl",
          "bg-white border border-[#E5E7EB]",
          "transition-all duration-200",
          "hover:bg-[#FFF1F2] hover:border-[#FECDD3]"
        )}
      >
        <span className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E11B22] shrink-0" aria-hidden="true" />
          <span className="font-semibold text-[13px] text-neutral-900 group-hover/hp:text-[#E11B22] truncate transition-colors">
            {product.name}
          </span>
        </span>
        {product.badge && (
          <span
            className={cn(
              "ml-2 px-2 py-0.5 rounded-md text-[9px] font-black tracking-wider shrink-0",
              BADGE_STYLES[product.badge]
            )}
          >
            {product.badge}
          </span>
        )}
      </Link>
    </motion.div>
  );
}