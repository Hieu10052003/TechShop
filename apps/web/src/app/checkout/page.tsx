"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, Lock } from "lucide-react";
import {
  Container,
  EmptyState,
} from "@/components/shared";
import {
  CheckoutForm,
  PaymentMethod,
  OrderReview,
} from "@/components/cart";
import type {
  CheckoutFormData,
  PaymentMethodType,
} from "@/components/cart";
import { useCartStore } from "@/store";
import { Button } from "@/components/ui/button";

const STEPS = [
  { id: 1, label: "Giỏ hàng", href: "/cart" },
  { id: 2, label: "Thanh toán", href: "/checkout" },
  { id: 3, label: "Hoàn tất", href: "/checkout/success" },
];

const DEFAULT_FORM: CheckoutFormData = {
  fullName: "",
  phone: "",
  email: "",
  province: "",
  district: "",
  ward: "",
  street: "",
  note: "",
  shippingMethod: "standard",
};

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const [formData, setFormData] = React.useState<CheckoutFormData>(DEFAULT_FORM);
  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethodType>("cod");
  const [errors, setErrors] = React.useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [isPlacing, setIsPlacing] = React.useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const totalSavings = items.reduce(
    (sum, i) => sum + (i.product.originalPrice - i.product.price) * i.quantity,
    0
  );

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Vui lòng nhập họ tên";
    if (!formData.phone.trim()) newErrors.phone = "Vui lòng nhập số điện thoại";
    else if (!/^[0-9]{9,11}$/.test(formData.phone.replace(/\s/g, "")))
      newErrors.phone = "Số điện thoại không hợp lệ";
    if (!formData.province.trim()) newErrors.province = "Vui lòng nhập tỉnh/thành";
    if (!formData.district.trim()) newErrors.district = "Vui lòng nhập quận/huyện";
    if (!formData.ward.trim()) newErrors.ward = "Vui lòng nhập phường/xã";
    if (!formData.street.trim()) newErrors.street = "Vui lòng nhập địa chỉ";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate() || items.length === 0) return;
    setIsPlacing(true);
    // Simulate API
    await new Promise((r) => setTimeout(r, 1500));
    setIsPlacing(false);
    clearCart();
    router.push("/checkout/success");
  };

  // Coupon placeholder - same as cart page would be passed in via URL/session
  const [coupon] = React.useState<{ code: string; discount: number; label: string } | null>(null);

  if (items.length === 0) {
    return (
      <Container className="py-12 md:py-16">
        <EmptyState
          icon={<Lock className="h-8 w-8" aria-hidden="true" />}
          title="Chưa có sản phẩm để thanh toán"
          description="Vui lòng quay lại giỏ hàng và chọn sản phẩm trước khi thanh toán."
          action={
            <Button asChild>
              <Link href="/cart">Quay lại giỏ hàng</Link>
            </Button>
          }
        />
      </Container>
    );
  }

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        {/* Steps */}
        <Stepper steps={STEPS} activeStep={2} />

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 mt-6">
          {/* LEFT - Form 70% */}
          <div className="lg:col-span-7 space-y-4">
            <CheckoutForm
              formData={formData}
              onChange={(data) => {
                setFormData(data);
                if (errors) setErrors({});
              }}
              errors={errors}
            />
            <PaymentMethod selected={paymentMethod} onChange={setPaymentMethod} />
          </div>

          {/* RIGHT - Order review 30% */}
          <div className="lg:col-span-3">
            <OrderReview
              items={items}
              subtotal={subtotal}
              totalSavings={totalSavings}
              coupon={coupon}
              shippingMethod={formData.shippingMethod}
              isPlacingOrder={isPlacing}
              onPlaceOrder={handlePlaceOrder}
              canPlaceOrder={items.length > 0}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}

function Stepper({
  steps,
  activeStep,
}: {
  steps: Array<{ id: number; label: string; href: string }>;
  activeStep: number;
}) {
  return (
    <ol className="flex items-center gap-2 md:gap-3 max-w-2xl mx-auto">
      {steps.map((step, i) => {
        const isActive = step.id === activeStep;
        const isDone = step.id < activeStep;
        return (
          <React.Fragment key={step.id}>
            <li className="flex items-center gap-2 flex-1 md:flex-none">
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isDone
                    ? "bg-emerald-500 text-white"
                    : "bg-zinc-200 text-zinc-500"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  step.id
                )}
              </span>
              <span
                className={`text-xs md:text-sm font-bold whitespace-nowrap ${
                  isActive ? "text-zinc-900" : isDone ? "text-emerald-600" : "text-zinc-400"
                }`}
              >
                {step.label}
              </span>
            </li>
            {i < steps.length - 1 && (
              <ChevronRight
                className="h-4 w-4 text-zinc-300 shrink-0"
                aria-hidden="true"
              />
            )}
          </React.Fragment>
        );
      })}
    </ol>
  );
}
