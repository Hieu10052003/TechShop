"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils";
import type { SectionBanner } from "@/types/product-section";

interface SideBannerStackProps {
  banners: [SectionBanner, SectionBanner];
}

/**
 * Stack 2 banner dọc (height = 1fr / 1fr) — CellphoneS-style.
 * Mỗi banner có:
 *  - gradient bg + image overlay
 *  - badge góc trên trái
 *  - subtitle / title / description
 *  - CTA pill
 *
 * Sticky khi scroll để luôn full visible ở desktop.
 */
export const SideBannerStack = React.forwardRef<HTMLDivElement, SideBannerStackProps>(
  function SideBannerStack({ banners }, ref) {
    return (
      <div
        ref={ref}
        className="flex flex-col gap-4 h-full"
        aria-label="Banner quảng cáo"
      >
        {banners.map((banner, i) => (
          <SideBanner key={i} banner={banner} />
        ))}
      </div>
    );
  }
);

function SideBanner({ banner }: { banner: SectionBanner }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02 }}
      className="group relative flex-1 min-h-[260px] overflow-hidden rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.06)]"
      aria-label={`Banner: ${banner.title}`}
    >
      <Link href={banner.ctaHref} className="block h-full">
        {/* Gradient bg */}
        <div
          className="absolute inset-0"
          style={{ background: banner.gradient }}
          aria-hidden="true"
        />

        {/* Image overlay */}
        <div className="absolute inset-0">
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            sizes="(max-width: 1024px) 100vw, 18vw"
            className={cn(
              "object-cover opacity-90 transition-transform duration-700",
              "group-hover:scale-110"
            )}
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
        </div>

        {/* Decorative shapes */}
        <div
          className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-end p-4 md:p-5 text-white">
          {banner.badge && (
            <span
              className={cn(
                "absolute top-3 left-3 inline-flex items-center gap-1",
                "rounded-full bg-white/95 px-2 py-0.5",
                "text-[10px] font-black uppercase tracking-wider text-[#E11B22]",
                "shadow-md"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11B22] animate-pulse" />
              {banner.badge}
            </span>
          )}

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-white/85 mb-1">
              {banner.subtitle}
            </p>
            <h3 className="text-lg md:text-xl font-black leading-tight mb-2 drop-shadow-md">
              {banner.title}
            </h3>
            <p className="text-[11px] md:text-xs text-white/80 leading-relaxed mb-3 line-clamp-2 max-w-[220px]">
              {banner.description}
            </p>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5",
                "text-xs font-bold text-[#E11B22]",
                "shadow-md transition-all duration-300 group-hover:gap-2.5"
              )}
            >
              {banner.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </motion.div>
        </div>

        <div
          className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-white/10"
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}
