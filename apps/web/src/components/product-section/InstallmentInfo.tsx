"use client";

import * as React from "react";
import { formatPrice } from "@/utils";
import type { InstallmentInfo } from "@/types/product-section";

interface InstallmentInfoBlockProps {
  info: InstallmentInfo;
  productPrice: number;
}

/**
 * Block thông tin trả góp — font nhỏ, màu xám.
 * Layout: 4 dòng xếp dọc compact:
 *   Trả góp 0%  |  0đ trả trước
 *   Không phí chuyển đổi
 *   Kỳ hạn 6 tháng
 *   ~ 833.000đ / tháng
 */
export function InstallmentInfoBlock({
  info,
  productPrice,
}: InstallmentInfoBlockProps) {
  const monthly = Math.ceil(productPrice / info.months);

  return (
    <div className="space-y-0.5 text-[11px] leading-tight text-zinc-500">
      <p className="font-bold text-zinc-700">
        {info.headline}{" "}
        <span className="font-medium text-zinc-500">| {info.upfront}</span>
      </p>
      <p>
        <span className="text-zinc-400">•</span> {info.fee}
      </p>
      <p>
        <span className="text-zinc-400">•</span> Kỳ hạn {info.months} tháng{" "}
        <span className="text-zinc-400">•</span>{" "}
        <span className="font-bold text-zinc-700 tabular-nums">
          ~{formatPrice(monthly)}/tháng
        </span>
      </p>
    </div>
  );
}