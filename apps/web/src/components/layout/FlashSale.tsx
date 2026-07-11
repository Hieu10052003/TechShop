"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Zap,
  Clock,
  ArrowRight,
  Flame,
  Sparkles,
  TrendingUp,
  Timer,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useFlashSaleProducts } from "@/hooks";
import { formatPrice, formatTimeRemaining, cn } from "@/utils";
import { FlashSaleProduct } from "@/types";

function CountdownTimer({ endTime }: { endTime: string }) {
  const [timeLeft, setTimeLeft] = useState(() => formatTimeRemaining(endTime));

  useEffect(() => {
    let mounted = true;
    const tick = () => {
      if (!mounted) return;
      if (document.visibilityState !== "visible") return;
      setTimeLeft(formatTimeRemaining(endTime));
    };
    const interval = setInterval(tick, 1000);
    const onVisChange = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      mounted = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [endTime]);

  const pad = (n: number) => String(n).padStart(2, "0");

  const units = [
    { value: pad(timeLeft.hours), label: "Giờ" },
    { value: pad(timeLeft.minutes), label: "Phút" },
    { value: pad(timeLeft.seconds), label: "Giây" },
  ];

  return (
    <div className="flex items-center gap-1.5 md:gap-2">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-1.5 md:gap-2">
          <div className="relative bg-white/95 backdrop-blur-sm text-zinc-900 rounded-2xl w-14 h-14 md:w-16 md:h-16 flex flex-col items-center justify-center shadow-lg shadow-black/20 overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={unit.value}
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="text-xl md:text-2xl font-black tabular-nums leading-none text-red-600"
              >
                {unit.value}
              </motion.span>
            </AnimatePresence>
            <span className="text-[8px] md:text-[9px] font-black uppercase opacity-60 mt-0.5 tracking-wider">
              {unit.label}
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-200/60" />
          </div>
          {i < units.length - 1 && (
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="text-white font-black text-xl md:text-2xl"
            >
              :
            </motion.span>
          )}
        </div>
      ))}
    </div>
  );
}

