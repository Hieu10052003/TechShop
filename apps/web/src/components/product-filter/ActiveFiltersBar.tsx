"use client";

import { X, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ActiveFilterItem {
  key: string;
  label: string;
  onRemove: () => void;
}

interface ActiveFiltersBarProps {
  items: ActiveFilterItem[];
  onClearAll: () => void;
}

/**
 * Horizontal bar showing all active filter chips + "Xoá tất cả".
 * Renders nothing when no filters are active.
 *
 * Usage:
 *   <ActiveFiltersBar
 *     items={[{ key: "brand-apple", label: "Apple", onRemove: clearApple }]}
 *     onClearAll={clearAll}
 *   />
 */
export function ActiveFiltersBar({ items, onClearAll }: ActiveFiltersBarProps) {
  if (items.length === 0) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Bộ lọc đang áp dụng"
    >
      {/* Label */}
      <span className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 shrink-0">
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Đang lọc:</span>
        <span className="sm:hidden">Lọc:</span>
      </span>

      {/* Chips */}
      {items.map((item) => (
        <button
          key={item.key}
          onClick={item.onRemove}
          aria-label={`Xoá lọc: ${item.label}`}
          className={cn(
            "inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full text-xs font-bold",
            "bg-primary/10 text-primary border border-primary/20",
            "hover:bg-primary/20 transition-colors group"
          )}
        >
          <span className="max-w-[120px] truncate">{item.label}</span>
          <span
            className={cn(
              "flex-shrink-0 h-4 w-4 rounded-full flex items-center justify-center",
              "bg-primary/20 group-hover:bg-primary/30 transition-colors"
            )}
            aria-hidden="true"
          >
            <X className="h-2.5 w-2.5" />
          </span>
        </button>
      ))}

      {/* Clear all */}
      <button
        onClick={onClearAll}
        className="text-xs font-semibold text-zinc-500 hover:text-red-500 transition-colors shrink-0 ml-1"
      >
        Xoá tất cả
      </button>
    </div>
  );
}
