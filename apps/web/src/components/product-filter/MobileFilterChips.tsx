"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface QuickChip {
  key: string;
  label: string;
  onClick: () => void;
  active?: boolean;
}

interface MobileFilterChipsProps {
  /** Quick filter options (e.g., "iPhone", "Samsung", "MacBook") */
  chips: QuickChip[];
  /** Label header */
  label?: string;
  /** Hide on lg+ screens */
  className?: string;
}

/**
 * Horizontal scrollable chip strip for mobile quick filters.
 * Auto-hides on lg+ screen sizes.
 *
 * Usage:
 *   <MobileFilterChips
 *     label="Thương hiệu"
 *     chips={[
 *       { key: "apple", label: "Apple", active: brand === "apple", onClick: () => toggleBrand("apple") },
 *       { key: "samsung", label: "Samsung", ... }
 *     ]}
 *   />
 */
export function MobileFilterChips({
  chips,
  label = "Lọc nhanh",
  className,
}: MobileFilterChipsProps) {
  if (chips.length === 0) return null;

  return (
    <div className={cn("lg:hidden", className)}>
      <p className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-2 px-0.5">
        {label}
      </p>
      <div className="-mx-4 md:-mx-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        <div className="flex items-center gap-2 px-4 md:px-6 pb-1.5">
          {chips.map((chip) => (
            <button
              key={chip.key}
              onClick={chip.onClick}
              aria-pressed={chip.active ?? false}
              className={cn(
                "inline-flex items-center gap-1 whitespace-nowrap",
                "h-9 px-3.5 rounded-full text-xs font-bold",
                "transition-all duration-150 active:scale-95",
                "border",
                chip.active
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-white text-zinc-700 border-zinc-200 hover:border-primary hover:text-primary"
              )}
            >
              {chip.label}
              {chip.active && <ChevronRight className="h-3 w-3" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