function FlashSaleCard({ product, index }: { product: FlashSaleProduct; index: number }) {
  const progressPercent = (product.soldQuantity / product.totalQuantity) * 100;
  const [imageLoaded, setImageLoaded] = useState(false);
  const isAlmostSoldOut = progressPercent >= 80;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-500"
    >
      {/* Discount ribbon */}
      <div className="absolute -top-px -right-px z-20">
        <div className="relative bg-gradient-to-br from-red-500 via-red-500 to-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl rounded-tr-2xl shadow-lg shadow-red-500/40 flex items-center gap-0.5">
          <Flame className="h-3 w-3 fill-current animate-pulse" />
          -{product.flashSaleDiscount}%
        </div>
        {index === 0 && (
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-yellow-300 rounded-full animate-ping" />
        )}
      </div>

      {/* Hot tag */}
      {index < 2 && (
        <div className="absolute top-2 left-2 z-10">
          <Badge className="bg-gradient-to-r from-yellow-400 to-amber-500 text-zinc-900 font-black text-[9px] px-1.5 py-0.5 rounded-md border-0 shadow-md">
            <Flame className="h-2.5 w-2.5 fill-current mr-0.5" /> HOT
          </Badge>
        </div>
      )}

      {/* Wishlist */}
      <button
        className="absolute top-2 right-12 z-10 w-7 h-7 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white hover:scale-110 transition-all duration-300"
        aria-label="Yêu thích"
        onClick={(e) => e.preventDefault()}
      >
        <Heart className="h-3.5 w-3.5 text-zinc-500 hover:text-red-500 hover:fill-red-500 transition-colors" />
      </button>

      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative aspect-square overflow-hidden bg-zinc-100"
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-100 via-zinc-50 to-zinc-100 animate-shimmer bg-[length:200%_100%]" />
        )}
        <motion.div
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={cn(
              "object-cover transition-opacity duration-500",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
            onLoad={() => setImageLoaded(true)}
            unoptimized
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      {/* Content */}
      <div className="p-3 space-y-2">
        {/* Brand */}
        <div className="flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5 text-red-500" />
          <span className="text-[9px] font-black text-red-600 uppercase tracking-widest">
            {product.brand.name}
          </span>
        </div>

        {/* Title */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-xs md:text-sm line-clamp-2 text-zinc-900 group-hover:text-red-600 transition-colors min-h-[32px] leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-end gap-2">
          <div className="text-base md:text-lg font-black text-red-600 tabular-nums leading-none">
            {formatPrice(product.flashSalePrice)}
          </div>
          <div className="text-[10px] text-zinc-400 line-through tabular-nums mb-0.5">
            {formatPrice(product.originalPrice)}
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="relative h-2 rounded-full bg-zinc-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progressPercent}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut", delay: index * 0.1 }}
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-500 via-orange-500 to-amber-400"
            />
            <motion.div
              animate={{ x: ["-100%", "400%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-6 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span
              className={cn(
                "font-black flex items-center gap-0.5",
                isAlmostSoldOut ? "text-amber-600" : "text-red-600"
              )}
            >
              {isAlmostSoldOut && <Timer className="h-2.5 w-2.5 animate-pulse" />}
              Đã bán {Math.round(progressPercent)}%
            </span>
            <span className="text-zinc-500 font-bold">
              Còn {product.totalQuantity - product.soldQuantity}
            </span>
          </div>
        </div>

        {/* Add to cart */}
        <motion.div whileTap={{ scale: 0.97 }}>
          <Button
            className="w-full h-8 text-xs font-black bg-gradient-to-r from-red-500 to-orange-500 hover:shadow-lg hover:shadow-red-500/40 border-0 relative overflow-hidden group/btn"
            size="sm"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
            <ShoppingCart className="h-3 w-3 mr-1 relative z-10" aria-hidden="true" />
            <span className="relative z-10">Mua ngay</span>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────
   Animated text — gradient sweep (chữ chạy trong viền gradient)
──────────────────────────────────────────────────────────── */
function GradientText({
  children,
  className,
  from = "from-yellow-200",
  via = "via-yellow-300",
  to = "to-amber-200",
}: {
  children: React.ReactNode;
  className?: string;
  from?: string;
  via?: string;
  to?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block bg-gradient-to-r bg-[length:200%_100%] bg-clip-text text-transparent animate-gradient",
        from,
        via,
        to,
        className
      )}
    >
      {children}
    </span>
  );
}

/* ────────────────────────────────────────────────────────────
   Background animated
──────────────────────────────────────────────────────────── */
function LightningBg() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -right-20 w-96 h-96 bg-yellow-300/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -80, 0], y: [0, 40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -left-20 w-96 h-96 bg-pink-400/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-fuchsia-400/20 rounded-full blur-3xl"
      />

      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
          style={{ left: `${10 + i * 15}%`, top: `${20 + (i % 3) * 30}%` }}
          className="absolute"
        >
          <Sparkles className="h-3 w-3 text-yellow-200" />
        </motion.div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Main section
──────────────────────────────────────────────────────────── */
function FlashSaleImpl() {
  const { data: products, isLoading } = useFlashSaleProducts();

  return (
    <section className="py-8 md:py-12" aria-label="Flash Sale">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl bg-gradient-to-br from-primary via-primary to-primary overflow-hidden shadow-2xl shadow-primary/30 relative"
        >
          <LightningBg />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left */}
            <div className="lg:col-span-4 xl:col-span-3 p-6 md:p-8 text-white relative">
              {/* Live badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-xs font-black uppercase tracking-wider mb-5 border border-white/30 relative overflow-hidden">
                <motion.span
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative inline-flex h-2 w-2"
                >
                  <span className="absolute inset-0 bg-yellow-300 rounded-full" />
                  <span className="absolute inset-0 bg-yellow-300 rounded-full animate-ping" />
                </motion.span>
                <span className="relative">
                  <GradientText>ĐANG DIỄN RA</GradientText>
                </span>
                <TrendingUp className="h-3 w-3 text-yellow-300" />
              </div>

              {/* Title */}
              <div className="flex items-start gap-3 mb-2">
                <motion.div
                  animate={{ rotate: [0, 12, -12, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <Zap
                    className="h-10 w-10 md:h-12 md:w-12 text-yellow-300 fill-yellow-300 drop-shadow-[0_0_12px_rgba(253,224,71,0.6)]"
                    aria-hidden="true"
                  />
                </motion.div>
                <div>
                  <h2 className="text-4xl md:text-5xl font-black leading-[0.95] tracking-tight">
                    Flash
                  </h2>
                  <h2 className="text-4xl md:text-5xl font-black leading-[0.95] tracking-tight">
                    <GradientText>Sale</GradientText>
                  </h2>
                </div>
              </div>

              <p className="text-sm text-white/85 mb-6 flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-orange-300 fill-orange-300" />
                <GradientText from="from-white" via="via-yellow-100" to="to-white">
                  Săn deal giá sốc · Chốt đơn nhanh tay
                </GradientText>
              </p>

              {products && products[0] && (
                <div className="space-y-3 mb-5">
                  <p className="text-xs font-black uppercase tracking-wider text-white/90 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Kết thúc trong
                  </p>
                  <CountdownTimer endTime={products[0].flashSaleEndTime} />
                </div>
              )}

              <Link
                href="/flash-sale"
                className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-foreground text-primary font-black text-sm hover:bg-yellow-300 hover:text-primary transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-yellow-300/40 hover:scale-105"
              >
                Xem tất cả
                <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>

              {/* Stats */}
              <div className="hidden lg:flex items-center gap-3 mt-8 pt-5 border-t border-white/15">
                <div>
                  <div className="text-xl font-black tabular-nums">
                    {products?.length ?? 0}
                  </div>
                  <div className="text-[10px] font-bold text-white/70 uppercase tracking-wider">
                    Sản phẩm
                  </div>
                </div>
                <div className="w-px h-8 bg-white/20" />
                <div>
                  <div className="text-xl font-black text-yellow-300">
                    -{Math.max(...(products?.map((p) => p.flashSaleDiscount) ?? [0]))}%
                  </div>
                  <div className="text-[10px] font-bold text-white/70 uppercase tracking-wider">
                    Giảm tối đa
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Products Grid */}
            <div className="lg:col-span-8 xl:col-span-9 bg-white p-4 md:p-6 rounded-t-3xl lg:rounded-t-none lg:rounded-r-3xl relative">
              <div className="hidden lg:block absolute -top-px -left-px w-12 h-12 bg-primary rounded-br-3xl" />
              <Sparkles className="hidden lg:block absolute top-3 left-3 h-4 w-4 text-white" />

              {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-zinc-50 rounded-2xl h-80 flex items-center justify-center"
                    >
                      <Loader2 className="h-6 w-6 text-zinc-300 animate-spin" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                  {products?.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                        ease: "easeOut",
                      }}
                    >
                      <FlashSaleCard product={product} index={index} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* Lazy-load FlashSale (heavy animations, IntersectionObserver-friendly).
   Skipped on first render → smaller initial bundle. */
import dynamic from "next/dynamic";
export const FlashSale = dynamic(
  () => Promise.resolve({ default: FlashSaleImpl }),
  {
    ssr: false,
    loading: () => (
      <section className="py-10 md:py-14 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="h-96 rounded-3xl bg-zinc-100 animate-pulse" aria-label="Đang tải Flash Sale..." />
        </div>
      </section>
    ),
  }
);