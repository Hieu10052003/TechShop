"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Heart, Share2, Maximize2 } from "lucide-react";
import { cn } from "@/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  discount?: number;
}

export function ProductGallery({ images, productName, discount }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isZoomed, setIsZoomed] = React.useState(false);
  const [zoomOrigin, setZoomOrigin] = React.useState({ x: 50, y: 50 });
  const [isLightboxOpen, setIsLightboxOpen] = React.useState(false);
  const imageRef = React.useRef<HTMLDivElement>(null);

  const goPrev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const goNext = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="flex gap-3">
      {/* Vertical thumbnails — desktop */}
      <div className="hidden md:flex flex-col gap-2.5 w-20 shrink-0">
        {images.map((img, i) => (
          <motion.button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className={cn(
              "relative aspect-square w-full overflow-hidden rounded-2xl border-2 bg-white transition-all duration-200",
              activeIndex === i
                ? "border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/10"
                : "border-zinc-200 opacity-60 hover:opacity-100 hover:border-zinc-300"
            )}
            aria-label={`Xem ảnh ${i + 1}`}
            aria-current={activeIndex === i}
          >
            <Image
              src={img}
              alt={`${productName} - ${i + 1}`}
              fill
              sizes="80px"
              className="object-cover"
              unoptimized
            />
          </motion.button>
        ))}
      </div>

      {/* Main image */}
      <div className="flex-1 min-w-0">
        <div
          ref={imageRef}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
          className="group relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-white via-zinc-50/50 to-zinc-100/30 shadow-lg shadow-zinc-200/50 border border-zinc-100"
        >
          {/* Discount badge — gradient pill */}
          {discount !== undefined && discount > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -8 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="absolute top-4 left-4 z-10"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/40 blur-md rounded-full" />
                <div className="relative bg-primary text-primary-foreground rounded-full px-3 py-1.5 shadow-lg shadow-primary/30 ring-1 ring-white/20">
                  <span className="text-xs font-black tracking-tight">-{discount}%</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Top actions — glass pill stack */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <ActionButton icon={Heart} label="Yêu thích" />
            <ActionButton icon={Share2} label="Chia sẻ" />
            <ActionButton
              icon={Maximize2}
              label="Xem ảnh lớn"
              onClick={() => setIsLightboxOpen(true)}
            />
          </div>

          {/* Image with zoom + transition */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={images[activeIndex]}
                alt={`${productName} - ảnh ${activeIndex + 1}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className={cn(
                  "object-cover transition-transform duration-700 ease-out",
                  isZoomed && "scale-[2]"
                )}
                style={
                  isZoomed
                    ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }
                    : undefined
                }
                unoptimized
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle vignette */}
          <div
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_60%,rgba(0,0,0,0.04)_100%)]"
            aria-hidden="true"
          />

          {/* Bottom controls — glass bar */}
          <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-lg ring-1 ring-zinc-200/50 transition-all hover:bg-white hover:scale-110 active:scale-95"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-5 w-5 text-zinc-800" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900/85 backdrop-blur-md text-white px-3.5 py-1.5 ring-1 ring-white/10">
              <span className="text-xs font-bold tabular-nums">
                {activeIndex + 1} / {images.length}
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-lg ring-1 ring-zinc-200/50 transition-all hover:bg-white hover:scale-110 active:scale-95"
              aria-label="Ảnh tiếp"
            >
              <ChevronRight className="h-5 w-5 text-zinc-800" />
            </button>
          </div>

          {/* Zoom hint — only desktop */}
          {!isZoomed && (
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900/90 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-2 shadow-xl ring-1 ring-white/10">
                <Expand className="h-3.5 w-3.5" />
                Di chuột để phóng to
              </div>
            </div>
          )}
        </div>

        {/* Mobile horizontal thumbnails */}
        <div className="md:hidden mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={cn(
                "relative shrink-0 h-16 w-16 overflow-hidden rounded-xl border-2 transition-all",
                activeIndex === i
                  ? "border-primary shadow-md shadow-primary/20"
                  : "border-zinc-200 opacity-60"
              )}
              aria-label={`Xem ảnh ${i + 1}`}
            >
              <Image
                src={img}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
                unoptimized
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox — fullscreen image viewer */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors"
              aria-label="Đóng"
            >
              <ChevronRight className="h-6 w-6 rotate-45" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl aspect-square"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[activeIndex]}
                alt={`${productName} - ảnh ${activeIndex + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain"
                unoptimized
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-lg ring-1 ring-zinc-200/50 text-zinc-700 hover:text-primary transition-colors"
    >
      <Icon className="h-4.5 w-4.5" />
    </motion.button>
  );
}