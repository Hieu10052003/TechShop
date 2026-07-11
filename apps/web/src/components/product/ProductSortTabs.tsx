"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface SortTab {
  id: string;
  label: string;
  href?: string;
  count?: number;
  onClick?: () => void;
  icon?: React.ReactNode;
}

interface ProductSortTabsProps {
  tabs: SortTab[];
  activeId: string;
  onChange?: (id: string) => void;
  /** Render as <Link> tabs. Default: true */
  asLinks?: boolean;
  /** Optional className */
  className?: string;
  /** Sticky to top on scroll. Default: false */
  sticky?: boolean;
}

/**
 * Tabs component for product sorting/filtering.
 * Can be used as Link tabs (URL-based) or button tabs (state-based).
 *
 * Usage (URL-based):
 *   <ProductSortTabs
 *     activeId={sort}
 *     onChange={(id) => updateParams({ sort: id })}
 *     tabs={[
 *       { id: "popular", label: "Phổ biến" },
 *       { id: "newest", label: "Mới nhất" },
 *     ]}
 *   />
 */
export function ProductSortTabs({
  tabs,
  activeId,
  onChange,
  asLinks = true,
  className,
  sticky = false,
}: ProductSortTabsProps) {
  return (
    <div
      className={cn(
        "border-b border-zinc-200 bg-white",
        sticky && "sticky top-16 z-20",
        className
      )}
      role="tablist"
    >
      <div className="flex items-center gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          const content = (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap py-3 px-4 text-sm font-bold border-b-2 transition-colors",
                isActive
                  ? "text-primary border-primary"
                  : "text-zinc-500 border-transparent hover:text-zinc-900"
              )}
            >
              {tab.icon}
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "text-[10px] tabular-nums px-1.5 py-0.5 rounded-full",
                    isActive
                      ? "bg-primary/15 text-primary"
                      : "bg-zinc-100 text-zinc-500"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          );

          if (asLinks && tab.href) {
            return (
              <Link
                key={tab.id}
                href={tab.href}
                role="tab"
                aria-selected={isActive}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                {content}
              </Link>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => {
                onChange?.(tab.id);
                tab.onClick?.();
              }}
              role="tab"
              aria-selected={isActive}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}
