"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface ShopLogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "dark";
}

/**
 * TechShop Logo - Premium design
 *
 * Design concept:
 * - Bold geometric icon với gradient + light burst + glow ring
 * - Strong typography: "Tech" (solid) + "Shop" (gradient text)
 * - Hỗ trợ cả light mode và dark mode (variant="dark")
 */
export function ShopLogo({
  className,
  showSubtitle = true,
  size = "md",
  variant = "default",
}: ShopLogoProps) {
  const sizes = {
    sm: { icon: "w-9 h-9", text: "text-lg", sub: "text-[9px]", iconText: "text-lg" },
    md: { icon: "w-11 h-11", text: "text-2xl", sub: "text-[10px]", iconText: "text-xl" },
    lg: { icon: "w-14 h-14", text: "text-3xl", sub: "text-xs", iconText: "text-2xl" },
  };

  const s = sizes[size];

  const textColor = variant === "dark" ? "text-white" : "text-foreground";
  const subColor = variant === "dark" ? "text-zinc-400" : "text-muted-foreground";

  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3 shrink-0", className)}
      aria-label="Trang chủ TechShop"
    >
      {/* Premium Icon - Layered with glow */}
      <div className={cn("relative", s.icon)}>
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-xl bg-primary opacity-70 blur-md group-hover:opacity-95 group-hover:blur-lg transition-all" aria-hidden="true" />

        {/* Main shape */}
        <div className="relative w-full h-full rounded-xl bg-primary shadow-lg shadow-primary/30 flex items-center justify-center overflow-hidden">
          {/* Inner shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent" aria-hidden="true" />

          {/* Light burst dot */}
          <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-yellow-300 rounded-full shadow-[0_0_8px_rgba(253,224,71,0.9)] animate-pulse" aria-hidden="true" />

          {/* T letter - bold geometric */}
          <svg
            viewBox="0 0 24 24"
            className={cn("relative z-10 text-white drop-shadow-md", s.iconText)}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 5h18v3h-7.5v11h-3V8H3V5z" />
          </svg>
        </div>

        {/* Corner spark - notification dot */}
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-yellow-400 ring-2 ring-background shadow-md" aria-hidden="true" />
      </div>

      {/* Typography */}
      {showSubtitle && (
        <div className="hidden sm:flex flex-col leading-none">
          <div className="flex items-baseline gap-0.5">
            <span className={cn("font-black tracking-tight", s.text, textColor)}>
              Tech
            </span>
            <span
              className={cn(
                "font-black tracking-tight text-primary",
                s.text
              )}
            >
              Shop
            </span>
          </div>
          <span
            className={cn(
              "mt-1 font-bold uppercase tracking-[0.15em]",
              s.sub,
              subColor
            )}
          >
            Công nghệ đỉnh cao
          </span>
        </div>
      )}
    </Link>
  );
}