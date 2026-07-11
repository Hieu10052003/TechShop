"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TopNav } from "@/components/megamenu/TopNav";

const HERO_SLIDES = [
  {
    id: "1",
    title: "iPhone 15 Pro Max",
    subtitle: "Titan. Bền bỉ. Đẳng cấp.",
    description: "Trải nghiệm chip A17 Pro mạnh mẽ nhất từ Apple",
    badge: "Hàng mới về",
    bgGradient: "from-zinc-950 via-zinc-900 to-zinc-800",
    image:
      "https://images.unsplash.com/photo-1592286927505-1def25115558?w=1200&q=80",
    alt: "iPhone 15 Pro Max",
    price: "37.990.000₫",
    originalPrice: "41.990.000₫",
    link: "/products/iphone-15-pro-max-256gb",
    cta: "Mua ngay",
  },
  {
    id: "2",
    title: "MacBook Pro M3 Pro",
    subtitle: "Sức mạnh không giới hạn",
    description: "Chip M3 Pro & M3 Max cho dân chuyên nghiệp",
    badge: "Độc quyền",
    bgGradient: "from-zinc-950 via-zinc-900 to-stone-800",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80",
    alt: "MacBook Pro M3",
    price: "49.990.000₫",
    originalPrice: "54.990.000₫",
    link: "/products/macbook-pro-14-m3-pro",
    cta: "Khám phá",
  },
  {
    id: "3",
    title: "Gaming Gear Pro",
    subtitle: "Trang bị cho chiến thắng",
    description: "Bộ sưu tập gaming gear đỉnh cao - LED RGB",
    badge: "Hot Deal -40%",
    bgGradient: "from-zinc-950 via-stone-900 to-zinc-800",
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1200&q=80",
    alt: "Gaming Setup",
    price: "Từ 1.290.000₫",
    originalPrice: "2.150.000₫",
    link: "/categories/gaming",
    cta: "Mua ngay",
  },
  {
    id: "4",
    title: "Sony WH-1000XM5",
    subtitle: "Âm thanh vượt trội",
    description: "Chống ồn tốt nhất thế giới - Pin 30 giờ",
    badge: "Best Seller",
    bgGradient: "from-zinc-950 via-neutral-900 to-stone-900",
    image:
      "https://images.unsplash.com/photo-1545127398-14699f92334b?w=1200&q=80",
    alt: "Sony Headphones",
    price: "7.990.000₫",
    originalPrice: "9.990.000₫",
    link: "/products/sony-wh-1000xm5",
    cta: "Đặt hàng",
  },
];

const MINI_BANNERS = [
  {
    id: "mb-1",
    title: "Laptop sinh viên",
    subtitle: "Giảm đến 5 triệu",
    badge: "Sinh viên",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    alt: "Laptop trên bàn học",
    link: "/categories/laptop",
  },
  {
    id: "mb-2",
    title: "Phụ kiện hot",
    subtitle: "Mua 1 tặng 1",
    badge: "Mới",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925de2cbb?w=800&q=80",
    alt: "Phụ kiện công nghệ",
    link: "/categories/accessories",
  },
];

