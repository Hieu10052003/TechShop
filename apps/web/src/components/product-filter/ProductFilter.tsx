"use client";

import * as React from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { RatingFilter } from "./RatingFilter";
import { AvailabilityFilter } from "./AvailabilityFilter";
import { PriceRangeSlider } from "./PriceRangeSlider";
import type { PriceRangeSliderValue } from "./PriceRangeSlider";
import { CATEGORIES, BRANDS } from "@/constants";
import { MOCK_PRODUCTS } from "@/data/products";

export interface ProductFilterState {
  category: string;
  brand: string;
  priceMin: number;
  priceMax: number;
  minRating: number | null;
  inStockOnly: boolean;
}

export interface ProductFilterActions {
  onCategoryChange: (v: string) => void;
  onBrandChange: (v: string) => void;
  onPriceChange: (v: PriceRangeSliderValue) => void;
  onRatingChange: (stars: number | null) => void;
  onInStockChange: (v: boolean) => void;
  onClearAll: () => void;
}

interface ProductFilterProps {
  filter: ProductFilterState;
  actions: ProductFilterActions;
  /** Show the full sticky sidebar. Default: true */
  asSidebar?: boolean;
  /** Show rating + availability sections. Default: true */
  showAdvanced?: boolean;
}

// ─── Price range config ───────────────────────────────────────────────────────

// ─── Global price bounds from product data ────────────────────────────────────

const PRICE_GLOBAL_MIN = Math.min(...MOCK_PRODUCTS.map((p) => p.price));
const PRICE_GLOBAL_MAX = Math.max(...MOCK_PRODUCTS.map((p) => p.price));

// ─── Individual filter sections ───────────────────────────────────────────────

