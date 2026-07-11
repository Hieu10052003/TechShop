"use client";

import * as React from "react";
import { CreditCard } from "lucide-react";
import { cn } from "@/utils";

interface InstallmentBadgeProps {
  /** "Trả góp 0%" / "Trả góp 0đ" */
  text?: string;
  className?: string;
}

/**
 * Badge trả góp — góc phải trên card.
 * Màu xanh dương, icon credit-card + text.
 */
export function InstallmentBadge({
  text = "Trả góp 0%",
  className,
}: InstallmentBadgeProps) {
  return (
    <div
      className={cn(
        "absolute top-0 right-0 z-20",
        "inline-flex items-center gap-1",
        "bg-blue-500 text-white",
        "px-2.5 py-1 rounded-tr-2xl rounded-bl-xl",
        "shadow-md shadow-blue-500/30",
        className
      )}
      aria-label={text}
    >
      <CreditCard className="h-3 w-3" aria-hidden="true" />
      <span className="text-[11px] font-black tracking-tight uppercase leading-none">
        {text}
      </span>
    </div>
  );
}