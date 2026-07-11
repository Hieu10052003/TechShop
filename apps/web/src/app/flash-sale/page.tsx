"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
  Flame,
  Tag,
  Timer,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product";
import { MOCK_PRODUCTS } from "@/data/products";
import { cn, formatPrice } from "@/utils";

function useCountdown(targetMs: number) {
  const [diff, setDiff] = React.useState(targetMs - Date.now());

  React.useEffect(() => {
    const id = setInterval(() => {
      setDiff(Math.max(0, targetMs - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { h, m, s, total: diff };
}

export default function FlashSalePage() {
  // Set target = today 22:00
  const target = React.useMemo(() => {
    const d = new Date();
    d.setHours(22, 0, 0, 0);
    if (d.getTime() < Date.now()) {
      d.setDate(d.getDate() + 1);
    }
    return d.getTime();
  }, []);

  const { h, m, s, total } = useCountdown(target);

  const flashProducts = React.useMemo(
    () =>
      [...MOCK_PRODUCTS]
        .filter((p) => p.discount > 0)
        .sort((a, b) => b.discount - a.discount)
        .slice(0, 24),
    []
  );

  const superHot = flashProducts.slice(0, 4);
  const bestDeals = flashProducts.slice(4, 16);
  const moreDeals = flashProducts.slice(16);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-600 via-rose-500 to-pink-500 text-white">
        {/* Decorative shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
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
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs font-bold uppercase tracking-[0.12em] mb-3">
                <Zap className="h-3 w-3 fill-yellow-300 text-yellow-300" />
                Flash sale 12:00 - 22:00
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
                <span className="block">FLASH SALE</span>
                <span className="block text-yellow-300">GIẢM ĐẾN 50%</span>
              </h1>
              <p className="text-rose-100 mt-3 max-w-md">
                Hàng nghìn sản phẩm giảm giá sốc. Số lượng có hạn, nhanh tay kẻo
                hết!
              </p>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-2 md:gap-3 self-start md:self-end">
              <CountdownBox label="Giờ" value={h} />
              <span className="text-3xl font-black text-yellow-300">:</span>
              <CountdownBox label="Phút" value={m} />
              <span className="text-3xl font-black text-yellow-300">:</span>
              <CountdownBox label="Giây" value={s} />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-8 md:py-12">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatCard
            icon={Zap}
            label="Sản phẩm"
            value={flashProducts.length.toString()}
            color="bg-rose-50 text-rose-600"
          />
          <StatCard
            icon={Flame}
            label="Đã bán"
            value="2.4K+"
            color="bg-amber-50 text-amber-600"
          />
          <StatCard
            icon={Tag}
            label="Giảm tối đa"
            value="50%"
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            icon={Timer}
            label="Còn lại"
            value={total > 0 ? `${Math.floor(total / 60000)}p` : "Đã hết"}
            color="bg-blue-50 text-blue-600"
          />
        </div>

        {/* Super hot deals */}
        <div className="mb-10">
          <SectionHeader
            icon={Flame}
            title="Siêu hot"
            subtitle="Số lượng có hạn, săn ngay!"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {superHot.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: Math.min(i * 0.05, 0.2) }}
              >
                <HotDealCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Best deals */}
        <div className="mb-8">
          <SectionHeader
            icon={Sparkles}
            title="Deal hời nhất"
            subtitle="Giảm sâu, đáng mua nhất"
            viewAllHref="/products?sort=discount"
          />
          <ProductGrid
            products={bestDeals}
            columns={4}
          />
        </div>

        {/* More deals */}
        {moreDeals.length > 0 && (
          <div className="mb-8">
            <SectionHeader
              icon={Tag}
              title="Thêm deal hấp dẫn"
              subtitle="Cập nhật liên tục"
            />
            <ProductGrid
              products={moreDeals}
              columns={4}
            />
          </div>
        )}

        {/* CTA */}
        <div className="rounded-2xl bg-zinc-900 text-white p-6 md:p-8 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl" />
          <div className="relative">
            <Clock className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
            <h3 className="text-2xl md:text-3xl font-black tracking-tight">
              Đừng bỏ lỡ cơ hội!
            </h3>
            <p className="text-zinc-400 mt-2">
              Đăng ký nhận thông báo để không bỏ lỡ flash sale tiếp theo
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-xl font-bold mt-5"
            >
              <Link href="/promotions">
                Xem tất cả khuyến mãi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

function CountdownBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 inline-flex items-center justify-center mb-1">
        <span className="text-3xl md:text-4xl font-black tabular-nums">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <p className="text-[10px] font-extrabold uppercase tracking-wider text-rose-100">
        {label}
      </p>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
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
        <p className="text-base font-black text-zinc-900 tabular-nums">
          {value}
        </p>
      </div>
    </div>
  );
}

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  viewAllHref,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  viewAllHref?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-3 mb-5">
      <div>
        <h2 className="text-xl md:text-2xl font-black text-zinc-900 tracking-tight flex items-center gap-2">
          <Icon className="h-5 w-5 text-primary" />
          {title}
        </h2>
        <p className="text-xs md:text-sm text-zinc-500 mt-1">{subtitle}</p>
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:gap-2 transition-all"
        >
          Xem tất cả
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

function HotDealCard({ product }: { product: (typeof MOCK_PRODUCTS)[number] }) {
  const remaining = 50 - (parseInt(product.id) * 7) % 40;
  const total = 50;
  const pct = Math.max(5, Math.min(100, (remaining / total) * 100));

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block h-full rounded-2xl bg-white border-2 border-rose-200 hover:border-rose-400 hover:shadow-xl transition-all overflow-hidden"
    >
      <div className="relative aspect-square bg-gradient-to-b from-white to-rose-50/30">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-rose-500 text-white text-[10px] font-extrabold">
          -{product.discount}%
        </div>
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-yellow-300 text-rose-900 text-[10px] font-black inline-flex items-center gap-0.5">
          <Flame className="h-2.5 w-2.5 fill-current" />
          HOT
        </div>
      </div>

      <div className="p-3.5">
        <h3 className="text-sm font-bold text-zinc-900 line-clamp-2 min-h-[36px] leading-tight group-hover:text-rose-600 transition-colors">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-1.5 mt-2">
          <span className="text-base font-black text-rose-600 tabular-nums">
            {formatPrice(product.price)}
          </span>
          <span className="text-[11px] text-zinc-400 line-through tabular-nums">
            {formatPrice(product.originalPrice)}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-extrabold uppercase tracking-wider text-rose-600">
              Đã bán {total - remaining}/{total}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-rose-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="h-full bg-gradient-to-r from-rose-500 to-yellow-400"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}