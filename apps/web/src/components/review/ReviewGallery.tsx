"use client";

import * as React from "react";
import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerifiedBadgeProps {
  /** What is being verified. Default: "Đã mua hàng" */
  label?: string;
  /** Variant. Default: "solid" */
  variant?: "solid" | "subtle" | "outline";
  size?: "xs" | "sm" | "md";
  className?: string;
}

const sizeMap = {
  xs: "text-[10px] h-4 px-1.5",
  sm: "text-xs h-5 px-2",
  md: "text-sm h-6 px-2.5",
} as const;

const variantMap = {
  solid: "bg-emerald-500 text-white",
  subtle: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  outline: "bg-white text-emerald-700 border border-emerald-300",
} as const;

/**
 * "Đã xác minh" badge for verified reviews/purchases.
 *
 * Usage:
 *   <VerifiedBadge />
 *   <VerifiedBadge label="Đã mua hàng" variant="solid" />
 */
export function VerifiedBadge({
  label = "Đã xác minh",
  variant = "subtle",
  size = "sm",
  className,
}: VerifiedBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-bold whitespace-nowrap",
        sizeMap[size],
        variantMap[variant],
        className
      )}
      role="status"
      aria-label={label}
    >
      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export interface ReviewImage {
  id: string;
  url: string;
  thumbnail?: string;
  alt: string;
}

interface ReviewGalleryProps {
  images: ReviewImage[];
  /** Max visible thumbnails before "+N" overflow. Default: 6 */
  maxVisible?: number;
  className?: string;
}

/**
 * Gallery of customer review images with lightbox.
 *
 * Usage:
 *   <ReviewGallery
 *     images={[
 *       { id: "1", url: "/reviews/1.jpg", alt: "iPhone 15 Pro" },
 *       { id: "2", url: "/reviews/2.jpg", alt: "iPhone 15 Pro" },
 *     ]}
 *   />
 */
export function ReviewGallery({ images, maxVisible = 6, className }: ReviewGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  const visible = images.slice(0, maxVisible);
  const overflow = images.length - maxVisible;

  return (
    <>
      <div className={cn("space-y-2", className)}>
        <h4 className="text-sm font-black text-zinc-900">
          Hình ảnh từ khách hàng ({images.length})
        </h4>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {visible.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setLightboxIndex(i)}
              className="group relative aspect-square rounded-lg overflow-hidden border border-zinc-200 hover:border-primary transition-colors"
              aria-label={`Xem ảnh ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.thumbnail ?? img.url}
                alt={img.alt}
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {i === visible.length - 1 && overflow > 0 && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-black">
                  +{overflow}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh đánh giá"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i ?? 0) > 0 ? i! - 1 : images.length - 1);
            }}
            className="absolute left-4 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center text-2xl"
            aria-label="Ảnh trước"
          >
            ‹
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => ((i ?? 0) + 1) % images.length);
            }}
            className="absolute right-4 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center text-2xl"
            aria-label="Ảnh sau"
          >
            ›
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[lightboxIndex].url}
            alt={images[lightboxIndex].alt}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm font-bold tabular-nums">
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
