"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/utils";
import type { Product } from "@/types";
import type { ProductVariant } from "@/types/product";
import type { SelectedVariant } from "@/types/product";

interface VariantSelectorProps {
  variant: ProductVariant;
  selected?: SelectedVariant;
  onSelect: (selected: SelectedVariant) => void;
}

export function VariantSelector({ variant, selected, onSelect }: VariantSelectorProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-zinc-900">
          {variant.label}
          {selected && (
            <span className="ml-2 text-zinc-500 font-medium">
              {selected.label}
            </span>
          )}
        </h3>
      </div>

      {variant.type === "color" ? (
        <div className="flex flex-wrap gap-2">
          {variant.options.map((opt) => {
            const isActive = selected?.optionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onSelect({
                    variantId: variant.id,
                    optionId: opt.id,
                    label: opt.label,
                    priceModifier: opt.priceModifier,
                  })
                }
                disabled={!opt.inStock}
                className={cn(
                  "group relative inline-flex items-center gap-2 rounded-full border-2 px-3 py-2 transition-all duration-300",
                  isActive
                    ? "border-zinc-900 bg-zinc-50 shadow-sm"
                    : "border-zinc-200 hover:border-zinc-400",
                  !opt.inStock && "opacity-40 cursor-not-allowed"
                )}
                aria-pressed={isActive}
              >
                <span
                  className="inline-block h-6 w-6 rounded-full border border-zinc-200 shadow-inner"
                  style={{ backgroundColor: opt.hex }}
                />
                <span className="text-xs font-bold">{opt.label}</span>
                {isActive && (
                  <Check className="h-3.5 w-3.5 text-zinc-900" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {variant.options.map((opt) => {
            const isActive = selected?.optionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onSelect({
                    variantId: variant.id,
                    optionId: opt.id,
                    label: opt.label,
                    priceModifier: opt.priceModifier,
                  })
                }
                disabled={!opt.inStock}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 transition-all duration-300",
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-white shadow-sm"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400",
                  !opt.inStock && "opacity-40 cursor-not-allowed line-through"
                )}
                aria-pressed={isActive}
              >
                <span className="text-xs font-bold">{opt.label}</span>
                {opt.priceModifier > 0 && (
                  <span className="text-[10px] opacity-80">
                    +{(opt.priceModifier / 1000000).toFixed(1)}tr
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}