"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
  Package,
  Tag,
  Truck,
  Gift,
  Check,
  Trash2,
} from "lucide-react";
import { Container } from "@/components/shared";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

interface Notification {
  id: string;
  type: "order" | "promo" | "shipping" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
  href?: string;
}

const INITIAL: Notification[] = [
  {
    id: "1",
    type: "shipping",
    title: "Đơn hàng đang được giao",
    description: "Đơn hàng #ORD-001 đang trên đường giao đến bạn. Dự kiến giao lúc 14:00 - 16:00 hôm nay.",
    time: "5 phút trước",
    read: false,
    href: "/account/orders/ord-001",
  },
  {
    id: "2",
    type: "promo",
    title: "🎁 Voucher sinh nhật 200K",
    description: "Chúc mừng sinh nhật! Bạn có voucher 200K cho đơn hàng từ 1 triệu. HSD: 28/02/2024.",
    time: "2 giờ trước",
    read: false,
    href: "/products",
  },
  {
    id: "3",
    type: "order",
    title: "Đơn hàng đã được xác nhận",
    description: "Đơn hàng #ORD-005 của bạn đã được shop xác nhận và đang chuẩn bị.",
    time: "1 ngày trước",
    read: false,
  },
  {
    id: "4",
    type: "promo",
    title: "Flash Sale iPhone - Giảm đến 30%",
    description: "Cơ hội sở hữu iPhone 15 series với mức giá ưu đãi chỉ trong 24 giờ.",
    time: "2 ngày trước",
    read: true,
    href: "/products",
  },
  {
    id: "5",
    type: "system",
    title: "Cập nhật điều khoản sử dụng",
    description: "Chúng tôi đã cập nhật điều khoản sử dụng. Vui lòng xem chi tiết.",
    time: "3 ngày trước",
    read: true,
  },
  {
    id: "6",
    type: "order",
    title: "Đơn hàng đã giao thành công",
    description: "Đơn hàng #ORD-002 đã được giao đến bạn. Cảm ơn bạn đã mua sắm!",
    time: "1 tuần trước",
    read: true,
  },
];

const TYPE_CONFIG: Record<Notification["type"], {
  icon: React.ElementType;
  color: string;
}> = {
  order: { icon: Package, color: "bg-blue-50 text-blue-600" },
  promo: { icon: Tag, color: "bg-pink-50 text-pink-600" },
  shipping: { icon: Truck, color: "bg-emerald-50 text-emerald-600" },
  system: { icon: Bell, color: "bg-amber-50 text-amber-600" },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = React.useState<Notification[]>(INITIAL);
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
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
                  Thông báo
                  {unreadCount > 0 && (
                    <span className="ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-black px-2">
                      {unreadCount}
                    </span>
                  )}
                </h1>
                <p className="text-sm text-zinc-500 mt-1">
                  Cập nhật mới nhất về đơn hàng và ưu đãi
                </p>
              </div>
              {unreadCount > 0 && (
                <Button
                  variant="outline"
                  onClick={handleMarkAllRead}
                  className="rounded-xl font-bold"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Đánh dấu tất cả đã đọc
                </Button>
              )}
            </div>

            {/* Filter tabs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter("all")}
                className={cn(
                  "h-9 px-4 rounded-full text-sm font-bold transition-colors",
                  filter === "all"
                    ? "bg-primary text-primary-foreground"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:border-primary"
                )}
              >
                Tất cả ({notifications.length})
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={cn(
                  "h-9 px-4 rounded-full text-sm font-bold transition-colors",
                  filter === "unread"
                    ? "bg-primary text-primary-foreground"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:border-primary"
                )}
              >
                Chưa đọc ({unreadCount})
              </button>
            </div>

            {/* List */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-zinc-100">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <Bell className="h-7 w-7 text-zinc-400" />
                </div>
                <p className="text-base font-bold text-zinc-900">
                  Không có thông báo
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filtered.map((notif, i) => {
                  const config = TYPE_CONFIG[notif.type];
                  const Icon = config.icon;
                  const Wrapper: React.ElementType = notif.href ? Link : "div";
                  const wrapperProps = notif.href ? { href: notif.href } : {};
                  return (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Wrapper
                        {...wrapperProps}
                        className={cn(
                          "block rounded-2xl bg-white border p-4 transition-colors",
                          notif.read
                            ? "border-zinc-100"
                            : "border-primary/30 bg-primary/2",
                          notif.href && "hover:border-primary/40 cursor-pointer"
                        )}
                        onClick={() => !notif.read && handleMarkRead(notif.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={cn(
                              "shrink-0 h-10 w-10 rounded-xl inline-flex items-center justify-center",
                              config.color
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p
                                className={cn(
                                  "text-sm",
                                  notif.read
                                    ? "font-semibold text-zinc-900"
                                    : "font-black text-zinc-900"
                                )}
                              >
                                {notif.title}
                              </p>
                              {!notif.read && (
                                <span className="shrink-0 h-2 w-2 rounded-full bg-primary mt-1.5" />
                              )}
                            </div>
                            <p className="text-xs text-zinc-600 leading-relaxed">
                              {notif.description}
                            </p>
                            <p className="text-[11px] text-zinc-400 mt-2 font-medium">
                              {notif.time}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(notif.id);
                            }}
                            className="shrink-0 h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-zinc-100 text-zinc-400 hover:text-red-500"
                            aria-label="Xoá"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </Wrapper>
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