"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Gamepad2,
  Zap,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  Plus,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { MOCK_PRODUCTS } from "@/data/products";
import { formatPrice, cn } from "@/utils";
import { useCartStore, useWishlistStore } from "@/store";
import type { Product } from "@/types";

const TABS = [
  { id: "trending", label: "Xu hướng", icon: TrendingUp, color: "from-blue-500 to-cyan-500" },
  { id: "top-deals", label: "Top Deals", icon: Zap, color: "from-rose-500 to-pink-500" },
  { id: "gaming", label: "Gaming", icon: Gamepad2, color: "from-violet-500 to-purple-500" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function filterByTab(tab: TabId): Product[] {
  if (tab === "trending") {
    return [...MOCK_PRODUCTS]
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 8);
  }
  if (tab === "top-deals") {
    return [...MOCK_PRODUCTS]
      .filter((p) => p.discount >= 10)
      .sort((a, b) => b.discount - a.discount)
      .slice(0, 8);
  }
  // gaming — match tags or brand
  return MOCK_PRODUCTS.filter(
    (p) =>
      p.tags.some((t) => /gaming|game/i.test(t)) ||
      /MSI|Logitech|Razer|Asus/.test(p.brand.name)
  ).slice(0, 8);
}

export function TrendingSection() {
  const [active, setActive] = useState<TabId>("trending");
  const products = filterByTab(active);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section
      className="py-10 md:py-14 bg-background"
      aria-label="Xu hướng và sản phẩm hot"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary mb-1.5">
              <TrendingUp className="h-3 w-3" />
              Đang hot
            </span>
            <h2 className="text-xl md:text-2xl font-black text-foreground tracking-tight">
              Sản phẩm <span className="text-primary">đáng chú ý</span>
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              Cập nhật theo xu hướng mua sắm và đánh giá của khách hàng
            </p>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1.5 bg-muted/60 rounded-2xl p-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className={cn(
                    "h-9 px-3.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5",
                    isActive
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll area */}
        <div className="relative">
          {/* Arrows */}
          <button
            onClick={() => scroll("left")}
            aria-label="Trước"
            className="hidden md:flex absolute -left-3 top-1/3 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-card border border-border shadow-md hover:shadow-lg hover:border-primary/40 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Sau"
            className="hidden md:flex absolute -right-3 top-1/3 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-card border border-border shadow-md hover:shadow-lg hover:border-primary/40 transition-all"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-pl-4 pb-2 -mx-4 px-4"
          >
            {products.map((product, i) => (
              <div
                key={product.id}
                className="shrink-0 w-[240px] sm:w-[260px] md:w-[280px] snap-start"
              >
                <TrendingCard product={product} index={i} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function TrendingCard({ product, index }: { product: Product; index: number }) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWished = useWishlistStore((s) =>
    s.items.some((i) => i.product.id === product.id)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
      className="group relative h-full rounded-2xl bg-card border border-border/60 hover:border-primary/40 transition-all overflow-hidden hover:shadow-lg"
    >
      {/* Rank number */}
      <div className="absolute top-2 left-2 z-20 h-7 w-7 rounded-full bg-primary text-primary-foreground inline-flex items-center justify-center shadow-sm">
        <span className="text-xs font-black tabular-nums">
          #{index + 1}
        </span>
      </div>

      {/* Wishlist */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        className={cn(
          "absolute top-2 right-2 z-20 h-8 w-8 rounded-full inline-flex items-center justify-center transition-all active:scale-90",
          isWished
            ? "bg-primary text-primary-foreground"
            : "bg-white/80 backdrop-blur-sm text-zinc-500 hover:text-primary"
        )}
        aria-label={isWished ? "Bỏ yêu thích" : "Thêm yêu thích"}
      >
        <Heart
          className={cn("h-3.5 w-3.5", isWished && "fill-current")}
        />
      </button>

      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square bg-gradient-to-b from-white to-zinc-50 overflow-hidden"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="280px"
          className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
      </Link>

      {/* Body */}
      <div className="p-3.5 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="font-bold uppercase tracking-wider text-primary">
            {product.brand.name}
          </span>
          <span className="text-zinc-300">·</span>
          <span className="inline-flex items-center gap-0.5 text-amber-500 font-bold tabular-nums">
            <Star className="h-2.5 w-2.5 fill-current" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-tight hover:text-primary transition-colors min-h-[36px]">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-base font-black text-primary tabular-nums">
            {formatPrice(product.price)}
          </span>
          {product.discount > 0 && (
            <span className="text-[11px] text-zinc-400 line-through tabular-nums">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {product.discount > 0 && (
          <div className="flex items-center gap-1 text-[11px] font-bold text-rose-500">
            <Zap className="h-3 w-3 fill-current" />
            <span>Giảm {product.discount}%</span>
          </div>
        )}

        <Button
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
          className="mt-1 h-8 rounded-lg text-xs font-bold"
        >
          <Plus className="h-3.5 w-3.5" />
          Thêm vào giỏ
        </Button>
      </div>
    </motion.div>
  );
}