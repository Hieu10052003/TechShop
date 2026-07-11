"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";

interface PromotionBadgeProps {
  discount: number;
  className?: string;
}

/**
 * Badge giảm giá — góc trái trên card.
 * Màu đỏ, chữ trắng, font black.
 */
export function PromotionBadge({ discount, className }: PromotionBadgeProps) {
  if (discount <= 0) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, x: -4 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "absolute top-0 left-0 z-20",
        "bg-[#E11B22] text-white",
        "px-2.5 py-1 rounded-tl-2xl rounded-br-xl",
        "shadow-md shadow-[#E11B22]/30",
        className
      )}
      aria-label={`Giảm ${discount}%`}
    >
      <span className="text-[11px] font-black tracking-tight uppercase leading-none">
        Giảm {discount}%
      </span>
    </motion.div>
  );
}