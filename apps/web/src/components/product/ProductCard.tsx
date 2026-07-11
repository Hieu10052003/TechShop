"use client";

import { useState, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star, Zap, PackageCheck, Stamp, Folder } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, cn } from "@/utils";
import { cardHover } from "@/utils/motion";
import { useCartStore, useWishlistStore } from "@/store";
import { toast } from "@/components/ui/toast";

/* ─────────────────────────────────────────────
   Variants
───────────────────────────────────────────── */
export type ProductCardVariant = "full" | "compact" | "section";

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: ProductCardVariant;
  /** Show cart/wishlist buttons — default true for "full" */
  showActions?: boolean;
}

/* ─────────────────────────────────────────────
   Badge components
───────────────────────────────────────────── */
function DiscountBadge({ discount }: { discount: number }) {
  return (
    <div className="absolute top-2 left-2 z-20">
      <div className="relative bg-primary text-primary-foreground rounded-md px-1.5 py-0.5 shadow-sm shadow-primary/30 ring-1 ring-white/10">
        <span className="text-xs font-extrabold leading-none tracking-tight">
          -{discount}%
        </span>
      </div>
    </div>
  );
}

function FlashSaleBadge() {
  return (
    <div className="absolute top-2 left-2 z-20">
      <div className="relative bg-primary text-primary-foreground rounded-md px-1.5 py-0.5 flex items-center gap-1 shadow-sm shadow-primary/30 ring-1 ring-white/10">
        <Zap className="h-3 w-3 fill-yellow-300 text-yellow-300" aria-hidden="true" />
        <span className="text-xs font-extrabold leading-none tracking-tight">
          Flash
        </span>
      </div>
    </div>
  );
}

function NewBadge() {
  return (
    <div className="absolute top-2 left-2 z-20">
      <div className="bg-white text-primary border border-primary rounded-md px-1.5 py-0.5 shadow-sm">
        <span className="text-xs font-extrabold leading-none tracking-tight">
          MỚI
        </span>
      </div>
    </div>
  );
}

function InstallmentCornerBadge() {
  return (
    <div className="absolute top-2 right-2 z-20">
      <div className="relative bg-zinc-900 text-white rounded-md px-1.5 py-0.5 shadow-sm ring-1 ring-white/10">
        <span className="text-[11px] font-extrabold leading-none tracking-tight">
          Trả góp 0%
        </span>
      </div>
    </div>
  );
}

function PromotionBadge({ discount }: { discount: number }) {
  return (
    <div className="absolute top-0 left-0 z-20">
      <div className="bg-primary text-primary-foreground rounded-tl-2xl rounded-br-md px-2 py-0.5 shadow-sm shadow-primary/20">
        <span className="text-xs font-extrabold leading-none tracking-tight">
          -{discount}%
        </span>
      </div>
    </div>
  );
}

