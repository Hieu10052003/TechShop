"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Tag,
  Sparkles,
  Calendar,
  ArrowRight,
  Copy,
  Check,
  Clock,
  Percent,
  Gift,
  Zap,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  code: string;
  discount: string;
  expiry: string;
  image: string;
  category: string;
  href: string;
  featured?: boolean;
}

const PROMOTIONS: Promotion[] = [
  {
    id: "p1",
    title: "Flash Sale iPhone 15 Series",
    subtitle: "Giảm đến 30% toàn bộ dòng iPhone 15",
    description:
      "Cơ hội sở hữu iPhone 15 series với mức giá ưu đãi chưa từng có. Áp dụng cho iPhone 15, 15 Plus, 15 Pro và 15 Pro Max.",
    code: "IPHONE30",
    discount: "30%",
    expiry: "31/07/2024",
    image:
      "https://images.unsplash.com/photo-1592286927505-1def25115558?w=1200&q=80",
    category: "Điện thoại",
    href: "/products?category=dien-thoai&brand=apple",
    featured: true,
  },
  {
    id: "p2",
    title: "Laptop Gaming RTX 40 Series",
    subtitle: "Giảm 15% + Tặng chuột gaming",
    description:
      "Mua laptop gaming trang bị RTX 4060 trở lên, nhận ngay chuột Logitech G502 Hero giá trị 2 triệu.",
    code: "GAMING15",
    discount: "15%",
    expiry: "15/08/2024",
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
    category: "Laptop Gaming",
    href: "/products?category=laptop",
  },
  {
    id: "p3",
    title: "Tai nghe Sony - Apple",
    subtitle: "Trả góp 0% + Giảm 1 triệu",
    description:
      "Sony WH-1000XM5, AirPods Pro 2, AirPods Max — tất cả đều hỗ trợ trả góp 0% lãi suất 6 tháng.",
    code: "AUDIO0",
    discount: "1.000.000₫",
    expiry: "30/06/2024",
    image:
      "https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80",
    category: "Tai nghe",
    href: "/products?category=tai-nghe",
  },
  {
    id: "p4",
    title: "Voucher 200K cho thành viên mới",
    subtitle: "Đăng ký tài khoản nhận ngay",
    description:
      "Áp dụng cho đơn hàng từ 1 triệu. Tự động cộng vào tài khoản khi đăng ký thành viên.",
    code: "WELCOME200",
    discount: "200.000₫",
    expiry: "Vĩnh viễn",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    category: "Thành viên",
    href: "/auth/register",
  },
  {
    id: "p5",
    title: "Apple Watch giảm đến 25%",
    subtitle: "Series 9, Ultra 2 — Mới về",
    description:
      "Apple Watch Series 9 và Ultra 2 đang được giảm giá mạnh. Trả góp 0% với thẻ tín dụng.",
    code: "WATCH25",
    discount: "25%",
    expiry: "20/07/2024",
    image:
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800&q=80",
    category: "Đồng hồ",
    href: "/products?category=dong-ho",
  },
  {
    id: "p6",
    title: "Phụ kiện Apple chính hãng",
    subtitle: "Mua 1 tặng 1 — Áp dụng cuối tuần",
    description:
      "Mua cáp sạc, củ sạc, ốp lưng Apple chính hãng — Tặng ngay miếng dán cường lực hoặc AirTag.",
    code: "APPLEMUA1",
    discount: "Mua 1 tặng 1",
    expiry: "30/06/2024",
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    category: "Phụ kiện",
    href: "/products?category=phu-kien",
  },
  {
    id: "p7",
    title: "Tuần lễ Samsung Galaxy",
    subtitle: "Galaxy S24, Z Fold 5, Z Flip 5 — Giảm 20%",
    description:
      "Giảm giá toàn bộ flagship Samsung. Tặng Galaxy Buds Pro 2 cho đơn từ 20 triệu.",
    code: "GALAXY20",
    discount: "20%",
    expiry: "10/07/2024",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
    category: "Điện thoại",
    href: "/products?category=dien-thoai&brand=samsung",
  },
  {
    id: "p8",
    title: "Mua kèm giảm thêm 500K",
    subtitle: "Mua máy ảnh + ống kính giảm 500K",
    description:
      "Combo máy ảnh Sony, Canon, Fujifilm cùng ống kính bất kỳ — Giảm ngay 500K.",
    code: "CAMERA500",
    discount: "500.000₫",
    expiry: "25/07/2024",
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
    category: "Camera",
    href: "/products?category=camera",
  },
];

