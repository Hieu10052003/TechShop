"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Package,
  Truck,
  Check,
  Clock,
  X,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Shield,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { MOCK_ORDERS, ORDER_STATUS_CONFIG, STATUS_FLOW_ORDER } from "@/data/orders";
import { cn, formatPrice } from "@/utils";
import type { Order } from "@/types";

export default function TrackPage() {
  const [orderId, setOrderId] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [order, setOrder] = React.useState<Order | null>(null);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const found = MOCK_ORDERS.find(
        (o) =>
          o.id.toLowerCase() === orderId.toLowerCase().trim() ||
          o.id.toLowerCase().replace(/-/g, "") ===
            orderId.toLowerCase().replace(/-/g, "").trim()
      );
      if (found) {
        setOrder(found);
      } else {
        setError(
          "Không tìm thấy đơn hàng. Vui lòng kiểm tra lại mã đơn hoặc số điện thoại."
        );
      }
      setLoading(false);
    }, 600);
  };

  const handleReset = () => {
    setOrder(null);
    setOrderId("");
    setPhone("");
    setError("");
  };

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.12em] mb-3">
            <Truck className="h-3 w-3" />
            Tra cứu
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Tra cứu đơn hàng
          </h1>
          <p className="text-sm text-zinc-500 mt-2">
            Theo dõi trạng thái đơn hàng mà không cần đăng nhập
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {!order ? (
            <SearchForm
              orderId={orderId}
              phone={phone}
              error={error}
              loading={loading}
              onChangeOrderId={setOrderId}
              onChangePhone={setPhone}
              onSubmit={handleTrack}
            />
          ) : (
            <OrderResult order={order} onReset={handleReset} />
          )}
        </div>

        {/* Quick info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 max-w-3xl mx-auto">
          <InfoCard
            icon={Phone}
            title="Hotline"
            value="1800 6868"
            description="Miễn phí · 7h-22h"
          />
          <InfoCard
            icon={Mail}
            title="Email"
            value="support@techshop.vn"
            description="Phản hồi trong 24h"
          />
          <InfoCard
            icon={Shield}
            title="Đổi trả 30 ngày"
            value="Dễ dàng"
            description="Miễn phí nếu lỗi"
          />
        </div>
      </Container>
    </div>
  );
}

/* ─────────── Search Form ─────────── */
function SearchForm({
  orderId,
  phone,
  error,
  loading,
  onChangeOrderId,
  onChangePhone,
  onSubmit,
}: {
  orderId: string;
  phone: string;
  error: string;
  loading: boolean;
  onChangeOrderId: (v: string) => void;
  onChangePhone: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-white border border-zinc-100 p-6 md:p-8"
    >
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5 block">
            Mã đơn hàng
          </label>
          <div className="relative">
            <Package className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={orderId}
              onChange={(e) => onChangeOrderId(e.target.value)}
              placeholder="VD: ord-001"
              className="w-full h-12 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm font-mono"
              required
            />
          </div>
          <p className="text-xs text-zinc-500 mt-1.5">
            Mã demo: <span className="font-mono font-bold text-zinc-700">ord-001</span>,{" "}
            <span className="font-mono font-bold text-zinc-700">ord-002</span>,{" "}
            <span className="font-mono font-bold text-zinc-700">ord-005</span>
          </p>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5 block">
            Số điện thoại <span className="text-zinc-400 font-medium">(tuỳ chọn)</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => onChangePhone(e.target.value)}
              placeholder="0987654321"
              className="w-full h-12 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
            />
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700"
          >
            <X className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="w-full rounded-xl font-bold"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Đang tìm...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Tra cứu
            </span>
          )}
        </Button>

        <div className="text-center text-xs text-zinc-500 pt-2">
          Đã có tài khoản?{" "}
          <Link href="/account/orders" className="text-primary font-bold hover:underline">
            Xem lịch sử đơn hàng
          </Link>
        </div>
      </div>
    </motion.form>
  );
}

