"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, Tag, PackageCheck } from "lucide-react";
import { formatPrice, cn } from "@/utils";
import type { Product } from "@/types";
import { SHIPPING_METHODS } from "./CheckoutForm";

interface OrderReviewProps {
  items: Array<{ product: Product; quantity: number }>;
  subtotal: number;
  totalSavings: number;
  coupon: { code: string; discount: number; label: string } | null;
  shippingMethod: "standard" | "express" | "same-day";
  isPlacingOrder: boolean;
  onPlaceOrder: () => void;
  canPlaceOrder: boolean;
}

export function OrderReview({
  items,
  subtotal,
  totalSavings,
  coupon,
  shippingMethod,
  isPlacingOrder,
  onPlaceOrder,
  canPlaceOrder,
}: OrderReviewProps) {
  const shippingMethodDef = SHIPPING_METHODS.find((m) => m.id === shippingMethod) ?? SHIPPING_METHODS[0];
  const shippingFee = shippingMethodDef.price;
  const couponDiscount = coupon?.discount ?? 0;
  const finalTotal = Math.max(0, subtotal - couponDiscount) + shippingFee;

  return (
    <div className="lg:sticky lg:top-32 space-y-4">
      {/* Summary */}
      <div className="rounded-2xl bg-white border border-zinc-100 p-5 space-y-3">
        <h3 className="text-sm font-black text-zinc-900 tracking-tight flex items-center gap-2">
          <Tag className="h-4 w-4 text-primary" aria-hidden="true" />
          Đơn hàng của bạn
        </h3>

        {/* Items list */}
        <ul className="space-y-2 max-h-64 overflow-y-auto -mx-1 px-1">
          {items.map((it) => {
            const itemTotal = it.product.price * it.quantity;
            return (
              <li key={it.product.id} className="flex items-center gap-2.5">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-50 shrink-0">
                  <Image
                    src={it.product.images[0]}
                    alt={it.product.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                    unoptimized
                  />
                  <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-900 text-white text-[10px] font-bold px-1 tabular-nums">
                    {it.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-zinc-900 line-clamp-1">
                    {it.product.name}
                  </p>
                  <p className="text-[11px] text-zinc-500 tabular-nums">
                    {formatPrice(it.product.price)} × {it.quantity}
                  </p>
                </div>
                <span className="text-xs font-bold text-zinc-900 tabular-nums shrink-0">
                  {formatPrice(itemTotal)}
                </span>
              </li>
            );
          })}
        </ul>

        {/* Totals */}
        <div className="space-y-2.5 py-3 border-y border-zinc-100">
          <Row label={`Tạm tính (${items.length} sp)`} value={formatPrice(subtotal)} />
          {totalSavings > 0 && (
            <Row
              label="Tiết kiệm giá gốc"
              value={`-${formatPrice(totalSavings)}`}
              valueClassName="text-emerald-600"
            />
          )}
          {coupon && (
            <Row
              label={`Mã ${coupon.code}`}
              value={`-${formatPrice(couponDiscount)}`}
              valueClassName="text-emerald-600"
            />
          )}
          <Row
            label={`Vận chuyển (${shippingMethodDef.label})`}
            value={shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}
            valueClassName={shippingFee === 0 ? "text-emerald-600" : undefined}
          />
        </div>

        <div className="flex items-end justify-between pt-1">
          <div>
            <div className="text-sm text-zinc-500">Tổng thanh toán</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Đã bao gồm VAT</div>
          </div>
          <motion.div
            key={finalTotal}
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-3xl font-black text-primary tabular-nums leading-none tracking-tight"
          >
            {formatPrice(finalTotal)}
          </motion.div>
        </div>

        {/* Place order CTA */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          whileHover={{ scale: canPlaceOrder ? 1.01 : 1 }}
          type="button"
          onClick={onPlaceOrder}
          disabled={!canPlaceOrder || isPlacingOrder}
          className={cn(
            "w-full h-14 rounded-2xl font-bold text-sm transition-colors inline-flex items-center justify-center gap-2",
            "bg-primary text-primary-foreground hover:bg-primary/90",
            "shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:shadow-none"
          )}
        >
          {isPlacingOrder ? (
            <>
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Đang xử lý...
            </>
          ) : (
            <>
              Đặt hàng
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </motion.button>

        <Link
          href="/cart"
          className="block text-center text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          ← Quay lại giỏ hàng
        </Link>
      </div>

      {/* Trust badges */}
      <div className="rounded-2xl bg-white border border-zinc-100 p-4 space-y-3">
        {[
          { icon: ShieldCheck, label: "Thông tin được mã hoá SSL 256-bit" },
          { icon: PackageCheck, label: "Đổi trả miễn phí trong 30 ngày" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-xs">
            <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <span className="font-bold text-zinc-700">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-zinc-500">{label}</span>
      <span className={cn("font-bold tabular-nums text-zinc-900", valueClassName)}>
        {value}
      </span>
    </div>
  );
}
