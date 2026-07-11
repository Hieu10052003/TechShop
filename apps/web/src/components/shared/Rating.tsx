"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/utils";

interface RatingProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  showCount?: boolean;
  count?: number;
  className?: string;
}

const sizeMap = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function Rating({
  value,
  max = 5,
  size = "sm",
  showValue,
  showCount,
  count,
  className,
}: RatingProps) {
  const full = Math.floor(value);
  const partial = value - full;
  return (
    <div className={cn("inline-flex items-center gap-1", className)}>
      <div className="flex items-center">
        {Array.from({ length: max }).map((_, i) => {
          const fillRatio = Math.min(1, Math.max(0, value - i));
          return (
            <span key={i} className="relative inline-flex">
              <Star className={cn(sizeMap[size], "text-zinc-200 dark:text-zinc-700")} />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillRatio * 100}%` }}
              >
                <Star className={cn(sizeMap[size], "fill-yellow-400 text-yellow-400")} />
              </span>
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-bold text-foreground">{value.toFixed(1)}</span>
      )}
      {showCount && count !== undefined && (
        <span className="text-xs text-muted-foreground">({count.toLocaleString("vi-VN")})</span>
      )}
    </div>
  );
}