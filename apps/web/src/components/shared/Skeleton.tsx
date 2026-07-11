"use client";

import * as React from "react";
import { cn } from "@/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rectangle" | "circle" | "text";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  variant = "rectangle",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-zinc-200 dark:bg-zinc-800",
        variant === "circle" && "rounded-full",
        variant === "rectangle" && "rounded-2xl",
        variant === "text" && "rounded h-4",
        className
      )}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white dark:bg-zinc-900 overflow-hidden">
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="p-3 space-y-2">
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="60%" />
      </div>
    </div>
  );
}

export function CartItemSkeleton() {
  return (
    <div className="flex gap-4 p-4 rounded-2xl border border-zinc-200 bg-white dark:bg-zinc-900">
      <Skeleton variant="rectangle" width={96} height={96} className="shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" width="30%" />
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
  );
}