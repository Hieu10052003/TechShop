"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Zap, PackageCheck, Package, Heart } from "lucide-react";
import { Stepper, PriceTag } from "@/components/shared";
import { cn, formatPrice } from "@/utils";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
  selected: boolean;
  onSelectChange: (id: string, selected: boolean) => void;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onMoveToWishlist?: (id: string) => void;
}

export function CartItem({
  item,
  selected,
  onSelectChange,
  onQuantityChange,
  onRemove,
  onMoveToWishlist,
}: CartItemProps) {
  const { product, quantity } = item;
  const itemTotal = product.price * quantity;
  const isLowStock = product.stock < 10;
  const isFastShipping = product.isFeatured || product.stock > 50;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 50, height: 0, marginTop: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "rounded-2xl bg-white border transition-colors overflow-hidden",
        selected ? "border-primary/40 shadow-sm" : "border-zinc-100 hover:border-zinc-200"
      )}
    >
      <div className="flex gap-3 md:gap-4 p-3 md:p-4">
        {/* Checkbox */}
        <label className="flex items-center pt-1 cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => onSelectChange(item.id, e.target.checked)}
            className="peer sr-only"
            aria-label={`Chọn ${product.name}`}
          />
          <span
            className={cn(
              "inline-flex h-5 w-5 items-center justify-center rounded-md border-2 transition-colors duration-200",
              selected
                ? "bg-primary border-primary"
                : "border-zinc-300 hover:border-zinc-400"
            )}
          >
            {selected && (
              <svg viewBox="0 0 12 12" className="h-3 w-3 text-primary-foreground" aria-hidden="true">
                <path
                  d="M2 6.5L4.5 9L10 3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            )}
          </span>
        </label>

        {/* Image */}
        <Link
          href={`/products/${product.slug}`}
          className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-2xl overflow-hidden bg-zinc-50 group"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 96px, 112px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
          {product.discount > 0 && (
            <div className="absolute top-1.5 left-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-md px-1.5 py-0.5 tabular-nums">
              -{product.discount}%
            </div>
          )}
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <Link
                href={`/brands/${product.brand.slug}`}
                className="text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-500 hover:text-zinc-900"
              >
                {product.brand.name}
              </Link>
              <Link
                href={`/products/${product.slug}`}
                className="block text-sm md:text-base font-bold text-zinc-900 hover:text-primary transition-colors line-clamp-2 leading-snug mt-0.5"
              >
                {product.name}
              </Link>

              {/* Variants */}
              <div className="mt-1.5 flex items-center gap-2 flex-wrap text-xs">
                {item.selectedVariants &&
                  Object.entries(item.selectedVariants).map(([key, value]) =>
                    value ? (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700"
                      >
                        {key}: <strong>{value}</strong>
                      </span>
                    ) : null
                  )}
              </div>

              {/* Stock & shipping pills */}
              <div className="mt-2 flex items-center gap-1.5 flex-wrap text-[11px]">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 font-bold",
                    isLowStock ? "text-amber-600" : "text-emerald-600"
                  )}
                >
                  <Package className="h-3 w-3" aria-hidden="true" />
                  {isLowStock ? `Chỉ còn ${product.stock}` : "Còn hàng"}
                </span>
                {isFastShipping && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                    <Zap className="h-3 w-3 fill-current" aria-hidden="true" /> Giao 2h
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 font-bold">
                  <PackageCheck className="h-3 w-3" aria-hidden="true" /> Miễn phí ship
                </span>
              </div>
            </div>

            {/* Remove */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.1 }}
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label="Xoá sản phẩm"
              className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-xl text-zinc-400 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>

          <div className="mt-auto pt-3 flex items-end justify-between gap-2 flex-wrap">
            {/* Price */}
            <div>
              <PriceTag
                price={product.price}
                originalPrice={product.discount > 0 ? product.originalPrice : undefined}
                discount={product.discount}
                size="md"
              />
            </div>

            {/* Quantity + line total */}
            <div className="flex items-center gap-3">
              <Stepper
                value={quantity}
                onChange={(q) => onQuantityChange(item.id, q)}
                min={1}
                max={product.stock}
                size="sm"
              />
              <span className="text-sm font-bold text-zinc-900 tabular-nums hidden md:inline">
                {formatPrice(itemTotal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Move to wishlist action */}
      {onMoveToWishlist && (
        <div className="border-t border-zinc-100 px-4 py-2 bg-zinc-50/40">
          <button
            type="button"
            onClick={() => onMoveToWishlist(item.id)}
            className="text-[11px] font-bold text-zinc-500 hover:text-primary transition-colors inline-flex items-center gap-1"
          >
            <Heart className="h-3.5 w-3.5" aria-hidden="true" /> Chuyển vào yêu thích
          </button>
        </div>
      )}
    </motion.div>
  );
}