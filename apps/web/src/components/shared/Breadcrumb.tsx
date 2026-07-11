"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  /** Display text */
  label: string;
  /** URL path — omit for the current (active) crumb */
  href?: string;
  /** Force this item to render as plain text even if href is provided */
  plain?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Additional className merged onto the nav element */
  className?: string;
  /** Icon for the separator. Default: ChevronRight */
  separator?: React.ReactNode;
  /** Size variant. Default "sm" = text-xs. "md" = text-sm */
  size?: "sm" | "md";
}

/**
 * Accessible breadcrumb nav — renders Home icon for the first "/" link.
 *
 * Usage:
 *   <Breadcrumb
 *     items={[
 *       { label: "Trang chủ", href: "/" },
 *       { label: "Điện thoại", href: "/categories/dien-thoai" },
 *       { label: "iPhone 17 Pro" },
 *     ]}
 *   />
 */
export function Breadcrumb({
  items,
  className,
  separator,
  size = "sm",
}: BreadcrumbProps) {
  const Sep = separator ?? <ChevronRight className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex flex-wrap items-center gap-1 text-zinc-500",
        size === "sm" ? "text-xs" : "text-sm",
        className
      )}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const isFirst = index === 0;

        return (
          <span key={index} className="flex items-center gap-1">
            {/* First item: show Home icon if linking to "/" */}
            {isFirst && item.href === "/" && (
              <Link
                href="/"
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Home className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
                <span>{item.label}</span>
              </Link>
            )}

            {/* Subsequent items */}
            {!isFirst && (
              <span className="flex items-center gap-1">
                <span className="text-zinc-300 select-none" aria-hidden="true">
                  {Sep}
                </span>
                {item.href && !item.plain ? (
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      isLast ? "text-zinc-700 font-semibold" : "text-zinc-600",
                      !isLast && "hover:text-primary transition-colors",
                      isLast && "[&_a]:text-zinc-700 [&_a]:font-semibold"
                    )}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
