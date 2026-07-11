"use client";

import * as React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ProductFilter } from "./ProductFilter";
import type { ProductFilterState, ProductFilterActions } from "./ProductFilter";
import { MOCK_PRODUCTS } from "@/data/products";

const PRICE_GLOBAL_MIN = Math.min(...MOCK_PRODUCTS.map((p) => p.price));
const PRICE_GLOBAL_MAX = Math.max(...MOCK_PRODUCTS.map((p) => p.price));

interface ProductFilterSheetProps {
  open: boolean;
  onClose: () => void;
  filter: ProductFilterState;
  actions: ProductFilterActions;
  resultCount: number;
}

/**
 * Bottom-sheet filter for mobile (≤1024px).
 * Uses Radix Sheet with side="bottom".
 *
 * Usage:
 *   <ProductFilterSheet
 *     open={filterOpen}
 *     onClose={() => setFilterOpen(false)}
 *     filter={filter}
 *     actions={actions}
 *     resultCount={filtered.length}
 *   />
 */
export function ProductFilterSheet({
  open,
  onClose,
  filter,
  actions,
  resultCount,
}: ProductFilterSheetProps) {
  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      {/* Bottom sheet on mobile, right sheet on tablet+ */}
      <SheetContent
        side="bottom"
        className="h-[85svh] rounded-t-2xl pb-6"
        aria-describedby={undefined}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Bộ lọc sản phẩm</SheetTitle>
        </SheetHeader>

        {/* Drag handle */}
        <div className="flex justify-center pt-2 pb-1" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-zinc-300" />
        </div>

        {/* Title row */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black text-zinc-900">Bộ lọc</h2>
            {/* Active filter count badge */}
            {[
              filter.category !== "all",
              filter.brand !== "all",
              filter.priceMin > PRICE_GLOBAL_MIN || filter.priceMax < PRICE_GLOBAL_MAX,
              filter.minRating !== null,
              filter.inStockOnly,
            ].filter(Boolean).length > 0 && (
              <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-black flex items-center justify-center">
                {[
                  filter.category !== "all",
                  filter.brand !== "all",
                  filter.priceMin > PRICE_GLOBAL_MIN || filter.priceMax < PRICE_GLOBAL_MAX,
                  filter.minRating !== null,
                  filter.inStockOnly,
                ].filter(Boolean).length}
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={actions.onClearAll}
            className="text-xs font-semibold text-zinc-500 hover:text-red-500 h-8 px-2"
          >
            Xoá tất cả
          </Button>
        </div>

        {/* Scrollable filter content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <ProductFilter
            filter={filter}
            actions={actions}
            asSidebar={false}
          />
        </div>

        {/* Sticky footer */}
        <div className="shrink-0 px-5 py-4 border-t border-zinc-100 bg-white">
          <Button
            onClick={onClose}
            className="w-full rounded-xl font-bold h-12 text-base"
          >
            Xem {resultCount.toLocaleString("vi-VN")} sản phẩm
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
