"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";
import type { CategoryTab } from "@/types/product-section";

interface CategoryTabsProps {
  tabs: CategoryTab[];
  activeId: string;
  onChange: (id: string) => void;
}

/**
 * Thanh tab danh mục lớn — cao 56px, font 700, uppercase.
 * Tab active: chữ + border-bottom đỏ.
 * Chuyển tab có animation underline mượt 250ms.
 */
export function CategoryTabs({ tabs, activeId, onChange }: CategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Danh mục sản phẩm"
      className="flex items-center w-full bg-white border-b border-[#E5E7EB] overflow-x-auto scrollbar-hide"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative flex-1 h-14 text-[13px] md:text-sm font-bold uppercase tracking-wider",
              "transition-colors duration-250 ease-out text-center",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11B22]/30",
              isActive
                ? "text-[#E11B22]"
                : "text-zinc-700 hover:text-[#E11B22]"
            )}
          >
            {tab.label}

            {isActive && (
              <motion.span
                layoutId="category-tab-underline"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E11B22]"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}