"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Truck,
  MapPin,
  CreditCard,
  Phone,
  User,
  Check,
  Clock,
  X,
  RotateCcw,
  Download,
  MessageCircle,
} from "lucide-react";
import { Container, Breadcrumb } from "@/components/shared";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Button } from "@/components/ui/button";
import { MOCK_ORDERS, ORDER_STATUS_CONFIG, STATUS_FLOW_ORDER } from "@/data/orders";
import { cn, formatPrice } from "@/utils";

const SHIPPING_FEE = 30000;
const DISCOUNT_AMOUNT = 200000;

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const order = MOCK_ORDERS.find((o) => o.id === params?.id);

  if (!order) {
    return (
      <Container className="py-20 text-center">
        <p className="text-2xl font-black mb-2">Không tìm thấy đơn hàng</p>
        <Button asChild className="mt-4">
          <Link href="/account/orders">Quay lại</Link>
        </Button>
      </Container>
    );
  }

  const config = ORDER_STATUS_CONFIG[order.status];
  const subtotal = order.totalAmount;
  const finalTotal = subtotal + SHIPPING_FEE - DISCOUNT_AMOUNT;

  const currentStepIndex = STATUS_FLOW_ORDER.indexOf(order.status);
  const isCancelled = order.status === "cancelled";

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          <div className="lg:col-span-3">
            <AccountSidebar />
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Breadcrumb */}
            <Breadcrumb
              items={[
                { label: "Trang chủ", href: "/" },
                { label: "Tài khoản", href: "/account" },
                { label: "Đơn hàng", href: "/account/orders" },
                { label: `#${order.id.toUpperCase()}` },
              ]}
            />

            {/* Status hero */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-2xl p-5 md:p-6 border",
                isCancelled
                  ? "bg-zinc-50 border-zinc-200"
                  : "bg-gradient-to-br from-primary/5 to-transparent border-primary/20"
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Đơn hàng #{order.id.toUpperCase()}
                  </p>
                  <h1 className="text-xl md:text-2xl font-black text-zinc-900 mt-1">
                    {isCancelled ? "Đơn hàng đã huỷ" : config.label}
                  </h1>
                  <p className="text-sm text-zinc-500 mt-1">
                    Đặt ngày{" "}
                    {new Date(order.createdAt).toLocaleDateString("vi-VN", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ring-1",
                    config.color
                  )}
                >
                  {config.label}
                </span>
              </div>

              {/* Progress timeline */}
              {!isCancelled && (
                <div className="mt-6">
                  <div className="flex items-center justify-between relative">
                    {STATUS_FLOW_ORDER.map((status, idx) => {
                      const isDone = idx <= currentStepIndex;
                      const isCurrent = idx === currentStepIndex;
                      return (
                        <React.Fragment key={status}>
                          <div className="flex flex-col items-center gap-1.5 relative z-10">
                            <div
                              className={cn(
                                "h-9 w-9 rounded-full inline-flex items-center justify-center transition-all",
                                isDone
                                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                                  : "bg-zinc-200 text-zinc-500",
                                isCurrent && "ring-4 ring-primary/20 scale-110"
                              )}
                            >
                              {isDone ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <Clock className="h-4 w-4" />
                              )}
                            </div>
                            <p
                              className={cn(
                                "text-[10px] font-bold text-center max-w-[60px]",
                                isDone ? "text-primary" : "text-zinc-400"
                              )}
                            >
                              {ORDER_STATUS_CONFIG[status].label}
                            </p>
                          </div>
                          {idx < STATUS_FLOW_ORDER.length - 1 && (
                            <div
                              className={cn(
                                "flex-1 h-0.5 -mx-2 transition-colors",
                                idx < currentStepIndex
                                  ? "bg-primary"
                                  : "bg-zinc-200"
                              )}
                              style={{ marginTop: "-20px" }}
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Actions bar */}
            <div className="flex items-center gap-2 flex-wrap">
              {order.status === "shipping" && (
                <Button variant="outline" className="rounded-xl font-bold">
                  <Truck className="h-4 w-4 mr-2" />
                  Theo dõi đơn hàng
                </Button>
              )}
              {order.status === "delivered" && (
                <>
                  <Button variant="outline" className="rounded-xl font-bold">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Đổi / Trả hàng
                  </Button>
                  <Button variant="outline" className="rounded-xl font-bold">
                    <Download className="h-4 w-4 mr-2" />
                    Tải hoá đơn
                  </Button>
                </>
              )}
              {(order.status === "pending" || order.status === "confirmed") && (
                <Button
                  variant="outline"
                  className="rounded-xl font-bold text-red-500 hover:text-red-600 hover:border-red-200"
                >
                  <X className="h-4 w-4 mr-2" />
                  Huỷ đơn hàng
                </Button>
              )}
              <Button variant="outline" className="rounded-xl font-bold ml-auto">
                <MessageCircle className="h-4 w-4 mr-2" />
                Liên hệ CSKH
              </Button>
            </div>

            {/* Products */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <h2 className="text-base font-black text-zinc-900 tracking-tight mb-4 flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                Sản phẩm ({order.items.length})
              </h2>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 pb-3 border-b border-zinc-100 last:border-0 last:pb-0"
                  >
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="relative h-16 w-16 rounded-lg bg-zinc-50 overflow-hidden shrink-0"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="block"
                      >
                        <p className="text-sm font-semibold text-zinc-900 line-clamp-2 hover:text-primary transition-colors">
                          {item.product.name}
                        </p>
                      </Link>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Số lượng: <span className="font-bold">{item.quantity}</span>
                      </p>
                    </div>
                    <p className="text-sm font-bold text-zinc-900 tabular-nums shrink-0">
                      {formatPrice(item.product.price)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Info grid: Shipping + Payment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Shipping address */}
              <div className="rounded-2xl bg-white border border-zinc-100 p-5">
                <h3 className="text-sm font-black text-zinc-900 mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Địa chỉ nhận hàng
                </h3>
                <div className="space-y-1.5 text-sm">
                  <p className="font-bold text-zinc-900 flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-zinc-400" />
                    {order.shippingAddress.fullName}
                  </p>
                  <p className="text-zinc-600 flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-zinc-400" />
                    {order.shippingAddress.phone}
                  </p>
                  <p className="text-zinc-600 leading-relaxed">
                    {order.shippingAddress.street}, {order.shippingAddress.ward},{" "}
                    {order.shippingAddress.district},{" "}
                    {order.shippingAddress.city}
                  </p>
                </div>
              </div>

              {/* Payment */}
              <div className="rounded-2xl bg-white border border-zinc-100 p-5">
                <h3 className="text-sm font-black text-zinc-900 mb-3 flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  Phương thức thanh toán
                </h3>
                <p className="text-sm font-semibold text-zinc-900">
                  {order.paymentMethod.name}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Thanh toán{" "}
                  {order.status === "delivered" ? (
                    <span className="text-emerald-600 font-bold">
                      thành công
                    </span>
                  ) : order.status === "cancelled" ? (
                    <span className="text-zinc-500">đã huỷ</span>
                  ) : (
                    <span className="text-amber-600 font-bold">khi nhận hàng</span>
                  )}
                </p>
              </div>
            </div>

            {/* Order summary */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <h3 className="text-sm font-black text-zinc-900 mb-4">Chi tiết thanh toán</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-600">Tạm tính</span>
                  <span className="font-semibold tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-600">Phí vận chuyển</span>
                  <span className="font-semibold tabular-nums">
                    {formatPrice(SHIPPING_FEE)}
                  </span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Voucher giảm giá</span>
                  <span className="font-semibold tabular-nums">
                    -{formatPrice(DISCOUNT_AMOUNT)}
                  </span>
                </div>
                <div className="h-px bg-zinc-100 my-2" />
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-zinc-900">Tổng cộng</span>
                  <span className="text-xl font-black text-primary tabular-nums">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}