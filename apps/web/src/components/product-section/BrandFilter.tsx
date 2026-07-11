"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";
import type { BrandChip } from "@/types/product-section";

interface BrandFilterProps {
  brands: BrandChip[];
  activeId: string;
  onChange: (id: string) => void;
}

/**
 * Chip filter thương hiệu — cao 42px, radius 999px.
 * Inactive: border #ddd, hover border/text đỏ + bg hồng nhạt.
 * Active: bg đỏ + text trắng.
 */
export function BrandFilter({ brands, activeId, onChange }: BrandFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Lọc theo thương hiệu"
      className="flex items-center gap-2 flex-wrap"
    >
      {brands.map((brand, i) => {
        const isActive = brand.id === activeId;
        return (
          <motion.button
            key={brand.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: i * 0.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onChange(brand.id)}
            className={cn(
              "h-[42px] px-5 rounded-full text-sm font-bold whitespace-nowrap",
              "border transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11B22]/30",
              isActive
                ? "bg-[#E11B22] text-white border-[#E11B22] shadow-md shadow-[#E11B22]/20"
                : "bg-white text-zinc-700 border-[#E5E7EB] hover:bg-[#FEF2F2] hover:text-[#E11B22] hover:border-[#E11B22]"
            )}
          >
            {brand.label}
          </motion.button>
        );
      })}
    </div>
  );
}