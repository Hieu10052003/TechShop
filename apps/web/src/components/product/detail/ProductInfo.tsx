"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, CreditCard, Sparkles, TrendingUp } from "lucide-react";
import { Rating, PriceTag, Badge, Breadcrumb } from "@/components/shared";
import { cn, formatPrice } from "@/utils";
import type { Product } from "@/types";
import type { ProductVariant, SelectedVariant } from "@/types/product";

interface ProductInfoProps {
  product: Product;
  variants: ProductVariant[];
  selectedVariants: SelectedVariant[];
  onVariantChange: (variant: SelectedVariant) => void;
  finalPrice: number;
  finalOriginalPrice: number;
}

export function ProductInfo({
  product,
  variants,
  selectedVariants,
  onVariantChange,
  finalPrice,
  finalOriginalPrice,
}: ProductInfoProps) {
  return (
    <div className="space-y-7">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: product.category.name, href: `/categories/${product.category.slug}` },
          { label: product.brand.name, href: `/brands/${product.brand.slug}` },
        ]}
      />

      {/* Brand + rating row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link
          href={`/brands/${product.brand.slug}`}
          className="group inline-flex items-center gap-2"
        >
          <span className="text-xs font-black uppercase tracking-[0.1em] text-zinc-500 group-hover:text-primary transition-colors">
            {product.brand.name}
          </span>
          <BadgeCheckMini />
        </Link>

        <motion.div
          whileHover={{ y: -1 }}
          className="inline-flex items-center gap-2 rounded-full bg-zinc-50 hover:bg-zinc-100 px-3 py-1.5 ring-1 ring-zinc-200/50 transition-colors"
        >
          <Rating value={product.rating} size="sm" />
          <span className="text-sm font-bold tabular-nums text-zinc-900">
            {product.rating.toFixed(1)}
          </span>
          <span className="w-px h-3 bg-zinc-300" />
          <span className="text-xs text-zinc-500 tabular-nums font-medium">
            {product.reviewCount.toLocaleString("vi-VN")} đánh giá
          </span>
        </motion.div>
      </div>

      {/* Title — big & bold */}
      <div>
        <h1 className="text-2xl md:text-3xl lg:text-[2.5rem] font-black text-zinc-900 leading-[1.15] tracking-tight">
          {product.name}
        </h1>
        <p className="text-sm md:text-base text-zinc-500 mt-2 leading-relaxed max-w-2xl">
          {product.shortDescription}
        </p>
      </div>

      {/* Badges row — softer */}
      <div className="flex items-center gap-2 flex-wrap">
        {product.isNew && (
          <motion.div whileHover={{ y: -1 }}>
            <Badge variant="ghost" size="md" className="border border-zinc-300 bg-white">
              <Sparkles className="h-3 w-3 text-primary" /> Mới
            </Badge>
          </motion.div>
        )}
        {product.isFeatured && (
          <motion.div whileHover={{ y: -1 }}>
            <Badge variant="primary" size="md">
              <Zap className="h-3 w-3 fill-current" /> Hot
            </Badge>
          </motion.div>
        )}
        {product.discount > 0 && (
          <motion.div whileHover={{ y: -1 }}>
            <Badge variant="destructive" size="md">
              <TrendingUp className="h-3 w-3" /> -{product.discount}%
            </Badge>
          </motion.div>
        )}
        <motion.div whileHover={{ y: -1 }}>
          <Badge variant="ghost" size="md" className="border border-zinc-300 bg-white">
            <CreditCard className="h-3 w-3" /> Trả góp 0%
          </Badge>
        </motion.div>
        {product.stock > 0 && product.stock < 20 && (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: [0.95, 1.02, 0.95] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Badge variant="warning" size="md">
              ⚡ Chỉ còn {product.stock}
            </Badge>
          </motion.div>
        )}
      </div>

      {/* Price block — hero card with gradient */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/8 via-primary/5 to-transparent border border-primary/15 p-5"
      >
        {/* Subtle bg pattern */}
        <div
          className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/8 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative">
          <PriceTag
            price={finalPrice}
            originalPrice={finalOriginalPrice}
            discount={product.discount}
            size="xl"
          />

          {/* Installment row */}
          <div className="flex items-center gap-2 mt-4 text-sm text-zinc-700">
            <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15">
              <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            </div>
            <span>
              Hoặc trả góp{" "}
              <span className="font-bold text-zinc-900 tabular-nums">
                {formatPrice(Math.ceil(finalPrice / 12))}
              </span>
              /tháng · 0% lãi suất
            </span>
          </div>
        </div>
      </motion.div>

      {/* Variants */}
      <div className="space-y-5 pt-2">
        {variants.map((variant) => (
          <VariantBlock
            key={variant.id}
            variant={variant}
            selected={selectedVariants.find((s) => s.variantId === variant.id)}
            onSelect={onVariantChange}
          />
        ))}
      </div>
    </div>
  );
}

function BadgeCheckMini() {
  return (
    <svg className="h-3.5 w-3.5 text-primary" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  );
}

function VariantBlock({
  variant,
  selected,
  onSelect,
}: {
  variant: ProductVariant;
  selected?: SelectedVariant;
  onSelect: (s: SelectedVariant) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-zinc-900">
          {variant.label}
          {selected && (
            <span className="ml-2 text-zinc-500 font-medium">— {selected.label}</span>
          )}
        </h3>
      </div>
      {variant.type === "color" ? (
        <div className="flex flex-wrap gap-2">
          {variant.options.map((opt) => {
            const isActive = selected?.optionId === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  onSelect({
                    variantId: variant.id,
                    optionId: opt.id,
                    label: opt.label,
                    priceModifier: opt.priceModifier,
                  })
                }
                disabled={!opt.inStock}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full border-2 px-3 py-2 transition-all duration-200",
                  isActive
                    ? "border-primary bg-primary/8 shadow-md shadow-primary/15"
                    : "border-zinc-200 hover:border-zinc-300",
                  !opt.inStock && "opacity-40 cursor-not-allowed"
                )}
                aria-pressed={isActive}
              >
                <span
                  className={cn(
                    "inline-block h-6 w-6 rounded-full border transition-all",
                    isActive ? "border-primary shadow-sm" : "border-zinc-200"
                  )}
                  style={{ backgroundColor: opt.hex }}
                />
                <span className="text-xs font-bold">{opt.label}</span>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {variant.options.map((opt) => {
            const isActive = selected?.optionId === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  onSelect({
                    variantId: variant.id,
                    optionId: opt.id,
                    label: opt.label,
                    priceModifier: opt.priceModifier,
                  })
                }
                disabled={!opt.inStock}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 transition-all duration-200",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50",
                  !opt.inStock && "opacity-40 cursor-not-allowed line-through"
                )}
                aria-pressed={isActive}
              >
                <span className="text-xs font-bold">{opt.label}</span>
                {opt.priceModifier > 0 && (
                  <span className="text-[10px] opacity-80 tabular-nums font-bold">
                    +{(opt.priceModifier / 1000000).toFixed(1)}tr
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}