export default function PromotionsPage() {
  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        {/* Header */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.12em] mb-3">
            <Sparkles className="h-3 w-3" />
            Ưu đãi hấp dẫn
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Khuyến mãi & Voucher
          </h1>
          <p className="text-sm text-zinc-500 mt-2">
            Tổng hợp tất cả chương trình giảm giá, voucher và deal hot nhất
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatChip
            icon={Tag}
            label="Mã giảm giá"
            value={PROMOTIONS.length.toString()}
            color="bg-blue-50 text-blue-600"
          />
          <StatChip
            icon={Percent}
            label="Giảm tối đa"
            value="50%"
            color="bg-rose-50 text-rose-600"
          />
          <StatChip
            icon={Gift}
            label="Quà tặng"
            value="12+"
            color="bg-emerald-50 text-emerald-600"
          />
          <StatChip
            icon={Zap}
            label="Flash deal"
            value="3"
            color="bg-amber-50 text-amber-600"
          />
        </div>

        {/* Featured (first promotion) */}
        <FeaturedPromotion promo={PROMOTIONS[0]} />

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {PROMOTIONS.slice(1).map((promo, i) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.3) }}
            >
              <PromotionCard promo={promo} />
            </motion.div>
          ))}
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

function FeaturedPromotion({ promo }: { promo: Promotion }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl bg-zinc-900 text-white overflow-hidden relative"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto">
          <Image
            src={promo.image}
            alt={promo.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/80 via-zinc-900/40 to-transparent" />
        </div>
        <div className="relative p-6 md:p-8 flex flex-col justify-center">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl" />
          <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-extrabold uppercase tracking-wider mb-3">
            <Zap className="h-3 w-3 fill-current" />
            Hot
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
            {promo.title}
          </h2>
          <p className="text-zinc-300 mt-2">{promo.subtitle}</p>
          <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
            {promo.description}
          </p>
          <div className="flex items-center gap-2 mt-5 text-xs text-zinc-400">
            <Calendar className="h-3.5 w-3.5" />
            <span>HSD: {promo.expiry}</span>
          </div>
          <div className="flex items-center gap-2 mt-5">
            <Button
              asChild
              size="lg"
              className="rounded-xl font-bold"
            >
              <Link href={promo.href}>
                Mua ngay <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <CopyCodeButton code={promo.code} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PromotionCard({ promo }: { promo: Promotion }) {
  return (
    <div className="group h-full rounded-2xl bg-white border border-zinc-100 overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all flex flex-col">
      {/* Image */}
      <Link href={promo.href} className="block relative aspect-[16/9] overflow-hidden">
        <Image
          src={promo.image}
          alt={promo.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-extrabold uppercase tracking-wider">
          -{promo.discount}
        </div>
        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold">
          {promo.category}
        </div>
      </Link>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-base font-black text-zinc-900 leading-tight line-clamp-2">
          {promo.title}
        </h3>
        <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
          {promo.subtitle}
        </p>
        <div className="flex items-center gap-1.5 mt-3 text-[11px] text-zinc-500">
          <Clock className="h-3 w-3" />
          <span>HSD: {promo.expiry}</span>
        </div>

        <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
          <CopyCodeButton code={promo.code} compact />
          <Link
            href={promo.href}
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:gap-1.5 transition-all"
          >
            Chi tiết <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function CopyCodeButton({
  code,
  compact,
}: {
  code: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  if (compact) {
    return (
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-zinc-100 hover:bg-primary/10 hover:text-primary border border-dashed border-zinc-300 hover:border-primary/40 text-xs font-bold text-zinc-700 transition-colors"
      >
        {copied ? (
          <Check className="h-3 w-3" />
        ) : (
          <Copy className="h-3 w-3" />
        )}
        <span className="font-mono">{code}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 text-sm font-bold transition-colors"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span className="font-mono">{copied ? "Đã sao chép" : code}</span>
    </button>
  );
}