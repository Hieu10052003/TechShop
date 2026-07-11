"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Bell,
  Package,
  Tag,
  Truck,
  Gift,
  AlertCircle,
  CheckCheck,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

interface Notification {
  id: string;
  type: "order" | "promo" | "shipping" | "gift" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
  href?: string;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "order",
    title: "Đơn hàng ORD-001 đã được giao",
    description: "Cảm ơn bạn đã mua sắm. Vui lòng đánh giá sản phẩm.",
    time: "5 phút trước",
    read: false,
    href: "/account/orders/ord-001",
  },
  {
    id: "n2",
    type: "promo",
    title: "Flash Sale 12:00 — Giảm 50%",
    description: "Cơ hội sở hữu sản phẩm yêu thích với giá sốc.",
    time: "1 giờ trước",
    read: false,
    href: "/flash-sale",
  },
  {
    id: "n3",
    type: "shipping",
    title: "Đơn hàng ORD-002 đang được giao",
    description: "Dự kiến giao trong 30 phút tới.",
    time: "2 giờ trước",
    read: false,
    href: "/track?code=ord-002",
  },
  {
    id: "n4",
    type: "gift",
    title: "Bạn nhận được voucher 200K",
    description: "Voucher WELCOME200 — Đơn từ 1 triệu. HSD: 31/12",
    time: "Hôm qua",
    read: true,
    href: "/vouchers",
  },
  {
    id: "n5",
    type: "system",
    title: "Cập nhật chính sách bảo hành",
    description: "Bảo hành mở rộng 24 tháng cho tất cả sản phẩm Apple.",
    time: "2 ngày trước",
    read: true,
    href: "/policies/chinh-sach-bao-hanh",
  },
];

const ICON_MAP: Record<Notification["type"], { icon: React.ElementType; color: string }> = {
  order: { icon: Package, color: "bg-blue-50 text-blue-600" },
  promo: { icon: Tag, color: "bg-rose-50 text-rose-600" },
  shipping: { icon: Truck, color: "bg-cyan-50 text-cyan-600" },
  gift: { icon: Gift, color: "bg-amber-50 text-amber-600" },
  system: { icon: AlertCircle, color: "bg-zinc-100 text-zinc-600" },
};

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationPanel({ open, onClose }: NotificationPanelProps) {
  const [notifs, setNotifs] = React.useState(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = React.useState<"all" | "unread">("all");

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const unreadCount = notifs.filter((n) => !n.read).length;

  const filtered = notifs.filter((n) =>
    filter === "all" ? true : !n.read
  );

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[90] bg-transparent"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-3 sm:right-6 top-[68px] z-[95] w-[calc(100vw-1.5rem)] sm:w-[400px] max-h-[600px] bg-white rounded-2xl shadow-2xl border border-zinc-100 flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Thông báo"
          >
            {/* Header */}
            <div className="shrink-0 px-4 py-3 border-b border-zinc-100">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-black text-zinc-900">
                    Thông báo
                  </h2>
                  {unreadCount > 0 && (
                    <span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="inline-flex items-center gap-1 h-7 px-2 rounded-md text-xs font-bold text-zinc-600 hover:bg-zinc-100 transition-colors"
                    >
                      <CheckCheck className="h-3 w-3" />
                      Đọc tất cả
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="h-7 w-7 rounded-md inline-flex items-center justify-center text-zinc-500 hover:bg-zinc-100 transition-colors"
                    aria-label="Đóng"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-1">
                {[
                  { id: "all", label: "Tất cả" },
                  { id: "unread", label: `Chưa đọc (${unreadCount})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFilter(t.id as "all" | "unread")}
                    className={cn(
                      "h-7 px-3 rounded-full text-xs font-bold transition-colors",
                      filter === t.id
                        ? "bg-zinc-900 text-white"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <Bell className="h-10 w-10 text-zinc-300 mx-auto" />
                  <p className="text-sm font-bold text-zinc-900 mt-3">
                    Không có thông báo
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    Các thông báo mới sẽ hiển thị tại đây
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-zinc-100">
                  {filtered.map((n) => {
                    const { icon: Icon, color } = ICON_MAP[n.type];
                    const inner = (
                      <>
                        <div
                          className={cn(
                            "shrink-0 h-9 w-9 rounded-xl inline-flex items-center justify-center",
                            color
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-2">
                            <p
                              className={cn(
                                "text-sm line-clamp-1 flex-1",
                                n.read
                                  ? "text-zinc-700"
                                  : "text-zinc-900 font-black"
                              )}
                            >
                              {n.title}
                            </p>
                            {!n.read && (
                              <span className="shrink-0 w-2 h-2 rounded-full bg-primary mt-1.5" />
                            )}
                          </div>
                          <p className="text-xs text-zinc-500 line-clamp-2 mt-0.5 leading-relaxed">
                            {n.description}
                          </p>
                          <p className="text-[10px] text-zinc-400 font-bold mt-1 uppercase tracking-wider">
                            {n.time}
                          </p>
                        </div>
                      </>
                    );
                    if (n.href) {
                      return (
                        <Link
                          key={n.id}
                          href={n.href}
                          onClick={onClose}
                          className="flex items-start gap-3 p-3.5 hover:bg-zinc-50 transition-colors cursor-pointer no-underline"
                        >
                          {inner}
                        </Link>
                      );
                    }
                    return (
                      <div
                        key={n.id}
                        className="flex items-start gap-3 p-3.5"
                      >
                        {inner}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="shrink-0 px-4 py-2.5 border-t border-zinc-100 flex items-center justify-between bg-zinc-50/50">
              <Link
                href="/account/notifications"
                onClick={onClose}
                className="text-xs font-bold text-primary hover:underline"
              >
                Xem tất cả
              </Link>
              <Link
                href="/account/settings"
                onClick={onClose}
                className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 hover:text-zinc-900"
              >
                <Settings className="h-3 w-3" />
                Cài đặt
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}