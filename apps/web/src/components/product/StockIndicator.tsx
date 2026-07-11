"use client";

import { CheckCircle2, AlertTriangle, XCircle, Package } from "lucide-react";
import { cn } from "@/lib/utils";

interface StockIndicatorProps {
  stock: number;
  /** Threshold for "low stock" warning. Default: 5 */
  lowStockThreshold?: number;
  /** Show exact number. Default: true */
  showCount?: boolean;
  /** Size. Default: "md" */
  size?: "sm" | "md" | "lg";
  className?: string;
}

type StockState = "in-stock" | "low-stock" | "out-of-stock";

const sizeMap = {
  sm: { text: "text-xs", icon: "h-3.5 w-3.5", padding: "px-2 py-0.5" },
  md: { text: "text-sm", icon: "h-4 w-4", padding: "px-2.5 py-1" },
  lg: { text: "text-base", icon: "h-5 w-5", padding: "px-3 py-1.5" },
} as const;

const stateMap: Record<
  StockState,
  {
    label: string;
    description: (stock: number) => string;
    icon: React.ElementType;
    classes: string;
  }
> = {
  "in-stock": {
    label: "Còn hàng",
    description: (s) => (s > 50 ? `Còn hàng (${s > 999 ? `${Math.floor(s / 10) * 10}+` : s})` : `Còn ${s} sản phẩm`),
    icon: CheckCircle2,
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  "low-stock": {
    label: "Sắp hết",
    description: (s) => `Chỉ còn ${s} sản phẩm`,
    icon: AlertTriangle,
    classes: "bg-amber-50 text-amber-700 border-amber-200",
  },
  "out-of-stock": {
    label: "Hết hàng",
    description: () => "Sản phẩm tạm hết hàng",
    icon: XCircle,
    classes: "bg-red-50 text-red-700 border-red-200",
  },
};

/**
 * Stock availability indicator.
 *
 * Usage:
 *   <StockIndicator stock={product.stock} />
 *   <StockIndicator stock={0} />
 *   <StockIndicator stock={3} showCount={false} />
 */
export function StockIndicator({
  stock,
  lowStockThreshold = 5,
  showCount = true,
  size = "md",
  className,
}: StockIndicatorProps) {
  const state: StockState =
    stock === 0
      ? "out-of-stock"
      : stock <= lowStockThreshold
        ? "low-stock"
        : "in-stock";

  const config = stateMap[state];
  const Icon = config.icon;
  const sz = sizeMap[size];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-bold",
        sz.text,
        sz.padding,
        config.classes,
        className
      )}
      role="status"
      aria-label={config.description(stock)}
    >
      <Icon className={sz.icon} aria-hidden="true" />
      {showCount ? config.description(stock) : config.label}
    </div>
  );
}

/**
 * Inline low-stock counter that pulses to draw attention.
 */
export function LowStockPulse({ stock, threshold = 5 }: { stock: number; threshold?: number }) {
  if (stock > threshold || stock === 0) return null;

  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
      </span>
      Chỉ còn {stock}
    </span>
  );
}
