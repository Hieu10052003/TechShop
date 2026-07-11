"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { User, Phone, MapPin, Home, Truck } from "lucide-react";
import { cn } from "@/utils";

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  note: string;
  shippingMethod: "standard" | "express" | "same-day";
}

interface CheckoutFormProps {
  formData: CheckoutFormData;
  onChange: (data: CheckoutFormData) => void;
  errors?: Partial<Record<keyof CheckoutFormData, string>>;
}

const SHIPPING_METHODS = [
  {
    id: "standard" as const,
    label: "Tiêu chuẩn",
    eta: "2-3 ngày",
    price: 0,
    description: "Miễn phí cho đơn từ 500K",
  },
  {
    id: "express" as const,
    label: "Nhanh",
    eta: "Trong 24h",
    price: 35000,
    description: "Giao trong ngày làm việc",
  },
  {
    id: "same-day" as const,
    label: "Siêu tốc",
    eta: "Trong 2h",
    price: 60000,
    description: "Nội thành HCM/HN, áp dụng giờ hành chính",
  },
];

export function CheckoutForm({ formData, onChange, errors = {} }: CheckoutFormProps) {
  const update = <K extends keyof CheckoutFormData>(key: K, value: CheckoutFormData[K]) => {
    onChange({ ...formData, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Thông tin người nhận */}
      <Section title="Thông tin người nhận" subtitle="Để chúng tôi liên hệ khi giao hàng">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field
            label="Họ và tên"
            required
            error={errors.fullName}
            icon={User}
            input={
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                placeholder="Nguyễn Văn A"
                className="input pl-11"
              />
            }
          />
          <Field
            label="Số điện thoại"
            required
            error={errors.phone}
            icon={Phone}
            input={
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="0901 234 567"
                className="input pl-11"
              />
            }
          />
          <Field
            label="Email (không bắt buộc)"
            error={errors.email}
            icon={User}
            input={
              <input
                type="email"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="email@example.com"
                className="input pl-11"
              />
            }
            className="md:col-span-2"
          />
        </div>
      </Section>

      {/* Địa chỉ giao hàng */}
      <Section title="Địa chỉ giao hàng" subtitle="Để giao hàng đến đúng nơi bạn cần">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Field
            label="Tỉnh/Thành"
            required
            error={errors.province}
            input={
              <input
                type="text"
                value={formData.province}
                onChange={(e) => update("province", e.target.value)}
                placeholder="TP. Hồ Chí Minh"
                className="input"
              />
            }
          />
          <Field
            label="Quận/Huyện"
            required
            error={errors.district}
            input={
              <input
                type="text"
                value={formData.district}
                onChange={(e) => update("district", e.target.value)}
                placeholder="Quận 1"
                className="input"
              />
            }
          />
          <Field
            label="Phường/Xã"
            required
            error={errors.ward}
            input={
              <input
                type="text"
                value={formData.ward}
                onChange={(e) => update("ward", e.target.value)}
                placeholder="Phường Bến Nghé"
                className="input"
              />
            }
          />
          <Field
            label="Số nhà, tên đường"
            required
            error={errors.street}
            icon={MapPin}
            input={
              <input
                type="text"
                value={formData.street}
                onChange={(e) => update("street", e.target.value)}
                placeholder="123 Nguyễn Huệ"
                className="input pl-11"
              />
            }
            className="md:col-span-3"
          />
        </div>
        <div className="mt-3">
          <label className="block">
            <span className="text-xs font-bold text-zinc-700 mb-1.5 block">
              Ghi chú cho shipper
            </span>
            <textarea
              value={formData.note}
              onChange={(e) => update("note", e.target.value)}
              placeholder="Ví dụ: gọi trước khi giao, giao tại sảnh..."
              rows={2}
              className="input resize-none"
            />
          </label>
        </div>
      </Section>

      {/* Phương thức vận chuyển */}
      <Section title="Phương thức vận chuyển" subtitle="Chọn tốc độ giao hàng phù hợp">
        <div className="space-y-2">
          {SHIPPING_METHODS.map((method) => {
            const isActive = formData.shippingMethod === method.id;
            return (
              <motion.button
                key={method.id}
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={() => update("shippingMethod", method.id)}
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
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-zinc-900">{method.label}</span>
                    <span className="text-xs text-zinc-500">· {method.eta}</span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">{method.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-zinc-900 tabular-nums">
                    {method.price === 0 ? "Miễn phí" : `${method.price.toLocaleString("vi-VN")}đ`}
                  </div>
                </div>
                <div
                  className={cn(
                    "shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                    isActive ? "bg-primary border-primary" : "border-zinc-300"
                  )}
                >
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </Section>

      {/* CSS input style - dùng chung */}
      <style jsx global>{`
        .input {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          border: 1px solid rgb(228 228 231);
          border-radius: 12px;
          font-size: 14px;
          color: rgb(24 24 27);
          background: white;
          transition: border-color 0.2s, background 0.2s;
        }
        .input::placeholder {
          color: rgb(161 161 170);
        }
        .input:focus {
          outline: none;
          border-color: hsl(354 76% 45%);
          background: hsl(354 76% 45% / 0.02);
        }
        textarea.input {
          height: auto;
          padding: 12px 14px;
        }
      `}</style>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white border border-zinc-100 p-5">
      <div className="mb-4">
        <h2 className="text-base font-black text-zinc-900 tracking-tight">{title}</h2>
        {subtitle && <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  required,
  error,
  icon: Icon,
  input,
  className,
}: {
  label: string;
  required?: boolean;
  error?: string;
  icon?: React.ElementType;
  input: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block">
        <span className="text-xs font-bold text-zinc-700 mb-1.5 flex items-center gap-1">
          {label}
          {required && <span className="text-primary">*</span>}
        </span>
        <div className="relative">
          {Icon && (
            <Icon
              className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none"
              aria-hidden="true"
            />
          )}
          {input}
        </div>
        {error && (
          <span className="text-[11px] text-primary mt-1 block font-semibold">
            {error}
          </span>
        )}
      </label>
    </div>
  );
}

export { SHIPPING_METHODS };
