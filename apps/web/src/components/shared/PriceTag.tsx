"use client";

import * as React from "react";
import { formatPrice, cn } from "@/utils";

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  discount?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showDiscountPercent?: boolean;
}

const sizeMap = {
  sm: { price: "text-sm", original: "text-[10px]", tag: "text-[10px] px-1.5 py-0.5" },
  md: { price: "text-lg", original: "text-xs", tag: "text-xs px-1.5 py-0.5" },
  lg: { price: "text-2xl", original: "text-sm", tag: "text-xs px-2 py-0.5" },
  xl: { price: "text-4xl", original: "text-base", tag: "text-sm px-2.5 py-1" },
};

export function PriceTag({
  price,
  originalPrice,
  discount,
  size = "md",
  className,
  showDiscountPercent = true,
}: PriceTagProps) {
  const cfg = sizeMap[size];
  const hasOriginal = originalPrice !== undefined && originalPrice > price;
  const hasDiscount = discount !== undefined && discount > 0;
  return (
    <div className={cn("inline-flex items-baseline gap-2.5 flex-wrap items-center", className)}>
      <span
        className={cn(
          "font-black tabular-nums leading-none tracking-tight text-primary",
          cfg.price
        )}
      >
        {formatPrice(price)}
      </span>
      {hasOriginal && (
        <span
          className={cn(
            "text-zinc-400 line-through tabular-nums leading-none font-medium",
            cfg.original
          )}
        >
          {formatPrice(originalPrice!)}
        </span>
      )}
      {showDiscountPercent && hasDiscount && (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-md bg-primary/10 text-primary font-black leading-none",
            cfg.tag
          )}
        >
          -{discount}%
        </span>
      )}
    </div>
  );
}