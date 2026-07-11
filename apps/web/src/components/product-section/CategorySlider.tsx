"use client";

import * as React from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils";
import type { SubCategory } from "@/types/product-section";

interface CategorySliderProps {
  items: SubCategory[];
}

/**
 * Slider danh mục nhỏ — horizontal Embla carousel.
 * Mỗi item 180x74, nền xám nhạt, hover trắng + shadow + translateY(-2).
 * Có nút prev/next, swipe được trên mobile.
 */
export function CategorySlider({ items }: CategorySliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: true,
    skipSnaps: true,
  });

  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(true);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  if (items.length === 0) return null;

  return (
    <div className="relative group/slider" aria-label="Danh mục nhỏ">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-2.5">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="shrink-0 w-[180px]"
            >
              <Link
                href={item.href}
                className={cn(
                  "group flex items-center gap-2.5 h-[74px] px-4 rounded-[14px]",
                  "bg-zinc-100 hover:bg-white",
                  "border border-transparent hover:border-[#E5E7EB]",
                  "shadow-none hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]",
                  "transition-all duration-300",
                  "hover:-translate-y-0.5"
                )}
                aria-label={`Danh mục ${item.label}`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm text-2xl shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="text-xs md:text-sm font-bold text-zinc-700 group-hover:text-[#E11B22] transition-colors line-clamp-1">
                  {item.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Prev/Next buttons */}
      {canScrollPrev && (
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Trước"
          className={cn(
            "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10",
            "h-10 w-10 inline-flex items-center justify-center rounded-full",
            "bg-white border border-[#E5E7EB] shadow-md",
            "hover:bg-[#E11B22] hover:text-white hover:border-[#E11B22]",
            "transition-all duration-200 active:scale-95"
          )}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}
      {canScrollNext && (
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Sau"
          className={cn(
            "absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10",
            "h-10 w-10 inline-flex items-center justify-center rounded-full",
            "bg-white border border-[#E5E7EB] shadow-md",
            "hover:bg-[#E11B22] hover:text-white hover:border-[#E11B22]",
            "transition-all duration-200 active:scale-95"
          )}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}