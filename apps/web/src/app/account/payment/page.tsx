"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CreditCard,
  Plus,
  Trash2,
  Star,
  Building2,
  Wallet,
  Smartphone,
  Shield,
  Check,
  Banknote,
} from "lucide-react";
import { Container } from "@/components/shared";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

interface PaymentMethod {
  id: string;
  type: "card" | "bank" | "ewallet";
  label: string;
  detail: string;
  isDefault: boolean;
}

const INITIAL: PaymentMethod[] = [
  {
    id: "1",
    type: "card",
    label: "Visa •••• 4242",
    detail: "Hết hạn 12/26 · Ngân hàng VCB",
    isDefault: true,
  },
  {
    id: "2",
    type: "bank",
    label: "Techcombank",
    detail: "STK: •••• •••• 5678 · Chủ TK: NGUYEN VAN A",
    isDefault: false,
  },
  {
    id: "3",
    type: "ewallet",
    label: "Ví MoMo",
    detail: "SĐT: 0987•••321",
    isDefault: false,
  },
];

const TYPE_CONFIG = {
  card: { icon: CreditCard, color: "bg-blue-50 text-blue-600", label: "Thẻ tín dụng" },
  bank: { icon: Building2, color: "bg-emerald-50 text-emerald-600", label: "Tài khoản ngân hàng" },
  ewallet: { icon: Smartphone, color: "bg-pink-50 text-pink-600", label: "Ví điện tử" },
};

export default function PaymentMethodsPage() {
  const [methods, setMethods] = React.useState<PaymentMethod[]>(INITIAL);
  const [showAdd, setShowAdd] = React.useState(false);

  const handleSetDefault = (id: string) => {
    setMethods((prev) =>
      prev.map((m) => ({ ...m, isDefault: m.id === id }))
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Xoá phương thức thanh toán này?")) {
      setMethods((prev) => prev.filter((m) => m.id !== id));
    }
  };

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          <div className="lg:col-span-3">
            <AccountSidebar />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-white border border-zinc-100 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                  Tài khoản
                </p>
                <h1 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
                  Phương thức thanh toán
                </h1>
                <p className="text-sm text-zinc-500 mt-1">
                  Quản lý thẻ và tài khoản thanh toán
                </p>
              </div>
              <Button
                onClick={() => setShowAdd(true)}
                className="rounded-xl font-bold"
              >
                <Plus className="h-4 w-4 mr-2" />
                Thêm thẻ / tài khoản
              </Button>
            </div>

            {/* Security notice */}
            <div className="flex items-start gap-3 rounded-2xl bg-blue-50 border border-blue-200/60 p-4">
              <Shield className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-blue-900">
                  Bảo mật chuẩn quốc tế
                </p>
                <p className="text-xs text-blue-700 mt-0.5 leading-relaxed">
                  Thông tin thẻ được mã hoá và lưu trữ theo chuẩn PCI DSS. Chúng tôi
                  không lưu mã CVV.
                </p>
              </div>
            </div>

            {/* List */}
            {methods.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-zinc-100">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <CreditCard className="h-7 w-7 text-zinc-400" />
                </div>
                <p className="text-base font-bold text-zinc-900 mb-1">
                  Chưa có phương thức nào
                </p>
                <Button onClick={() => setShowAdd(true)} className="mt-4 rounded-xl">
                  Thêm ngay
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {methods.map((m, i) => {
                  const config = TYPE_CONFIG[m.type];
                  const Icon = config.icon;
                  return (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-2xl bg-white border border-zinc-100 p-4 hover:border-primary/40 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "shrink-0 h-12 w-12 rounded-xl inline-flex items-center justify-center",
                            config.color
                          )}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-sm font-bold text-zinc-900">
                              {m.label}
                            </p>
                            {m.isDefault && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                                <Star className="h-2.5 w-2.5 fill-current" />
                                Mặc định
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-500">{m.detail}</p>
                          <p className="text-[10px] text-zinc-400 mt-0.5 uppercase font-bold tracking-wider">
                            {config.label}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {!m.isDefault && (
                            <button
                              onClick={() => handleSetDefault(m.id)}
                              className="h-8 px-3 rounded-lg text-xs font-bold text-zinc-500 hover:bg-zinc-100"
                            >
                              Đặt mặc định
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(m.id)}
                            className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500"
                            aria-label="Xoá"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Accepted methods */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <h3 className="text-sm font-black text-zinc-900 mb-3">
                Phương thức được hỗ trợ
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { name: "Visa", icon: CreditCard },
                  { name: "Mastercard", icon: CreditCard },
                  { name: "VNPay QR", icon: Smartphone },
                  { name: "MoMo", icon: Wallet },
                  { name: "ZaloPay", icon: Wallet },
                  { name: "Chuyển khoản", icon: Building2 },
                  { name: "COD", icon: Banknote },
                  { name: "Trả góp 0%", icon: CreditCard },
                ].map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-50 border border-zinc-100"
                  >
                    <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="text-xs font-bold text-zinc-700">{m.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}