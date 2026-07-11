"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, Check, X, ChevronDown } from "lucide-react";
import { useCoupons, useValidateCoupon } from "@/hooks/useProducts";
import { cn, formatPrice } from "@/utils";

interface CouponInputProps {
  subtotal: number;
  applied: { code: string; discount: number; label: string } | null;
  onApply: (coupon: { code: string; discount: number; label: string }) => void;
  onRemove: () => void;
}

type Coupon = {
  id: string;
  code: string;
  label: string;
  discount: number;
};

export function CouponInput({ subtotal, applied, onApply, onRemove }: CouponInputProps) {
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [showList, setShowList] = React.useState(false);

  const { data: coupons = [] } = useCoupons();
  const validate = useValidateCoupon();

  const handleApply = async (codeToApply?: string) => {
    const target = (codeToApply ?? code).trim().toUpperCase();
    if (!target) {
      setError("Vui lòng nhập mã giảm giá");
      return;
    }
    setError(null);
    try {
      const result = await validate.mutateAsync({ code: target, subtotal });
      if (!result.valid) {
        setError("Mã không hợp lệ hoặc đã hết hạn");
        return;
      }
      const matched = (coupons as Coupon[]).find((c) => c.code === target);
      onApply({
        code: target,
        discount: result.discount,
        label: matched?.label ?? target,
      });
      setCode("");
      setShowList(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Mã không hợp lệ");
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-zinc-100 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Tag className="h-4 w-4 text-zinc-900" />
        <h3 className="text-sm font-bold text-zinc-900">Mã giảm giá</h3>
      </div>

      <AnimatePresence mode="wait">
        {applied ? (
          <motion.div
            key="applied"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-3"
          >
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 text-white shrink-0">
              <Check className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-emerald-700">
                {applied.code}
              </div>
              <div className="text-xs text-emerald-600 truncate">
                {applied.label} · Giảm {formatPrice(applied.discount)}
              </div>
            </div>
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-700 hover:bg-emerald-100 transition-colors"
              aria-label="Bỏ mã"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  setError(null);
                }}
                placeholder="Nhập mã giảm giá"
                className="flex-1 h-11 px-4 rounded-xl border border-zinc-200 text-sm font-bold uppercase tracking-wide focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all"
                aria-label="Mã giảm giá"
              />
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => handleApply()}
                disabled={validate.isPending}
                className="px-5 h-11 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold transition-colors disabled:opacity-50"
              >
                {validate.isPending ? "Đang áp dụng..." : "Áp dụng"}
              </motion.button>
            </div>
            {error && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <X className="h-3 w-3" /> {error}
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowList((v) => !v)}
              className="text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors inline-flex items-center gap-1"
            >
              Xem mã khả dụng ({coupons.length})
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform",
                  showList && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence>
              {showList && coupons.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  {(coupons as Coupon[]).map((c) => (
                    <CouponChip key={c.id} coupon={c} onApply={() => handleApply(c.code)} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CouponChip({ coupon, onApply }: { coupon: Coupon; onApply: () => void }) {
  return (
    <button
      type="button"
      onClick={onApply}
      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-dashed border-zinc-200 hover:border-zinc-300 transition-all group"
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-white border border-zinc-200 text-zinc-900">
          {coupon.code}
        </span>
        <span className="text-xs text-zinc-500 truncate">{coupon.label}</span>
      </div>
      <span className="text-xs font-bold text-primary group-hover:underline shrink-0">
        Áp dụng →
      </span>
    </button>
  );
}