/* ─────────── Order Result ─────────── */
function OrderResult({ order, onReset }: { order: Order; onReset: () => void }) {
  const config = ORDER_STATUS_CONFIG[order.status];
  const currentStepIndex = STATUS_FLOW_ORDER.indexOf(order.status);
  const isCancelled = order.status === "cancelled";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header card */}
      <div
        className={cn(
          "rounded-2xl p-5 md:p-6 border",
          isCancelled
            ? "bg-zinc-50 border-zinc-200"
            : "bg-gradient-to-br from-primary/5 to-transparent border-primary/20"
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-xs text-zinc-500">Mã đơn hàng</p>
            <p className="text-xl font-black text-zinc-900 tabular-nums mt-0.5">
              #{order.id.toUpperCase()}
            </p>
            <p className="text-xs text-zinc-500 mt-1.5">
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
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ring-1",
                config.color
              )}
            >
              {config.label}
            </span>
            <button
              onClick={onReset}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-white border border-zinc-200 hover:border-primary hover:text-primary transition-colors"
              aria-label="Tra đơn khác"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress */}
        {!isCancelled && (
          <div className="mt-5">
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
                        {isDone ? <Check className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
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
                          idx < currentStepIndex ? "bg-primary" : "bg-zinc-200"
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
      </div>

      {/* Items */}
      <div className="rounded-2xl bg-white border border-zinc-100 p-5">
        <h3 className="text-sm font-black text-zinc-900 mb-3 flex items-center gap-2">
          <Package className="h-4 w-4 text-primary" />
          Sản phẩm ({order.items.length})
        </h3>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 pb-3 border-b border-zinc-100 last:border-0 last:pb-0"
            >
              <div className="relative h-14 w-14 rounded-lg bg-zinc-50 overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-zinc-900 line-clamp-2">
                  {item.product.name}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">SL: {item.quantity}</p>
              </div>
              <p className="text-sm font-bold tabular-nums">
                {formatPrice(item.product.price)}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-baseline justify-between pt-3 mt-3 border-t border-zinc-100">
          <span className="text-sm font-bold">Tổng tiền</span>
          <span className="text-xl font-black text-primary tabular-nums">
            {formatPrice(order.totalAmount)}
          </span>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white border border-zinc-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <h4 className="text-xs font-black uppercase tracking-wider text-zinc-700">
              Địa chỉ
            </h4>
          </div>
          <p className="text-sm font-bold text-zinc-900">
            {order.shippingAddress.fullName}
          </p>
          <p className="text-xs text-zinc-600 mt-0.5">
            {order.shippingAddress.phone}
          </p>
          <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
            {order.shippingAddress.street}, {order.shippingAddress.ward},{" "}
            {order.shippingAddress.district}, {order.shippingAddress.city}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-zinc-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="h-3.5 w-3.5 text-primary" />
            <h4 className="text-xs font-black uppercase tracking-wider text-zinc-700">
              Thanh toán
            </h4>
          </div>
          <p className="text-sm font-bold text-zinc-900">
            {order.paymentMethod.name}
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            {order.status === "delivered" ? (
              <span className="text-emerald-600 font-bold">Đã thanh toán</span>
            ) : order.status === "cancelled" ? (
              <span>Đã huỷ</span>
            ) : (
              <span className="text-amber-600 font-bold">
                Thanh toán khi nhận hàng
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Action */}
      {order.status === "shipping" && (
        <div className="rounded-2xl bg-cyan-50 border border-cyan-200 p-4 flex items-center gap-3">
          <Truck className="h-5 w-5 text-cyan-600 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-bold text-cyan-900">
              Đơn hàng đang được giao
            </p>
            <p className="text-xs text-cyan-700">
              Dự kiến giao trong 1-2 giờ tới
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-cyan-300"
          >
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                `${order.shippingAddress.street}, ${order.shippingAddress.district}, ${order.shippingAddress.city}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Theo dõi
            </a>
          </Button>
        </div>
      )}

      <div className="text-center pt-2">
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:gap-2 transition-all"
        >
          Xem tất cả đơn hàng của tôi
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  value,
  description,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-zinc-100 p-4 flex items-center gap-3">
      <div className="shrink-0 h-10 w-10 rounded-xl bg-primary/10 inline-flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          {title}
        </p>
        <p className="text-sm font-black text-zinc-900 mt-0.5">{value}</p>
        <p className="text-xs text-zinc-500">{description}</p>
      </div>
    </div>
  );
}