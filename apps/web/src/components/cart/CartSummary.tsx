"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PackageCheck, Tag, Stamp, ChevronRight, Gift } from "lucide-react";
import { formatPrice, cn } from "@/utils";
import { CouponInput } from "./CouponInput";

interface CartSummaryProps {
  subtotal: number;
  totalSavings: number;
  shippingFee: number;
  coupon: { code: string; discount: number; label: string } | null;
  onApplyCoupon: (coupon: { code: string; discount: number; label: string }) => void;
  onRemoveCoupon: () => void;
  onCheckout: () => void;
  isCheckingOut?: boolean;
  selectedCount: number;
}

export function CartSummary({
  subtotal,
  totalSavings,
  shippingFee,
  coupon,
  onApplyCoupon,
  onRemoveCoupon,
  onCheckout,
  isCheckingOut,
  selectedCount,
}: CartSummaryProps) {
  const couponDiscount = coupon?.discount ?? 0;
  const subtotalAfterCoupon = Math.max(0, subtotal - couponDiscount);
  const finalTotal = subtotalAfterCoupon + shippingFee;
  const freeShipThreshold = 500000;
  const progress = Math.min(100, (subtotal / freeShipThreshold) * 100);

  return (
    <div className="lg:sticky lg:top-32 space-y-4">
      {/* Coupon */}
      <CouponInput
        subtotal={subtotal}
        applied={coupon}
        onApply={onApplyCoupon}
        onRemove={onRemoveCoupon}
      />

      {/* Summary */}
      <div className="rounded-2xl bg-white border border-zinc-100 p-5 space-y-3">
        <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
          <Tag className="h-4 w-4" />
          Tổng đơn hàng
        </h3>

        <div className="space-y-2.5 py-3 border-y border-zinc-100">
          <Row label="Tạm tính" value={formatPrice(subtotal)} />
          {totalSavings > 0 && (
            <Row
              label="Tiết kiệm"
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
            label="Phí vận chuyển"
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

        <motion.button
          whileTap={{ scale: 0.98 }}
          whileHover={{ scale: 1.01 }}
          type="button"
          onClick={onCheckout}
          disabled={selectedCount === 0 || isCheckingOut}
          className={cn(
            "w-full h-14 rounded-2xl font-bold text-sm transition-all duration-300 inline-flex items-center justify-center gap-2",
            "bg-primary text-primary-foreground hover:bg-primary/90",
            "shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:shadow-none"
          )}
        >
          {isCheckingOut ? (
            "Đang xử lý..."
          ) : (
            <>
              Tiến hành thanh toán
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </motion.button>

        <Link
          href="/products"
          className="block text-center text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          ← Tiếp tục mua sắm
        </Link>
      </div>

      {/* Free shipping progress */}
      <div className="rounded-2xl bg-primary text-primary-foreground p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Gift className="h-4 w-4" />
          <span className="text-sm font-bold">
            {progress >= 100
              ? "Bạn được miễn phí ship"
              : `Mua thêm ${formatPrice(freeShipThreshold - subtotal)} để miễn phí ship`}
          </span>
        </div>
        <div className="h-2 rounded-full bg-white/20 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full bg-white rounded-full"
          />
        </div>
      </div>

      {/* Trust */}
      <div className="rounded-2xl bg-white border border-zinc-100 p-4 space-y-3">
        {[
          { icon: Stamp, label: "Thanh toán bảo mật chuẩn PCI DSS" },
          { icon: PackageCheck, label: "Giao hàng toàn quốc, đóng gói cẩn thận" },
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