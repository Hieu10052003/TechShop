"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ShieldCheck, Package, MessageSquare } from "lucide-react";
import { ShopLogo } from "@/components/common/ShopLogo";
import { spring } from "@/utils/motion";

interface AuthLayoutProps {
  children: React.ReactNode;
  /** Side visual content (per-page) */
  sideTitle: string;
  sideDescription: string;
}

const PERKS = [
  { icon: ShieldCheck, label: "Thanh toán bảo mật chuẩn PCI DSS" },
  { icon: Package, label: "Đổi trả miễn phí trong 30 ngày" },
  { icon: MessageSquare, label: "Hỗ trợ trực tuyến 24/7" },
];

export function AuthLayout({ children, sideTitle, sideDescription }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* LEFT - Form */}
      <div className="flex flex-col px-6 md:px-12 lg:px-16 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors self-start"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Về trang chủ
        </Link>

        <div className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring.smooth}
            className="w-full max-w-sm"
          >
            {children}
          </motion.div>
        </div>

        <p className="text-[11px] text-zinc-400 text-center">
          © {new Date().getFullYear()} TechShop. All rights reserved.
        </p>
      </div>

      {/* RIGHT - Visual side */}
      <div className="hidden lg:flex relative overflow-hidden bg-primary text-primary-foreground">
        {/* Decorative layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/85" aria-hidden="true" />
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <pattern id="auth-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#auth-grid)" />
        </svg>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-foreground/20 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-primary-foreground/15 rounded-full blur-3xl" aria-hidden="true" />

        <div className="relative z-10 flex flex-col items-start justify-between p-12 xl:p-16 w-full">
          <ShopLogo size="lg" variant="dark" />

          <div className="space-y-4 max-w-md">
            <h2 className="text-3xl xl:text-4xl font-black leading-[1.1] tracking-tight">
              {sideTitle}
            </h2>
            <p className="text-base text-primary-foreground/85 leading-relaxed">
              {sideDescription}
            </p>

            <ul className="space-y-3 pt-4">
              {PERKS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-primary-foreground/60">
            Đăng nhập để theo dõi đơn hàng, nhận ưu đãi thành viên và quản lý yêu thích.
          </p>
        </div>
      </div>
    </div>
  );
}
