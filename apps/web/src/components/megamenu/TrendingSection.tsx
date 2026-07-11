"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { TrendingSearch } from "@/types/megamenu";
import { cn } from "@/lib/utils";

export function TrendingSection({ items }: { items: TrendingSearch[] }) {
  return (
    <section className="space-y-3">
      <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
        Tìm kiếm nhiều
      </h3>
      <ul className="space-y-1.5">
        {items.map((item) => {
          const up = (item.trend ?? 0) >= 0;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-[#FFF1F2] transition-colors group/t"
              >
                <span className="flex-1 text-[12px] font-medium text-neutral-700 group-hover/t:text-[#E11B22] truncate transition-colors">
                  {item.query}
                </span>
                {item.trend !== undefined && (
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-[10px] font-bold shrink-0",
                      up ? "text-emerald-600" : "text-red-500"
                    )}
                  >
                    {up ? (
                      <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="h-3 w-3" aria-hidden="true" />
                    )}
                    {Math.abs(item.trend)}%
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}