"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/utils";
import { useAuthStore } from "@/store/auth";
import { spring } from "@/utils/motion";

const NAV_ITEMS = [
  { href: "/account", label: "Tổng quan", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "Đơn hàng của tôi", icon: Package, badge: "3" },
  { href: "/account/wishlist", label: "Yêu thích", icon: Heart },
  { href: "/account/addresses", label: "Sổ địa chỉ", icon: MapPin },
  { href: "/account/payment", label: "Phương thức thanh toán", icon: CreditCard },
  { href: "/account/notifications", label: "Thông báo", icon: Bell, badge: "2" },
];

export function AccountSidebar() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <aside className="rounded-2xl bg-white border border-zinc-100 overflow-hidden">
      {/* User info */}
      <div className="p-5 border-b border-zinc-100 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="flex items-center gap-3">
          <div className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-base">
            {user?.name?.[0]?.toUpperCase() ?? "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-zinc-900 truncate">
              {user?.name ?? "Khách"}
            </p>
            <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-primary font-bold">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
          Thành viên
        </div>
      </div>

      {/* Nav */}
      <nav className="p-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 px-3 h-10 rounded-xl text-sm font-semibold transition-colors my-0.5",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-zinc-700 hover:bg-zinc-50"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="active-account-nav"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-primary"
                  transition={spring.snappy}
                />
              )}
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold px-1 tabular-nums">
                  {item.badge}
                </span>
              )}
              {isActive && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-2 border-t border-zinc-100">
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 h-10 rounded-xl text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