function FilterSection({
  title,
  children,
  defaultOpen = true,
  isLast = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  isLast?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div className={cn("px-4", !isLast && "border-b border-zinc-100", open ? "pb-4" : "pb-0")}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-50 transition-colors"
        aria-expanded={open}
      >
        <h4 className="text-xs font-black uppercase tracking-wider text-zinc-700">
          {title}
        </h4>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-zinc-400 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

function CheckboxOption({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-sm transition-colors",
        active
          ? "bg-primary/10 text-primary font-bold"
          : "text-zinc-700 hover:bg-zinc-50 font-medium"
      )}
    >
      <span className="flex items-center gap-2">
        <span
          className={cn(
            "flex-shrink-0 h-4 w-4 rounded border-2 flex items-center justify-center transition-colors",
            active ? "bg-primary border-primary" : "border-zinc-300"
          )}
          aria-hidden="true"
        >
          {active && (
            <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
              <path
                d="M2 6l3 3 5-5"
                stroke="white"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
        {label}
      </span>
      {typeof count === "number" && (
        <span className="text-xs text-zinc-400 tabular-nums shrink-0">{count}</span>
      )}
    </button>
  );
}


// ─── Main ProductFilter ────────────────────────────────────────────────────────

/**
 * Full product filter sidebar for /products page.
 *
 * Features:
 * - Category filter (with product counts)
 * - Brand filter (with product counts, hidden if count=0)
 * - Price range filter
 * - Rating filter (★4+, ★3+, etc.)
 * - Availability filter (in stock only)
 * - Collapsible sections
 * - "Xoá tất cả" clear action
 *
 * Usage (standalone / in sheet):
 *   <ProductFilter
 *     filter={{ category, brand, price, minRating, inStockOnly }}
 *     actions={{ onCategoryChange, onBrandChange, onPriceChange, onRatingChange, onInStockChange, onClearAll }}
 *   />
 *
 * Usage (asSidebar):
 *   <ProductFilter filter={...} actions={...} asSidebar />
 */
export function ProductFilter({
  filter,
  actions,
  asSidebar = true,
  showAdvanced = true,
}: ProductFilterProps) {
  const hasActiveFilters =
    filter.category !== "all" ||
    filter.brand !== "all" ||
    filter.priceMin > PRICE_GLOBAL_MIN ||
    filter.priceMax < PRICE_GLOBAL_MAX ||
    filter.minRating !== null ||
    filter.inStockOnly;

  const activeCount = [
    filter.category !== "all",
    filter.brand !== "all",
    filter.priceMin > PRICE_GLOBAL_MIN || filter.priceMax < PRICE_GLOBAL_MAX,
    filter.minRating !== null,
    filter.inStockOnly,
  ].filter(Boolean).length;

  const inner = (
    <div className="bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b border-zinc-100 flex items-center justify-between">
        <h3 className="text-sm font-black text-zinc-900 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Bộ lọc
          {hasActiveFilters && (
            <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-black flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </h3>
        {hasActiveFilters && (
          <button
            onClick={actions.onClearAll}
            className="text-xs font-semibold text-zinc-500 hover:text-red-500 transition-colors"
          >
            Xoá tất cả
          </button>
        )}
      </div>

      {/* Category */}
      <FilterSection title="Danh mục">
        <div className="space-y-1">
          <CheckboxOption
            label="Tất cả"
            count={MOCK_PRODUCTS.length}
            active={filter.category === "all"}
            onClick={() => actions.onCategoryChange("all")}
          />
          {CATEGORIES.map((c) => {
            const count = MOCK_PRODUCTS.filter((p) => p.category.slug === c.slug).length;
            if (count === 0) return null;
            return (
              <CheckboxOption
                key={c.id}
                label={c.name}
                count={count}
                active={filter.category === c.id}
                onClick={() => actions.onCategoryChange(c.id)}
              />
            );
          })}
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection title="Thương hiệu">
        <div className="space-y-1">
          <CheckboxOption
            label="Tất cả"
            count={MOCK_PRODUCTS.length}
            active={filter.brand === "all"}
            onClick={() => actions.onBrandChange("all")}
          />
          {BRANDS.map((b) => {
            const count = MOCK_PRODUCTS.filter((p) => p.brand.name === b.name).length;
            if (count === 0) return null;
            return (
              <CheckboxOption
                key={b.id}
                label={b.name}
                count={count}
                active={filter.brand === b.id}
                onClick={() => actions.onBrandChange(b.id)}
              />
            );
          })}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Khoảng giá">
        <PriceRangeSlider
          value={{ min: filter.priceMin, max: filter.priceMax }}
          min={PRICE_GLOBAL_MIN}
          max={PRICE_GLOBAL_MAX}
          onChange={actions.onPriceChange}
          debounceMs={400}
          formatValue={(v) =>
            v >= 1_000_000
              ? `${(v / 1_000_000).toFixed(1)} tr`
              : `${v.toLocaleString("vi-VN")}đ`
          }
        />
        {/* Quick select presets */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {[
            { label: "Dưới 5tr", min: 0, max: 5_000_000 },
            { label: "5-15tr", min: 5_000_000, max: 15_000_000 },
            { label: "15-30tr", min: 15_000_000, max: 30_000_000 },
            { label: "Trên 30tr", min: 30_000_000, max: PRICE_GLOBAL_MAX },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => actions.onPriceChange({ min: preset.min, max: preset.max })}
              className={cn(
                "px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors",
                filter.priceMin === preset.min && filter.priceMax === preset.max
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-white text-zinc-600 border-zinc-200 hover:border-primary hover:text-primary"
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Advanced filters */}
      {showAdvanced && (
        <>
          <FilterSection title="Đánh giá" defaultOpen={false}>
            <RatingFilter
              value={filter.minRating}
              onChange={actions.onRatingChange}
            />
          </FilterSection>

          <FilterSection title="Tình trạng" defaultOpen={false} isLast>
            <AvailabilityFilter
              value={filter.inStockOnly}
              onChange={actions.onInStockChange}
            />
          </FilterSection>
        </>
      )}
    </div>
  );

  if (asSidebar) {
    return (
      <div className="rounded-2xl bg-white border border-zinc-100 overflow-hidden sticky top-20">
        {inner}
      </div>
    );
  }

  return inner;
}
