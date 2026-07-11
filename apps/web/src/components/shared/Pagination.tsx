"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaginationProps {
  /** Current active page (1-based) */
  current: number;
  /** Total number of pages */
  total: number;
  /** Callback when user changes page */
  onChange: (page: number) => void;
  /** Label for screen readers. Default: "Phân trang" */
  ariaLabel?: string;
  /** Show "Trang X / Y" text. Default: true */
  showCounter?: boolean;
  /** Compact mode for narrow containers. Default: false */
  compact?: boolean;
  /** Number of page buttons shown on each side of current. Default: 1 */
  siblingCount?: number;
  /** Number of pages shown at start/end. Default: 1 */
  boundaryCount?: number;
  /** Total items (optional — shows "Hiển thị X–Y trên Z") */
  totalItems?: number;
  /** Items per page. Default: 12 */
  pageSize?: number;
  /** Additional class on wrapper */
  className?: string;
  /** Scroll to top on page change. Default: true */
  scrollToTop?: boolean;
}

function buildPages(opts: {
  current: number;
  total: number;
  siblingCount: number;
  boundaryCount: number;
}): (number | "...")[] {
  const { current, total, siblingCount, boundaryCount } = opts;

  if (total <= 1) return [];

  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i);

  const startPages = range(1, Math.min(boundaryCount, total));
  const endPages = range(Math.max(total - boundaryCount + 1, boundaryCount + 1), total);

  const siblingsStart = Math.max(
    Math.min(current - siblingCount, total - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const siblingsEnd = Math.min(
    Math.max(current + siblingCount, boundaryCount + siblingCount * 2 + 2),
    total - boundaryCount - 1
  );

  const hasLeftSpill = siblingsStart > boundaryCount + 2;
  const hasRightSpill = siblingsEnd < total - boundaryCount - 1;

  if (!hasLeftSpill && !hasRightSpill) {
    return [...range(boundaryCount + 1, total - boundaryCount)];
  }

  if (hasLeftSpill && !hasRightSpill) {
    const leftRange = range(total - boundaryCount - siblingCount * 2 - 1, total - boundaryCount);
    return [...startPages, "...", ...leftRange];
  }

  if (!hasLeftSpill && hasRightSpill) {
    const rightRange = range(boundaryCount + 2, boundaryCount + siblingCount * 2 + 2);
    return [...startPages, ...rightRange, "...", ...endPages];
  }

  // Both spills
  const middleRange = range(siblingsStart, siblingsEnd);
  return [...startPages, "...", ...middleRange, "...", ...endPages];
}

function itemRange(current: number, pageSize: number, totalItems: number) {
  const from = (current - 1) * pageSize + 1;
  const to = Math.min(current * pageSize, totalItems);
  return { from, to };
}

/**
 * Accessible, responsive pagination component.
 *
 * Usage:
 *   <Pagination
 *     current={page}
 *     total={totalPages}
 *     onChange={(p) => setPage(p)}
 *     totalItems={248}
 *     pageSize={12}
 *   />
 */
export function Pagination({
  current,
  total,
  onChange,
  ariaLabel = "Phân trang",
  showCounter = true,
  compact = false,
  siblingCount = 1,
  boundaryCount = 1,
  totalItems,
  pageSize = 12,
  className,
  scrollToTop = true,
}: PaginationProps) {
  if (total <= 1) return null;

  const pages = buildPages({ current, total, siblingCount, boundaryCount });

  const handleChange = (page: number) => {
    if (page < 1 || page > total || page === current) return;
    if (scrollToTop && typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    onChange(page);
  };

  const btnBase =
    "inline-flex items-center justify-center rounded-xl font-bold transition-all duration-150";

  const btnActive =
    "bg-primary text-primary-foreground shadow-sm";

  const btnInactive =
    "bg-white border border-zinc-200 text-zinc-700 hover:border-primary hover:text-primary hover:shadow-sm";

  const btnDisabled =
    "opacity-30 cursor-not-allowed pointer-events-none";

  if (compact) {
    return (
      <div
        className={cn("flex items-center gap-2", className)}
        role="navigation"
        aria-label={ariaLabel}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleChange(current - 1)}
          disabled={current === 1}
          className="h-8 w-8 rounded-lg"
          aria-label="Trang trước"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <span className="text-xs font-semibold tabular-nums min-w-[3.5rem] text-center">
          {current} / {total}
        </span>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleChange(current + 1)}
          disabled={current === total}
          className="h-8 w-8 rounded-lg"
          aria-label="Trang sau"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn("flex flex-col items-center gap-3", className)}
      role="navigation"
      aria-label={ariaLabel}
    >
      {/* Counter */}
      {showCounter && (
        <p className="text-sm text-zinc-500">
          Trang{" "}
          <span className="font-bold text-zinc-800 tabular-nums">{current}</span>
          {" / "}
          <span className="font-bold text-zinc-800 tabular-nums">{total}</span>
          {totalItems != null && (
            <>
              {" · Hiển thị "}
              <span className="font-bold text-zinc-800 tabular-nums">
                {itemRange(current, pageSize, totalItems).from}–
                {itemRange(current, pageSize, totalItems).to}
              </span>
              {" trên "}
              <span className="font-bold text-zinc-800 tabular-nums">{totalItems}</span>
            </>
          )}
        </p>
      )}

      {/* Page buttons */}
      <div className="flex items-center gap-1 flex-wrap justify-center">
        {/* First */}
        <button
          onClick={() => handleChange(1)}
          disabled={current === 1}
          aria-label="Trang đầu tiên"
          className={cn(btnBase, "h-10 w-10", current === 1 ? btnDisabled : btnInactive)}
        >
          <ChevronsLeft className="h-4 w-4" />
        </button>

        {/* Prev */}
        <button
          onClick={() => handleChange(current - 1)}
          disabled={current === 1}
          aria-label="Trang trước"
          className={cn(btnBase, "h-10 w-10", current === 1 ? btnDisabled : btnInactive)}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Pages */}
        {pages.map((p, i) =>
          p === "..." ? (
            <span
              key={`dots-${i}`}
              className="h-10 w-10 inline-flex items-center justify-center text-zinc-400 select-none"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => handleChange(p as number)}
              aria-current={p === current ? "page" : undefined}
              aria-label={`Trang ${p}`}
              className={cn(
                btnBase,
                "h-10 min-w-10 px-3",
                p === current ? btnActive : btnInactive
              )}
            >
              {p}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => handleChange(current + 1)}
          disabled={current === total}
          aria-label="Trang sau"
          className={cn(btnBase, "h-10 w-10", current === total ? btnDisabled : btnInactive)}
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Last */}
        <button
          onClick={() => handleChange(total)}
          disabled={current === total}
          aria-label="Trang cuối cùng"
          className={cn(btnBase, "h-10 w-10", current === total ? btnDisabled : btnInactive)}
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
