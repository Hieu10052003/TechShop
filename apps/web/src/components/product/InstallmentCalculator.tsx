"use client";

import * as React from "react";
import { useMemo, useState } from "react";
import { Calculator, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export type CardProvider = "visa" | "mastercard" | "jcb" | "amex" | "all";

interface InstallmentCalculatorProps {
  productPrice: number;
  /** Providers and their terms (in months). Default: 3/6/9/12 */
  availableTerms?: number[];
  /** Card type. Default: "all" */
  cardProvider?: CardProvider;
  /** Compact: just show monthly payment. Default: false */
  compact?: boolean;
}

function formatVnd(v: number) {
  return new Intl.NumberFormat("vi-VN").format(v) + "đ";
}

const PROVIDER_INFO: Record<CardProvider, { label: string; color: string }> = {
  visa: { label: "Visa", color: "bg-blue-600" },
  mastercard: { label: "Mastercard", color: "bg-red-500" },
  jcb: { label: "JCB", color: "bg-emerald-600" },
  amex: { label: "American Express", color: "bg-sky-500" },
  all: { label: "Tất cả thẻ", color: "bg-zinc-700" },
};

/**
 * Installment calculator for 0% interest installment plans.
 *
 * Usage:
 *   <InstallmentCalculator productPrice={19990000} />
 *   <InstallmentCalculator productPrice={19990000} compact />
 */
export function InstallmentCalculator({
  productPrice,
  availableTerms = [3, 6, 9, 12],
  cardProvider = "all",
  compact = false,
}: InstallmentCalculatorProps) {
  const [open, setOpen] = useState(!compact);
  const [selectedTerm, setSelectedTerm] = useState(availableTerms[1] ?? 6);

  const monthlyPayment = useMemo(
    () => Math.round(productPrice / selectedTerm),
    [productPrice, selectedTerm]
  );

  const provider = PROVIDER_INFO[cardProvider];

  // Compact mode: just shows a line
  if (compact) {
    return (
      <div className="flex items-center gap-2 text-xs text-zinc-600">
        <Calculator className="h-3.5 w-3.5 text-primary" />
        <span>
          hoặc <span className="font-bold text-zinc-900">{formatVnd(monthlyPayment)}</span>
          /tháng × {selectedTerm} tháng (0%)
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-4 hover:bg-zinc-50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <Calculator className="h-4 w-4 text-primary" />
          </div>
          <div className="text-left">
            <p className="text-sm font-black text-zinc-900">Trả góp 0%</p>
            <p className="text-xs text-zinc-500">
              Từ <span className="font-bold text-zinc-900">{formatVnd(monthlyPayment)}</span>
              /tháng
            </p>
          </div>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-zinc-400 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 space-y-4 border-t border-zinc-100">
              {/* Card provider */}
              <div className="flex items-center gap-2 pt-3">
                <span
                  className={cn(
                    "h-5 w-9 rounded text-white text-[10px] font-black flex items-center justify-center",
                    provider.color
                  )}
                >
                  {provider.label.slice(0, 4).toUpperCase()}
                </span>
                <span className="text-xs text-zinc-500">
                  Áp dụng cho {provider.label}
                </span>
              </div>

              {/* Term selection */}
              <div>
                <p className="text-xs font-bold text-zinc-700 mb-2">Kỳ hạn trả góp</p>
                <div className="grid grid-cols-4 gap-2">
                  {availableTerms.map((term) => {
                    const payment = Math.round(productPrice / term);
                    return (
                      <button
                        key={term}
                        onClick={() => setSelectedTerm(term)}
                        aria-pressed={selectedTerm === term}
                        className={cn(
                          "py-2 px-2 rounded-xl border-2 text-center transition-colors",
                          selectedTerm === term
                            ? "border-primary bg-primary/5"
                            : "border-zinc-200 hover:border-zinc-300"
                        )}
                      >
                        <p
                          className={cn(
                            "text-sm font-black tabular-nums",
                            selectedTerm === term ? "text-primary" : "text-zinc-900"
                          )}
                        >
                          {term} tháng
                        </p>
                        <p className="text-[10px] text-zinc-500 tabular-nums">
                          {formatVnd(payment)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-600">Giá sản phẩm</span>
                  <span className="font-bold tabular-nums">{formatVnd(productPrice)}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-600">Trả trước</span>
                  <span className="font-bold tabular-nums text-emerald-600">0đ</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-600">Lãi suất</span>
                  <span className="font-bold text-emerald-600">0%</span>
                </div>
                <div className="h-px bg-primary/20 my-1.5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-zinc-900">Mỗi tháng</span>
                  <span className="text-base font-black text-primary tabular-nums">
                    {formatVnd(monthlyPayment)}
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-zinc-400 leading-relaxed">
                * Trả góp 0% áp dụng cho thẻ tín dụng. Điều kiện: hóa đơn ≥ 3 triệu đồng.
                Liên hệ cửa hàng hoặc gọi 1900.6868 để được tư vấn.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