function InstallmentBadge() {
  return (
    <div className="absolute top-0 right-0 z-20">
      <div className="bg-blue-600 text-white rounded-tr-2xl rounded-bl-md px-2 py-0.5 shadow-sm shadow-blue-600/20">
        <span className="text-[11px] font-extrabold leading-none tracking-tight">
          Trả góp 0%
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Price components
───────────────────────────────────────────── */
function PriceDisplay({
  price,
  originalPrice,
  discount,
  variant,
}: {
  price: number;
  originalPrice: number;
  discount: number;
  variant: ProductCardVariant;
}) {
  const priceColor =
    variant === "section" || variant === "compact"
      ? "text-primary"
      : "text-primary";

  if (variant === "section") {
    return (
      <div>
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-xl md:text-2xl font-black text-primary leading-none tracking-tight">
            {formatPrice(price)}
          </span>
          {discount > 0 && (
            <span className="text-xs text-zinc-400 line-through font-medium">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-baseline gap-2 flex-wrap">
        <span className="text-lg font-extrabold text-primary leading-none tracking-tight">
          {formatPrice(price)}
        </span>
        {discount > 0 && (
          <span className="text-xs text-zinc-400 line-through font-medium">
            {formatPrice(originalPrice)}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Tag chip — border-l accent đỏ
───────────────────────────────────────────── */
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center text-[11px] font-medium text-zinc-600 border-l-2 border-primary pl-1.5 leading-tight">
      {children}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Unified Product Card
───────────────────────────────────────────── */
export const ProductCard = memo(function ProductCard({
  product,
  index = 0,
  variant = "full",
  showActions,
}: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) =>
    s.items.some((i) => i.product.id === product.id)
  );
  const [imageLoaded, setImageLoaded] = useState(false);

  const primaryImage = product.images[0];
  const hasDiscount = product.discount > 0;
  const isFlashSale = product.isFlashSale;
  const isNew = product.isNew && !isFlashSale;
  const showDiscount = hasDiscount && !isFlashSale;
  const showInstallment = product.price >= 3000000;
  const savings = hasDiscount ? product.originalPrice - product.price : 0;

  const isSection = variant === "section";
  const isCompact = variant === "compact";
  const showActionsByDefault = !isSection && !isCompact;
  const shouldShowActions = showActions ?? showActionsByDefault;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.cart.add(product.name);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const wasWishlisted = isWishlisted;
    toggleWishlist(product);
    toast.wishlist[wasWishlisted ? "remove" : "add"](product.name);
  };

  // Variant-specific styles
  const cardClasses = cn(
    "group relative bg-white overflow-hidden flex flex-col h-full",
    // Border radius
    isSection ? "rounded-2xl" : "rounded-xl",
    // Border
    isSection
      ? "border border-[#E5E7EB]"
      : "border border-zinc-200/80",
    // Default shadow (section only)
    isSection && "shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
  );

  const padding = isSection ? "p-4" : "p-3.5";
  const gap = isSection ? "gap-2.5" : "gap-2";

  return (
    <motion.article
      initial={isSection ? { opacity: 0, y: 12 } : "rest"}
      whileInView={isSection ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-40px" }}
      transition={
        isSection
          ? {
              duration: 0.4,
              delay: Math.min(index * 0.05, 0.4),
              ease: [0.22, 1, 0.36, 1],
            }
          : undefined
      }
      whileHover={isSection ? { y: -6 } : "hover"}
      whileTap={!isSection ? "tap" : undefined}
      variants={!isSection ? cardHover : undefined}
      className={cn(
        cardClasses,
        isSection && "hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-[#E11B22]/30 transition-[box-shadow,border-color] duration-300"
      )}
    >
      {/* ── BADGE ZONE ── */}
      {showDiscount && !isSection && <DiscountBadge discount={product.discount} />}
      {showDiscount && isSection && <PromotionBadge discount={product.discount} />}
      {isFlashSale && <FlashSaleBadge />}
      {isNew && <NewBadge />}
      {showInstallment && !isSection && <InstallmentCornerBadge />}
      {showInstallment && isSection && <InstallmentBadge />}

      {/* ── IMAGE ZONE ── */}
      <Link
        href={`/products/${product.slug}`}
        className={cn(
          "relative overflow-hidden block",
          isSection
            ? "aspect-square w-full mb-3 rounded-xl bg-gradient-to-b from-[#FAFAFA] to-white"
            : "aspect-square bg-gradient-to-b from-white to-zinc-50"
        )}
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-zinc-100 animate-pulse" />
        )}

        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_55%,rgba(0,0,0,0.03)_100%)] pointer-events-none"
          aria-hidden="true"
        />

        <Image
          src={primaryImage}
          alt={product.name}
          fill
          sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, 25vw"
          className={cn(
            "object-contain p-3 transition-all duration-500 ease-out",
            isSection
              ? "group-hover:scale-105"
              : "group-hover:scale-[1.04]",
            imageLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
          unoptimized
        />
      </Link>

      {/* ── CONTENT ZONE ── */}
      <div className={cn(padding, "flex flex-col flex-1", gap)}>
        {/* Category chip — hidden in section/compact */}
        {!isSection && !isCompact && product.category?.name ? (
          <Link
            href={`/categories/${product.category.slug}`}
            className="inline-flex items-center gap-1 self-start px-1.5 py-0.5 rounded-md bg-zinc-100 hover:bg-primary/10 hover:text-primary border border-zinc-200 text-[11px] font-bold uppercase tracking-wider text-zinc-600 hover:border-primary/30 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Folder className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{product.category.name}</span>
          </Link>
        ) : null}

        {/* Brand row */}
        {!isCompact && (
          <div className="flex items-center justify-between gap-2 min-h-[14px]">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-primary/80">
              {product.brand?.name ?? "Chính hãng"}
            </span>
            {!isSection && (
              product.stock > 0 ? (
                <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Còn hàng
                </span>
              ) : (
                <span className="text-[11px] font-medium text-zinc-400">Hết hàng</span>
              )
            )}
          </div>
        )}

        {/* Title */}
        <Link href={`/products/${product.slug}`} className="block">
          <h3
            className={cn(
              "font-semibold text-zinc-900 leading-[1.4] line-clamp-2 min-h-[40px]",
              isSection ? "text-[13px] md:text-sm" : "text-sm",
              isSection
                ? "group-hover:text-[#E11B22] transition-colors duration-200"
                : "hover:text-primary transition-colors"
            )}
          >
            {product.name}
          </h3>
        </Link>

        {/* Rating row */}
        <div className="flex items-center gap-1.5 text-[11px]">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "h-3 w-3",
                  s <= Math.round(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-zinc-200 text-zinc-200"
                )}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="font-semibold text-zinc-700">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-zinc-400">·</span>
          <span className="text-zinc-500">{product.reviewCount} đánh giá</span>
        </div>

        {/* Price */}
        <PriceDisplay
          price={product.price}
          originalPrice={product.originalPrice}
          discount={product.discount}
          variant={variant}
        />

        {/* Installment */}
        {showInstallment && !isSection && !isCompact && (
          <p className="text-[11px] text-zinc-600 leading-tight">
            hoặc{" "}
            <span className="font-bold text-zinc-900">
              {Math.ceil(product.price / 12).toLocaleString("vi-VN")}đ
            </span>
            /tháng
          </p>
        )}

        {/* Savings highlight */}
        {hasDiscount && savings > 0 && !isSection && !isCompact && (
          <p className="text-[11px] text-primary font-semibold">
            Tiết kiệm {formatPrice(savings)}
          </p>
        )}

        {/* Tags - divider trên */}
        {!isSection && !isCompact && product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-x-2.5 gap-y-1 pt-2 mt-auto border-t border-zinc-100">
            {product.tags.slice(0, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}

        {/* Action buttons */}
        {shouldShowActions && (
          <div className="flex items-stretch gap-1.5 pt-1">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={cn(
                "flex-1 h-9 rounded-lg",
                "bg-primary text-primary-foreground hover:bg-primary/90",
                "text-xs font-bold",
                "flex items-center justify-center gap-1.5",
                "shadow-sm shadow-primary/20 hover:shadow-md hover:shadow-primary/30",
                "transition-all duration-200 active:scale-[0.97]",
                "disabled:bg-zinc-300 disabled:shadow-none disabled:cursor-not-allowed"
              )}
              aria-label="Thêm vào giỏ hàng"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{product.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}</span>
            </button>

            <button
              onClick={handleToggleWishlist}
              className={cn(
                "w-9 h-9 rounded-lg flex items-center justify-center",
                "transition-all duration-200 active:scale-90",
                isWishlisted
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : "bg-white border border-zinc-200 text-zinc-500 hover:text-primary hover:border-primary/40"
              )}
              aria-label={isWishlisted ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}
            >
              <Heart
                className={cn(
                  "h-4 w-4 transition-transform",
                  isWishlisted && "fill-current scale-110"
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        {/* Trust row - hidden in compact/section */}
        {!isSection && !isCompact && (
          <div className="flex items-center gap-2.5 pt-1 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-0.5">
              <PackageCheck className="h-2.5 w-2.5 text-emerald-600" aria-hidden="true" />
              Giao nhanh
            </span>
            <span className="w-px h-2.5 bg-zinc-200" />
            <span className="inline-flex items-center gap-0.5">
              <Stamp className="h-2.5 w-2.5 text-blue-600" aria-hidden="true" />
              Bảo hành chính hãng
            </span>
          </div>
        )}
      </div>
    </motion.article>
  );
});
