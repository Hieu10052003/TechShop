"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Category } from "@/types/megamenu";

export function MegaMenuHeader({ category }: { category: Category }) {
  return (
    <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-100">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-black text-neutral-900">{category.label}</h2>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF1F2] text-[#E11B22]">
          Đề xuất
        </span>
      </div>
      <Link
        href={category.href}
        className="inline-flex items-center gap-1 text-xs font-bold text-[#E11B22] hover:gap-2 transition-all"
      >
        Xem tất cả
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}