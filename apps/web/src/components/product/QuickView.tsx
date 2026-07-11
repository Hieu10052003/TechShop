"use client";

import * as React from "react";
import { useState } from "react";
import { Eye, Heart, ShoppingCart, Star, X, Zap, Plus, Minus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/shared/PriceTag";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface QuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function formatVnd(v: number) {
  return new Intl.NumberFormat("vi-VN").format(v) + "đ";
}

/**
 * Quick-view modal for product cards.
 *
 * Usage:
 *   <QuickView
 *     product={selectedProduct}
 *     open={quickViewOpen}
 *     onOpenChange={setQuickViewOpen}
 *   />
 */
export function QuickView({ product, open, onOpenChange }: QuickViewProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) =>
    s.items.some((i) => i.product.id === product?.id)
  );

  // Reset state when product changes
  React.useEffect(() => {
    if (open) {
      setImageIndex(0);
      setQuantity(1);
    }
  }, [open, product?.id]);

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product);
    toast.cart.add(product.name);
    onOpenChange(false);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    toast.wishlist[isWishlisted ? "remove" : "add"](product.name);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden gap-0 sm:rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>Xem nhanh sản phẩm</DialogDescription>
        </DialogHeader>

        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-3 top-3 z-20 h-9 w-9 inline-flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-sm transition-colors"
          aria-label="Đóng"
        >
          <X className="h-4 w-4 text-zinc-700" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
          {/* Image gallery */}
          <div className="relative bg-zinc-50 flex flex-col">
            <div className="flex-1 flex items-center justify-center p-6 min-h-[300px] md:min-h-[400px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[imageIndex]}
                alt={product.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 p-3 justify-center flex-wrap">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImageIndex(i)}
                    aria-label={`Ảnh ${i + 1}`}
                    className={cn(
                      "h-14 w-14 rounded-lg border-2 overflow-hidden transition-colors",
                      imageIndex === i
                        ? "border-primary"
                        : "border-zinc-200 hover:border-zinc-300"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 flex flex-col gap-4 overflow-y-auto">
            {/* Brand + badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                {product.brand.name}
              </span>
              {product.isFlashSale && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-black uppercase">
                  <Zap className="h-2.5 w-2.5" />
                  Flash Sale
                </span>
              )}
              {product.isNew && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase">
                  Mới
                </span>
              )}
            </div>

            {/* Name */}
            <h2 className="text-lg md:text-xl font-black text-zinc-900 leading-tight">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-3.5 w-3.5",
                      i < Math.floor(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-zinc-200 text-zinc-200"
                    )}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-zinc-700 tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-zinc-500">
                ({product.reviewCount} đánh giá)
              </span>
            </div>

            {/* Price */}
            <PriceTag
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              size="lg"
            />

            {/* Description */}
            {product.description && (
              <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                {product.description}
              </p>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-zinc-700">Số lượng:</span>
              <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-9 w-9 inline-flex items-center justify-center hover:bg-zinc-50"
                  aria-label="Giảm"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-9 w-9 inline-flex items-center justify-center hover:bg-zinc-50"
                  aria-label="Tăng"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="text-xs text-zinc-500">
                {product.stock > 0 ? `Còn ${product.stock} sản phẩm` : "Hết hàng"}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-2">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 rounded-xl font-bold h-11"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Thêm vào giỏ
              </Button>
              <Button
                variant="outline"
                onClick={handleToggleWishlist}
                className="h-11 w-11 rounded-xl"
                aria-label="Yêu thích"
              >
                <Heart
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isWishlisted && "fill-red-500 text-red-500"
                  )}
                />
              </Button>
            </div>

            {/* View detail link */}
            <a
              href={`/products/${product.slug}`}
              className="text-center text-sm font-bold text-primary hover:underline mt-1"
            >
              Xem chi tiết sản phẩm →
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Quick-view trigger button (eye icon) — used inside product cards.
 */
export function QuickViewTrigger({
  onClick,
  className,
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        "inline-flex items-center justify-center h-9 w-9 rounded-full",
        "bg-white/95 backdrop-blur-sm text-zinc-700 shadow-sm",
        "hover:bg-white hover:text-primary transition-colors",
        "border border-zinc-200",
        className
      )}
      aria-label="Xem nhanh"
    >
      <Eye className="h-4 w-4" />
    </button>
  );
}
