"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Ticket,
  Copy,
  Check,
  Calendar,
  Tag,
  ShoppingBag,
  Gift,
  Search,
  Filter,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Star,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { MY_VOUCHERS, COLOR_MAP, type Voucher } from "@/data/vouchers";
import { formatPrice, cn } from "@/utils";

const TABS = [
  { id: "available", label: "Có thể dùng", icon: CheckCircle2, color: "text-emerald-600" },
  { id: "used", label: "Đã dùng", icon: Check, color: "text-zinc-500" },
  { id: "expired", label: "Hết hạn", icon: XCircle, color: "text-zinc-400" },
  { id: "all", label: "Tất cả", icon: Ticket, color: "text-primary" },
];

export default function VouchersPage() {
  const [activeTab, setActiveTab] = React.useState("available");
  const [search, setSearch] = React.useState("");
  const [copiedId, setCopiedId] = React.useState("");

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(""), 1500);
  };

  const filtered = React.useMemo(() => {
    let result = MY_VOUCHERS;

    if (activeTab !== "all") {
      result = result.filter((v) => v.status === activeTab);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (v) =>
          v.code.toLowerCase().includes(q) ||
          v.title.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeTab, search]);

  const counts = React.useMemo(() => {
    return {
      available: MY_VOUCHERS.filter((v) => v.status === "available").length,
      used: MY_VOUCHERS.filter((v) => v.status === "used").length,
      expired: MY_VOUCHERS.filter((v) => v.status === "expired").length,
      all: MY_VOUCHERS.length,
    };
  }, []);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-rose-600 via-pink-500 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>
        <Container className="relative py-10 md:py-14">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3 w-3 text-yellow-300" />
                Kho voucher
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05]">
                Voucher của tôi
              </h1>
              <p className="text-rose-100 mt-3 max-w-md">
                Sử dụng voucher để tiết kiệm thêm khi mua sắm. Cập nhật liên tục
                mỗi ngày.
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs uppercase tracking-wider text-rose-100 font-bold">
                Số voucher khả dụng
              </p>
              <p className="text-5xl md:text-6xl font-black text-yellow-300 tabular-nums">
                {counts.available}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-8 md:py-12">
        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <StatChip
            icon={CheckCircle2}
            label="Có thể dùng"
            value={counts.available}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatChip
            icon={Check}
            label="Đã dùng"
            value={counts.used}
            color="bg-blue-50 text-blue-600"
          />
          <StatChip
            icon={XCircle}
            label="Hết hạn"
            value={counts.expired}
            color="bg-zinc-100 text-zinc-500"
          />
          <StatChip
            icon={Gift}
            label="Tiết kiệm tối đa"
            value="2.5tr"
            color="bg-rose-50 text-rose-600"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide mb-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs font-bold transition-colors",
                  isActive
                    ? "bg-zinc-900 text-white"
                    : "bg-white border border-zinc-200 text-zinc-700"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", isActive ? "text-white" : tab.color)} />
                {tab.label}
                <span
                  className={cn(
                    "ml-1 px-1.5 py-0.5 rounded-full text-[10px] tabular-nums",
                    isActive ? "bg-white/20" : "bg-zinc-100"
                  )}
                >
                  {counts[tab.id as keyof typeof counts]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="rounded-2xl bg-white border border-zinc-100 p-3 mb-6">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
            <input
              type="search"
              placeholder="Tìm voucher theo mã, tên, danh mục..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
            />
          </div>
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-zinc-100 p-12 text-center">
            <Ticket className="h-12 w-12 text-zinc-300 mx-auto" />
            <p className="text-base font-bold text-zinc-900 mt-4">
              Không có voucher nào
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              Hãy tham gia các chương trình khuyến mãi để nhận voucher mới
            </p>
            <Button asChild className="rounded-xl mt-4">
              <Link href="/promotions">Khám phá khuyến mãi</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((voucher, i) => (
              <motion.div
                key={voucher.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
              >
                <VoucherCard
                  voucher={voucher}
                  copied={copiedId === voucher.id}
                  onCopy={() => handleCopy(voucher.code, voucher.id)}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Tips */}
        <div className="mt-10 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-5">
          <div className="flex items-start gap-3">
            <div className="shrink-0 h-10 w-10 rounded-xl bg-amber-500/20 inline-flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-sm font-black text-amber-900">
                Mẹo săn voucher
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-amber-800">
                <li>• Theo dõi fanpage TechShop để nhận voucher độc quyền</li>
                <li>• Đăng ký Smember để nhận voucher sinh nhật 500K</li>
                <li>• Mỗi đơn hàng thành công sẽ tặng voucher 50K cho lần sau</li>
                <li>• Voucher có hạn — sử dụng ngay khi có thể nhé!</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <p className="text-sm text-zinc-500 mb-3">Muốn tìm thêm voucher?</p>
          <Button asChild className="rounded-xl">
            <Link href="/promotions">
              Xem tất cả khuyến mãi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}

function StatChip({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-zinc-100 p-4 flex items-center gap-3">
      <div
        className={cn(
          "shrink-0 h-10 w-10 rounded-xl inline-flex items-center justify-center",
          color
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        <p className="text-base font-black text-zinc-900 tabular-nums">{value}</p>
      </div>
    </div>
  );
}

function VoucherCard({
  voucher,
  copied,
  onCopy,
}: {
  voucher: Voucher;
  copied: boolean;
  onCopy: () => void;
}) {
  const isActive = voucher.status === "available";
  const gradient = COLOR_MAP[voucher.iconColor];

  return (
    <div
      className={cn(
        "group relative rounded-2xl bg-white border-2 transition-all overflow-hidden",
        isActive
          ? "border-zinc-100 hover:border-primary/40 hover:shadow-lg"
          : "border-zinc-100 opacity-70"
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
        {/* Left — discount badge */}
        <div
          className={cn(
            "relative bg-gradient-to-br p-5 text-white flex flex-col items-center justify-center",
            gradient,
            !isActive && "grayscale"
          )}
        >
          <p className="text-[10px] uppercase tracking-wider font-extrabold opacity-80">
            Giảm
          </p>
          <p className="text-3xl font-black tabular-nums leading-none my-1">
            {voucher.type === "percent"
              ? `${voucher.discount}%`
              : voucher.type === "shipping"
              ? "Free"
              : formatPrice(voucher.discount)}
          </p>
          {voucher.type === "percent" && voucher.maxDiscount && (
            <p className="text-[10px] font-bold opacity-80">
              Tối đa {formatPrice(voucher.maxDiscount)}
            </p>
          )}
          {voucher.type === "fixed" && (
            <p className="text-[10px] font-bold opacity-80">VNĐ</p>
          )}

          {/* Decorative */}
          <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/20 rounded-full" />
        </div>

        {/* Right — content */}
        <div className="p-4 flex flex-col">
          <div className="flex items-start gap-2 mb-1.5">
            <h3 className="text-base font-black text-zinc-900 line-clamp-2 flex-1">
              {voucher.title}
            </h3>
            {voucher.status === "used" && (
              <span className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 text-[10px] font-extrabold">
                <Check className="h-2.5 w-2.5" />
                Đã dùng
              </span>
            )}
            {voucher.status === "expired" && (
              <span className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-500 text-[10px] font-extrabold">
                <XCircle className="h-2.5 w-2.5" />
                Hết hạn
              </span>
            )}
          </div>

          <p className="text-xs text-zinc-600 leading-relaxed mb-3">
            {voucher.description}
          </p>

          <div className="flex items-center gap-3 text-[11px] text-zinc-500 mb-3">
            <span className="inline-flex items-center gap-1">
              <Tag className="h-3 w-3" />
              {voucher.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              HSD: {new Date(voucher.expiresAt).toLocaleDateString("vi-VN")}
            </span>
          </div>

          <div className="mt-auto pt-3 border-t border-dashed border-zinc-200 flex items-center gap-2">
            <div
              className={cn(
                "flex-1 inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-dashed font-mono text-xs font-black",
                isActive
                  ? "border-primary/40 text-primary bg-primary/5"
                  : "border-zinc-300 text-zinc-500 bg-zinc-50"
              )}
            >
              <Ticket className="h-3.5 w-3.5" />
              {voucher.code}
            </div>
            {isActive ? (
              <Button
                onClick={onCopy}
                size="sm"
                className="rounded-lg font-bold"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Sao chép
                  </>
                )}
              </Button>
            ) : (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="rounded-lg"
              >
                <Link href="/products">
                  Mua sắm
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}