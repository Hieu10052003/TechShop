"use client";

import * as React from "react";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useWishlistStore } from "@/store";
import type { Product } from "@/types";
import { cn } from "@/utils";

interface WishlistButtonProps {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const sizeConfig = {
  sm: { btn: "h-8 w-8", icon: "h-3.5 w-3.5" },
  md: { btn: "h-10 w-10", icon: "h-4 w-4" },
  lg: { btn: "h-12 w-12", icon: "h-5 w-5" },
};

export function WishlistButton({
  product,
  className,
  size = "md",
  showLabel,
}: WishlistButtonProps) {
  const items = useWishlistStore((s) => s.items);
  const addItem = useWishlistStore((s) => s.addItem);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const isActive = items.some((i) => i.id === product.id);
  const cfg = sizeConfig[size];

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isActive) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
  };

  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.05 }}
      type="button"
      onClick={toggle}
      aria-label={isActive ? "Bỏ yêu thích" : "Thêm yêu thích"}
      aria-pressed={isActive}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-2xl transition-all duration-300",
        isActive
          ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
          : "bg-white text-zinc-500 border border-zinc-200 hover:border-red-300 hover:text-red-500 shadow-sm",
        cfg.btn,
        showLabel && "px-4 w-auto",
        className
      )}
    >
      <Heart
        className={cn(
          cfg.icon,
          "transition-all",
          isActive && "fill-current scale-110"
        )}
      />
      {showLabel && (
        <span className="text-xs font-bold">
          {isActive ? "Đã thích" : "Yêu thích"}
        </span>
      )}
    </motion.button>
  );
}