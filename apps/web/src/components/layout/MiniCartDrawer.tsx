"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Tag,
  Truck,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore, useAuthStore } from "@/store";
import { formatPrice, cn } from "@/utils";
import { MOCK_PRODUCTS } from "@/data/products";

interface MiniCartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MiniCartDrawer({ open, onClose }: MiniCartDrawerProps) {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const isAuth = useAuthStore((s) => s.isAuthenticated);

  // Filter out corrupted items (product undefined)
  const validItems = items.filter((i) => i?.product != null);

  // Suggestion: 4 sản phẩm không có trong giỏ
  const suggestions = React.useMemo(() => {
    const inCartIds = new Set(validItems.map((i) => i.product.id));
    return MOCK_PRODUCTS.filter((p) => !inCartIds.has(p.id)).slice(0, 4);
  }, [validItems]);

  const subtotal = validItems.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0
  );
  const freeShipThreshold = 500000;
  const remainingForFreeShip = Math.max(0, freeShipThreshold - subtotal);
  const freeShipProgress = Math.min(100, (subtotal / freeShipThreshold) * 100);

  // Close on Escape
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (!open) return;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-[101] w-full sm:w-[420px] bg-white shadow-2xl flex flex-col"
            role="dialog"
            aria-label="Giỏ hàng"
          >
            {/* Header */}
            <div className="shrink-0 px-5 py-4 border-b border-zinc-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <h2 className="text-base font-black text-zinc-900">
                  Giỏ hàng{" "}
                  <span className="text-zinc-500 font-bold">
                    ({items.length})
                  </span>
                </h2>
              </div>
              <button
                onClick={onClose}
                className="h-9 w-9 rounded-full inline-flex items-center justify-center hover:bg-zinc-100 transition-colors"
                aria-label="Đóng giỏ hàng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free-ship progress */}
            {validItems.length > 0 && (
              <div className="shrink-0 px-5 py-3 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-zinc-100">
                {remainingForFreeShip > 0 ? (
                  <>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                      <Truck className="h-3.5 w-3.5" />
                      <span>
                        Mua thêm{" "}
                        <strong className="text-emerald-900">
                          {formatPrice(remainingForFreeShip)}
                        </strong>{" "}
                        để được FREE SHIP
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-emerald-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${freeShipProgress}%` }}
                        transition={{ duration: 0.4 }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <Gift className="h-3.5 w-3.5" />
                    Chúc mừng! Bạn được FREE SHIP 🎉
                  </div>
                )}
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto">
              {validItems.length === 0 ? (
                <EmptyState onClose={onClose} />
              ) : (
                <div className="divide-y divide-zinc-100">
                  {validItems.map((item) => (
                    <CartLine
                      key={item.id}
                      id={item.id}
                      productId={item.product?.id ?? ""}
                      slug={item.product?.slug ?? ""}
                      name={item.product?.name ?? "Sản phẩm"}
                      image={item.product?.images?.[0] ?? ""}
                      price={item.product?.price ?? 0}
                      quantity={item.quantity}
                      stock={item.product?.stock ?? 0}
                      onUpdate={updateQty}
                      onRemove={removeItem}
                    />
                  ))}
                </div>
              )}

              {/* Suggestions */}
              {items.length > 0 && suggestions.length > 0 && (
                <div className="border-t border-zinc-100 px-5 py-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-3 flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" />
                    Có thể bạn cũng thích
                  </h3>
                  <div className="space-y-2">
                    {suggestions.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-50 transition-colors"
                      >
                        <div className="relative h-12 w-12 rounded-lg bg-zinc-50 overflow-hidden shrink-0">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            sizes="48px"
                            className="object-contain p-1"
                            unoptimized
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-zinc-900 line-clamp-1 group-hover:text-primary transition-colors">
                            {p.name}
                          </p>
                          <p className="text-xs font-black text-rose-600 tabular-nums mt-0.5">
                            {formatPrice(p.price)}
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-primary" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="shrink-0 px-5 py-4 border-t border-zinc-100 bg-white">
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-600">Tạm tính</span>
                    <span className="font-bold tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-600">Phí ship</span>
                    <span className="text-xs font-bold text-zinc-500">
                      Tính ở bước sau
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-2 border-t border-zinc-100">
                    <span className="text-sm font-black">Tổng</span>
                    <span className="text-xl font-black text-rose-600 tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    asChild
                    size="lg"
                    className="w-full rounded-xl font-bold"
                  >
                    <Link href="/checkout" onClick={onClose}>
                      Thanh toán ngay
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full rounded-xl"
                    onClick={onClose}
                  >
                    <Link href="/cart">Xem chi tiết giỏ hàng</Link>
                  </Button>
                </div>

                {!isAuth && (
                  <p className="text-[11px] text-zinc-500 text-center mt-3">
                    <Link
                      href="/auth/login"
                      onClick={onClose}
                      className="text-primary font-bold hover:underline"
                    >
                      Đăng nhập
                    </Link>{" "}
                    để tích điểm và nhận ưu đãi
                  </p>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="px-5 py-12 text-center">
      <div className="inline-flex h-16 w-16 rounded-full bg-zinc-100 items-center justify-center mb-4">
        <ShoppingBag className="h-7 w-7 text-zinc-400" />
      </div>
      <p className="text-base font-black text-zinc-900">Giỏ hàng trống</p>
      <p className="text-sm text-zinc-500 mt-1">
        Hãy khám phá các sản phẩm hấp dẫn nhé!
      </p>
      <Button
        asChild
        className="mt-5 rounded-xl"
        onClick={onClose}
      >
        <Link href="/products">
          Khám phá sản phẩm
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}

function CartLine({
  id,
  productId,
  slug,
  name,
  image,
  price,
  quantity,
  stock,
  onUpdate,
  onRemove,
}: {
  id: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
  onUpdate: (id: string, q: number) => void;
  onRemove: (id: string) => void;
}) {
  const lineTotal = price * quantity;

  return (
    <div className="px-5 py-3 flex gap-3 group">
      <Link
        href={`/products/${slug}`}
        className="relative h-20 w-20 rounded-lg bg-zinc-50 overflow-hidden shrink-0"
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="80px"
          className="object-contain p-2"
          unoptimized
        />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/products/${slug}`}>
          <h3 className="text-sm font-bold text-zinc-900 line-clamp-2 leading-tight hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>
        <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
          {formatPrice(price)}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center bg-zinc-100 rounded-lg overflow-hidden">
            <button
              onClick={() => onUpdate(id, Math.max(1, quantity - 1))}
              className="h-7 w-7 inline-flex items-center justify-center hover:bg-zinc-200 transition-colors disabled:opacity-50"
              disabled={quantity <= 1}
              aria-label="Giảm"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-xs font-black tabular-nums">
              {quantity}
            </span>
            <button
              onClick={() => onUpdate(id, Math.min(stock, quantity + 1))}
              className="h-7 w-7 inline-flex items-center justify-center hover:bg-zinc-200 transition-colors disabled:opacity-50"
              disabled={quantity >= stock}
              aria-label="Tăng"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <p className="text-sm font-black text-rose-600 tabular-nums">
            {formatPrice(lineTotal)}
          </p>
        </div>
      </div>

      <button
        onClick={() => onRemove(id)}
        className="h-7 w-7 rounded-md inline-flex items-center justify-center text-zinc-400 hover:text-rose-500 hover:bg-rose-50 transition-colors self-start"
        aria-label={`Xoá ${name}`}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}