"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Heart,
  ShoppingCart,
  TrendingUp,
  ChevronRight,
  Gift,
  Calendar,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/shared";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { useAuthStore } from "@/store/auth";
import { useCartStore, useWishlistStore } from "@/store";
import { fadeUp, staggerContainer, staggerItem, spring } from "@/utils/motion";
import { formatPrice } from "@/utils";

const STATS = [
  {
    label: "Đơn hàng",
    value: "12",
    icon: Package,
    href: "/account/orders",
    color: "text-blue-600 bg-blue-50",
  },
  {
    label: "Yêu thích",
    value: "5",
    icon: Heart,
    href: "/wishlist",
    color: "text-pink-600 bg-pink-50",
  },
  {
    label: "Trong giỏ",
    value: "2",
    icon: ShoppingCart,
    href: "/cart",
    color: "text-amber-600 bg-amber-50",
  },
  {
    label: "Đã tiết kiệm",
    value: "2.4tr",
    icon: TrendingUp,
    href: "/account/orders",
    color: "text-emerald-600 bg-emerald-50",
  },
];

const RECENT_ORDERS = [
  {
    id: "TS24011501",
    date: "15/01/2024",
    status: "Đang giao",
    total: 28_900_000,
    items: 2,
  },
  {
    id: "TS24011002",
    date: "10/01/2024",
    status: "Hoàn tất",
    total: 12_500_000,
    items: 1,
  },
  {
    id: "TS24010503",
    date: "05/01/2024",
    status: "Hoàn tất",
    total: 8_900_000,
    items: 3,
  },
];

export default function AccountPage() {
  const user = useAuthStore((s) => s.user);
  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.items.length);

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
            {/* Welcome header */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="rounded-2xl bg-white border border-zinc-100 p-5 md:p-6"
            >
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                Chào buổi sáng
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
                {user?.name ?? "Bạn"} 👋
              </h1>
              <p className="text-sm text-zinc-500 mt-1.5">
                Tài khoản của bạn đang hoạt động tốt. Đã 12 đơn hàng và tiết kiệm được 2.4 triệu.
              </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div key={stat.label} variants={staggerItem}>
                    <Link
                      href={stat.href}
                      className="group block rounded-2xl bg-white border border-zinc-100 p-4 hover:border-primary/40 hover:shadow-sm transition-colors"
                    >
                      <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${stat.color}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <p className="text-2xl font-black text-zinc-900 mt-3 tabular-nums tracking-tight">
                        {stat.value}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5 font-semibold">
                        {stat.label}
                      </p>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Birthday banner */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...spring.smooth }}
              className="rounded-2xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-5 flex items-center gap-4 relative overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-primary-foreground/10 blur-2xl" aria-hidden="true" />
              <span className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur-sm relative z-10">
                <Gift className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="flex-1 min-w-0 relative z-10">
                <h3 className="text-sm font-bold">Voucher sinh nhật 200K đang chờ bạn</h3>
                <p className="text-xs text-primary-foreground/85 mt-0.5">
                  Có hiệu lực đến 28/02/2024 · Áp dụng cho đơn từ 1 triệu
                </p>
              </div>
              <Link
                href="/products"
                className="shrink-0 inline-flex items-center gap-1 px-3 h-9 rounded-lg bg-primary-foreground text-primary font-bold text-xs hover:bg-primary-foreground/95 transition-colors relative z-10"
              >
                Dùng ngay
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Recent orders */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-black text-zinc-900 tracking-tight">
                  Đơn hàng gần đây
                </h2>
                <Link
                  href="/account/orders"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Xem tất cả →
                </Link>
              </div>
              <ul className="space-y-2">
                {RECENT_ORDERS.map((order) => (
                  <li key={order.id}>
                    <Link
                      href={`/account/orders/${order.id}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors group"
                    >
                      <span className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <Package className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-zinc-900 tabular-nums">
                            {order.id}
                          </p>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                              order.status === "Đang giao"
                                ? "bg-blue-50 text-blue-600"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          {order.items} sản phẩm · {order.date}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-zinc-900 tabular-nums shrink-0">
                        {formatPrice(order.total)}
                      </span>
                      <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-700 transition-colors" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
