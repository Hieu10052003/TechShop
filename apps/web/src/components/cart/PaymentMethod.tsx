"use client";

import { motion } from "framer-motion";
import { Check, CreditCard, Smartphone, Banknote, Building2, Wallet } from "lucide-react";
import { cn } from "@/utils";

export type PaymentMethodType = "cod" | "vnpay" | "momo" | "zalopay" | "bank" | "card";

interface PaymentMethodProps {
  selected: PaymentMethodType;
  onChange: (method: PaymentMethodType) => void;
}

const PAYMENT_METHODS = [
  {
    id: "cod" as const,
    label: "Tiền mặt khi nhận hàng",
    description: "Thanh toán trực tiếp cho shipper",
    icon: Banknote,
    badge: "Phổ biến",
  },
  {
    id: "vnpay" as const,
    label: "VNPay",
    description: "Hỗ trợ thẻ ATM nội địa, Internet Banking",
    icon: Smartphone,
  },
  {
    id: "momo" as const,
    label: "Ví MoMo",
    description: "Thanh toán qua ví điện tử MoMo",
    icon: Wallet,
  },
  {
    id: "zalopay" as const,
    label: "ZaloPay",
    description: "Thanh toán qua ví ZaloPay",
    icon: Wallet,
  },
  {
    id: "card" as const,
    label: "Thẻ quốc tế Visa / Mastercard",
    description: "Hỗ trợ 3D Secure",
    icon: CreditCard,
  },
  {
    id: "bank" as const,
    label: "Chuyển khoản ngân hàng",
    description: "Quét QR hoặc nhập thông tin thủ công",
    icon: Building2,
  },
];

export function PaymentMethod({ selected, onChange }: PaymentMethodProps) {
  return (
    <div className="rounded-2xl bg-white border border-zinc-100 p-5">
      <div className="mb-4">
        <h2 className="text-base font-black text-zinc-900 tracking-tight">
          Phương thức thanh toán
        </h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          Mọi giao dịch đều được bảo mật chuẩn PCI DSS
        </p>
      </div>

      <div className="space-y-2">
        {PAYMENT_METHODS.map((method) => {
          const Icon = method.icon;
          const isActive = selected === method.id;
          return (
            <motion.button
              key={method.id}
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => onChange(method.id)}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-colors",
                isActive
                  ? "border-primary bg-primary/5"
                  : "border-zinc-100 hover:border-zinc-300"
              )}
            >
              <div
                className={cn(
                  "shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-zinc-100 text-zinc-700"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-zinc-900">{method.label}</span>
                  {method.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/15 text-primary">
                      {method.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500 mt-0.5">{method.description}</p>
              </div>
              <div
                className={cn(
                  "shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                  isActive ? "bg-primary border-primary" : "border-zinc-300"
                )}
              >
                {isActive && <Check className="h-3 w-3 text-primary-foreground" />}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
