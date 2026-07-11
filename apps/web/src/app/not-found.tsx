"use client";

import Link from "next/link";
import {
  Home,
  Search,
  ShoppingBag,
  ArrowLeft,
  HelpCircle,
  Phone,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared";
import { MOCK_PRODUCTS } from "@/data/products";

const QUICK_LINKS = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/products", label: "Sản phẩm", icon: ShoppingBag },
  { href: "/search", label: "Tìm kiếm", icon: Search },
  { href: "/help", label: "Hỗ trợ", icon: HelpCircle },
];

export default function NotFound() {
  const suggestions = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white flex flex-col">
      <Container className="flex-1 flex flex-col items-center justify-center py-12">
        {/* Big 404 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="relative inline-block mb-6">
            <h1 className="text-[180px] sm:text-[220px] md:text-[280px] font-black leading-none text-transparent bg-gradient-to-br from-primary via-pink-500 to-purple-600 bg-clip-text select-none">
              404
            </h1>
            <motion.div
              animate={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-8 text-6xl"
            >
              🤔
            </motion.div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.12em] mb-3">
            Oops! Page not found
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">
            Không tìm thấy trang bạn yêu cầu
          </h2>
          <p className="text-sm text-zinc-500 mt-3 max-w-md mx-auto leading-relaxed">
            Trang bạn đang tìm có thể đã bị xoá, đổi tên hoặc tạm thời không
            khả dụng. Vui lòng kiểm tra lại đường dẫn.
          </p>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 mt-8"
        >
          <Button asChild size="lg" className="rounded-xl">
            <Link href="/">
              <Home className="h-4 w-4" />
              Về trang chủ
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-xl"
          >
            <Link href="/products">
              <ShoppingBag className="h-4 w-4" />
              Sản phẩm
            </Link>
          </Button>
        </motion.div>

        {/* Quick links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-10 max-w-2xl w-full">
          {QUICK_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-primary/10 inline-flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-bold text-zinc-900">
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Suggestions */}
        <div className="mt-12 w-full max-w-4xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-500">
              Có thể bạn đang tìm
            </h3>
            <Link
              href="/products"
              className="text-sm font-bold text-primary hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {suggestions.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="group block rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-md transition-all overflow-hidden"
              >
                <div className="relative aspect-square bg-zinc-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs font-bold text-zinc-900 line-clamp-2 leading-tight group-hover:text-primary transition-colors min-h-[32px]">
                    {p.name}
                  </p>
                  <p className="text-sm font-black text-rose-600 mt-1">
                    {(p.price).toLocaleString("vi-VN")}₫
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Help */}
        <div className="mt-10 text-center text-xs text-zinc-500">
          Cần trợ giúp? Liên hệ{" "}
          <a
            href="tel:18006868"
            className="text-primary font-bold hover:underline"
          >
            1800 6868
          </a>{" "}
          hoặc{" "}
          <a
            href="mailto:support@techshop.vn"
            className="text-primary font-bold hover:underline"
          >
            support@techshop.vn
          </a>
        </div>
      </Container>
    </div>
  );
}