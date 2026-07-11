"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Search,
  Filter,
  ChevronRight,
  X,
  RotateCcw,
  Truck,
} from "lucide-react";
import { Container } from "@/components/shared";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Button } from "@/components/ui/button";
import { MOCK_ORDERS, ORDER_STATUS_CONFIG } from "@/data/orders";
import { cn, formatPrice } from "@/utils";
import type { OrderStatus } from "@/types";

type FilterStatus = OrderStatus | "all";

const FILTERS: { id: FilterStatus; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "pending", label: "Chờ xác nhận" },
  { id: "confirmed", label: "Đã xác nhận" },
  { id: "shipping", label: "Đang giao" },
  { id: "delivered", label: "Hoàn tất" },
  { id: "cancelled", label: "Đã huỷ" },
];

export default function OrdersPage() {
  const [filter, setFilter] = React.useState<FilterStatus>("all");
  const [search, setSearch] = React.useState("");

  const filtered = React.useMemo(() => {
    let result = MOCK_ORDERS;
    if (filter !== "all") {
      result = result.filter((o) => o.status === filter);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.items.some((i) => i.product.name.toLowerCase().includes(q))
      );
    }
    return result;
  }, [filter, search]);

  const counts = React.useMemo(() => {
    const map: Record<FilterStatus, number> = {
      all: MOCK_ORDERS.length,
      pending: 0,
      confirmed: 0,
      processing: 0,
      shipping: 0,
      delivered: 0,
      cancelled: 0,
    };
    MOCK_ORDERS.forEach((o) => {
      map[o.status]++;
    });
    return map;
  }, []);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <AccountSidebar />
          </div>

          {/* Main */}
          <div className="lg:col-span-7 space-y-4">
            {/* Header */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                Tài khoản
              </p>
              <h1 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
                Đơn hàng của tôi
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Theo dõi và quản lý tất cả đơn hàng của bạn
              </p>
            </div>

            {/* Search + filters */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Tìm theo mã đơn hoặc tên sản phẩm..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
                  aria-label="Tìm đơn hàng"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-7 w-7 inline-flex items-center justify-center rounded-full hover:bg-zinc-100"
                    aria-label="Xoá"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                {FILTERS.map((f) => {
                  const isActive = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      className={cn(
                        "h-8 px-3 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                      )}
                    >
                      {f.label}
                      <span
                        className={cn(
                          "tabular-nums text-[10px] px-1.5 rounded-full",
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white text-zinc-500"
                        )}
                      >
                        {counts[f.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Orders list */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-zinc-100">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <Package className="h-7 w-7 text-zinc-400" />
                </div>
                <p className="text-base font-bold text-zinc-900 mb-1">
                  Chưa có đơn hàng nào
                </p>
                <p className="text-sm text-zinc-500 mb-4">
                  {search
                    ? "Không tìm thấy đơn phù hợp"
                    : "Bạn chưa có đơn hàng nào trong mục này"}
                </p>
                <Button asChild>
                  <Link href="/products">Khám phá sản phẩm</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((order, i) => {
                  const config = ORDER_STATUS_CONFIG[order.status];
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="block rounded-2xl bg-white border border-zinc-100 p-4 md:p-5 hover:border-primary/40 hover:shadow-md transition-all"
                      >
                        {/* Header */}
                        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-3 border-b border-zinc-100">
                          <div>
                            <p className="text-xs text-zinc-500">Mã đơn hàng</p>
                            <p className="text-sm font-black text-zinc-900 tabular-nums">
                              #{order.id.toUpperCase()}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ring-1",
                                config.color
                              )}
                            >
                              {order.status === "shipping" && (
                                <Truck className="h-3 w-3" />
                              )}
                              {config.label}
                            </span>
                            <ChevronRight className="h-4 w-4 text-zinc-400" />
                          </div>
                        </div>

                        {/* Items */}
                        <div className="space-y-2.5">
                          {order.items.slice(0, 2).map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center gap-3"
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
                                <p className="text-xs text-zinc-500 mt-0.5">
                                  SL: {item.quantity}
                                </p>
                              </div>
                              <p className="text-sm font-bold text-zinc-900 tabular-nums shrink-0">
                                {formatPrice(item.product.price)}
                              </p>
                            </div>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-xs text-zinc-500 font-semibold pl-[68px]">
                              + {order.items.length - 2} sản phẩm khác
                            </p>
                          )}
                        </div>

                        {/* Footer */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-3 border-t border-zinc-100">
                          <p className="text-xs text-zinc-500">
                            {new Date(order.createdAt).toLocaleDateString(
                              "vi-VN",
                              {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs text-zinc-500">
                              Tổng tiền:
                            </span>
                            <span className="text-base font-black text-primary tabular-nums">
                              {formatPrice(order.totalAmount)}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}