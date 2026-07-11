"use client";

import * as React from "react";
import { formatPrice, cn } from "@/utils";

interface PriceBoxProps {
  price: number;
  originalPrice: number;
  className?: string;
}

/**
 * Box giá — layout đặc trưng CellphoneS:
 *  - Giá hiện tại: đỏ, lớn (text-3xl ~ 30px), font 700
 *  - Giá cũ: xám, gạch ngang
 */
export function PriceBox({ price, originalPrice, className }: PriceBoxProps) {
  const hasOriginal = originalPrice > price;
  return (
    <div className={cn("flex items-baseline gap-2 flex-wrap", className)}>
      <span className="text-[26px] md:text-[30px] font-bold leading-none tracking-tight text-[#E11B22] tabular-nums">
        {formatPrice(price)}
      </span>
      {hasOriginal && (
        <span className="text-xs md:text-sm text-zinc-400 line-through font-medium tabular-nums leading-none">
          {formatPrice(originalPrice)}
        </span>
      )}
    </div>
  );
}