const AUTOPLAY_MS = 6000;

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});
  const [progress, setProgress] = useState(0);

  const touchStartX = useRef<number | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Progress bar animation
  useEffect(() => {
    if (!isAutoPlaying) {
      setProgress(0);
      return;
    }
    setProgress(0);
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / AUTOPLAY_MS) * 100);
      setProgress(pct);
      if (pct >= 100) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [current, isAutoPlaying]);

  // Auto-play timer
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setTimeout(() => {
      next();
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [current, isAutoPlaying, next]);

  const goTo = (index: number) => {
    setIsAutoPlaying(false);
    setCurrent(index);
    setTimeout(() => setIsAutoPlaying(true), 12000);
  };

  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) prev();
      else next();
    }
    touchStartX.current = null;
  };

  const slide = HERO_SLIDES[current];

  return (
    <section
      className="relative py-4 bg-gradient-to-b from-muted/40 to-background"
      aria-label="Banner giới thiệu sản phẩm"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Sidebar Categories - Desktop only (CellphoneS style) */}
          <aside className="hidden lg:block lg:col-span-2 relative z-30">
            <TopNav />
          </aside>

          {/* Hero Slider */}
          <div className="lg:col-span-7">
            <div
              className="relative h-[380px] sm:h-[420px] md:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden shadow-xl shadow-primary/10"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Background Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  {!imageLoaded[current] && (
                    <div className="absolute inset-0 bg-muted animate-pulse" />
                  )}
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className={`object-cover transition-opacity duration-500 ${imageLoaded[current] ? "opacity-100" : "opacity-0"}`}
                    onLoad={() =>
                      setImageLoaded((p) => ({ ...p, [current]: true }))
                    }
                    priority={current === 0}
                    unoptimized
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} mix-blend-multiply opacity-90`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Decorative shapes */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                aria-hidden="true"
              >
                <div className="absolute top-10 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
                <div
                  className="absolute bottom-10 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float"
                  style={{ animationDelay: "1s" }}
                />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="container mx-auto px-6 md:px-12">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="max-w-xl text-white space-y-4"
                    >
                      <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs font-bold shadow-lg"
                      >
                        <Zap className="h-3 w-3 fill-yellow-300 text-yellow-300" aria-hidden="true" />
                        {slide.badge}
                      </motion.span>

                      <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.05] drop-shadow-2xl"
                      >
                        {slide.title}
                      </motion.h1>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl font-bold text-white/90"
                      >
                        {slide.subtitle}
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-sm md:text-base text-white/80 leading-relaxed hidden sm:block"
                      >
                        {slide.description}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-3 pt-1"
                      >
                        <Button
                          asChild
                          size="lg"
                          className="h-12 px-6 font-bold bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl"
                        >
                          <Link href={slide.link}>
                            {slide.cta}{" "}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </Button>
                        <Button
                          asChild
                          variant="ghost"
                          size="lg"
                          className="h-12 px-6 font-bold text-white border-2 border-white/40 hover:bg-white/15 hover:text-white hidden sm:inline-flex"
                        >
                          <Link href="/products">Chi tiết</Link>
                        </Button>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center gap-3 pt-2"
                      >
                        <div className="text-2xl md:text-3xl font-black text-white drop-shadow-lg">
                          {slide.price}
                        </div>
                        <span className="text-sm text-white/60 line-through">
                          {slide.originalPrice}
                        </span>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Arrows */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/30 transition-all border border-white/20"
                aria-label="Slide trước"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/30 transition-all border border-white/20"
                aria-label="Slide tiếp theo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Dots + progress bar */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className="group relative h-2 rounded-full transition-all duration-300 overflow-hidden"
                    aria-label={`Slide ${i + 1}`}
                  >
                    <span
                      className={`block transition-all duration-300 ${
                        i === current
                          ? "w-10 bg-white/30"
                          : "w-2 bg-white/50 group-hover:bg-white/80"
                      } h-2 rounded-full`}
                    />
                    {i === current && isAutoPlaying && (
                      <span
                        className="absolute inset-y-0 left-0 bg-white rounded-full transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - 3 mini banners với ảnh thực tế (desktop only) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-4">
            {MINI_BANNERS.map((mb) => (
              <Link
                key={mb.id}
                href={mb.link}
                className="group relative flex-1 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                aria-label={`${mb.title} - ${mb.subtitle}`}
              >
                {/* Ảnh thực tế */}
                <Image
                  src={mb.image}
                  alt={mb.alt}
                  fill
                  sizes="(max-width: 1200px) 25vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  unoptimized
                />

                {/* Gradient overlay - tăng từ dưới lên trái để text readable */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/45 to-black/15 group-hover:from-black/90 transition-colors duration-300" />

                {/* Decorative shapes */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="relative h-full min-h-[168px] p-5 flex flex-col justify-between text-white">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase tracking-wider">
                      {mb.badge}
                    </span>
                    <div className="h-8 w-8 rounded-full bg-white/15 backdrop-blur-md inline-flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-black tracking-tight leading-tight drop-shadow-lg">
                      {mb.title}
                    </h3>
                    <p className="text-sm font-bold text-white/90 mt-1 inline-flex items-center gap-1">
                      <span>{mb.subtitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </p>
                  </div>
                </div>
              </Link>
            ))}

            {/* Mini banner #3 — Flash Sale với ảnh thực tế */}
            <Link
              href="/flash-sale"
              className="group relative flex-1 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300"
              aria-label="Flash Sale - Giảm đến 50%"
            >
              <Image
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                alt="Flash Sale"
                fill
                sizes="(max-width: 1200px) 25vw, 20vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/90 via-rose-900/60 to-orange-900/30" />

              {/* Lightning overlay */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <Zap className="absolute top-1/2 -translate-y-1/2 right-4 h-24 w-24 fill-yellow-400/30 text-yellow-400/30 rotate-12" aria-hidden="true" />
              </div>

              <div className="relative h-full min-h-[150px] p-5 flex flex-col justify-between text-white">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-md bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/40 inline-flex items-center justify-center animate-pulse">
                    <Zap className="h-4 w-4 fill-yellow-300 text-yellow-300" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-yellow-300">
                    Flash Sale
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black tracking-tight leading-tight drop-shadow-lg">
                    Giảm đến 50%
                  </h3>
                  <p className="text-xs font-bold text-white/80 mt-1 inline-flex items-center gap-1">
                    <span>Mỗi ngày lúc 12:00</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}