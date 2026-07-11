"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Zap, Check, CreditCard, Wallet } from "lucide-react";
import { Stepper } from "@/components/shared";
import { cn, formatPrice } from "@/utils";
import type { Product } from "@/types";

interface ProductActionsProps {
  product: Product;
  price: number;
  originalPrice: number;
  quantity: number;
  maxQuantity: number;
  onQuantityChange: (qty: number) => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

export function ProductActions({
  product,
  price,
  originalPrice,
  quantity,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
}: ProductActionsProps) {
  const [added, setAdded] = React.useState(false);

  const handleAdd = () => {
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const stock = Math.min(product.stock, 99);
  const totalSavings = originalPrice > price ? (originalPrice - price) * quantity : 0;

  return (
    <div className="space-y-4">
      {/* Quantity + Stock row */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-zinc-900">Số lượng</h3>
          <span className="text-xs text-zinc-500 flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1 font-bold",
                product.stock > 0 ? "text-emerald-600" : "text-red-500"
              )}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  product.stock > 0
                    ? "bg-emerald-500 animate-pulse"
                    : "bg-red-500"
                )}
              />
              {product.stock > 0 ? `Còn hàng (${product.stock})` : "Hết hàng"}
            </span>
          </span>
        </div>
        <Stepper
          value={quantity}
          onChange={onQuantityChange}
          min={1}
          max={stock}
        />
      </div>

      {/* Total price summary — gradient hero card */}
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/85 p-5 text-primary-foreground shadow-xl shadow-primary/25 ring-1 ring-primary/20"
      >
        {/* Decorative bg */}
        <div
          className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-white/5 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-4">
          <div>
            <div className="text-xs opacity-80 font-medium uppercase tracking-wider">
              Tổng thanh toán
            </div>
            <div className="text-2xl md:text-3xl font-black tabular-nums mt-1 tracking-tight">
              {formatPrice(price * quantity)}
            </div>
            {quantity > 1 && (
              <div className="text-xs opacity-75 mt-0.5 tabular-nums">
                {formatPrice(price)} × {quantity}
              </div>
            )}
          </div>
          {totalSavings > 0 && (
            <div className="text-right">
              <div className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider">
                Tiết kiệm
              </div>
              <div className="text-base md:text-lg font-black tabular-nums mt-1.5">
                {formatPrice(totalSavings)}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Action buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <motion.button
          type="button"
          onClick={handleAdd}
          disabled={product.stock === 0}
          whileHover={{ scale: product.stock > 0 ? 1.01 : 1 }}
          whileTap={{ scale: product.stock > 0 ? 0.98 : 1 }}
          className="h-14 rounded-2xl border-2 border-primary bg-white text-primary hover:bg-primary hover:text-primary-foreground font-bold text-sm transition-all inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-lg hover:shadow-primary/25"
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span
                key="added"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2"
              >
                <Check className="h-5 w-5" /> Đã thêm vào giỏ
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2"
              >
                <ShoppingCart className="h-5 w-5" /> Thêm vào giỏ
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.button
          type="button"
          onClick={onBuyNow}
          disabled={product.stock === 0}
          whileHover={{ scale: product.stock > 0 ? 1.01 : 1 }}
          whileTap={{ scale: product.stock > 0 ? 0.98 : 1 }}
          className="relative h-14 rounded-2xl bg-gradient-to-r from-primary to-primary/85 text-primary-foreground font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-shadow overflow-hidden group"
        >
          {/* Shine sweep */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <Zap className="h-5 w-5 fill-current relative" />
          <span className="relative">Mua ngay</span>
        </motion.button>
      </div>

      {/* Tertiary CTAs — icons + text */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-zinc-50 hover:bg-zinc-100 ring-1 ring-zinc-200/60 hover:ring-primary/30 text-xs font-semibold text-zinc-700 hover:text-primary transition-all"
        >
          <Wallet className="h-3.5 w-3.5" />
          Mua trước trả sau
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-zinc-50 hover:bg-zinc-100 ring-1 ring-zinc-200/60 hover:ring-primary/30 text-xs font-semibold text-zinc-700 hover:text-primary transition-all"
        >
          <CreditCard className="h-3.5 w-3.5" />
          Trả góp qua thẻ
        </button>
      </div>
    </div>
  );
}