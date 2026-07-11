"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ProductCard } from "../ProductCard";
import type { Product } from "@/types";
import { cn } from "@/utils";

interface RelatedProductsProps {
  products: Product[];
  title?: string;
  subtitle?: string;
}

export function RelatedProducts({
  products,
  title = "Sản phẩm liên quan",
  subtitle,
}: RelatedProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  const checkScroll = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  React.useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (products.length === 0) return null;

  return (
    <section className="space-y-6">
      {/* Header với gradient underline */}
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.12em] text-primary">
            <Sparkles className="h-3 w-3 fill-current" />
            <span>{subtitle ?? "Có thể bạn thích"}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-zinc-900 mt-2 tracking-tight">
            {title}
          </h2>
          {/* Gradient underline */}
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-primary/30" />
        </div>

        <div className="hidden md:flex items-center gap-2">
          <ScrollButton
            direction="left"
            disabled={!canScrollLeft}
            onClick={() => scroll("left")}
          />
          <ScrollButton
            direction="right"
            disabled={!canScrollRight}
            onClick={() => scroll("right")}
          />
        </div>
      </div>

      <div className="relative -mx-4 px-4 md:mx-0 md:px-0">
        <div
          ref={scrollRef}
          className="flex gap-3 md:gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide scroll-smooth"
        >
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="shrink-0 w-[calc(50%-6px)] md:w-[calc(33.333%-8px)] lg:w-[calc(25%-12px)] snap-start"
            >
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrollButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Trước" : "Sau"}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-zinc-200",
        "transition-all duration-300",
        disabled
          ? "opacity-30 cursor-not-allowed text-zinc-400"
          : "hover:bg-primary hover:border-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/25"
      )}
    >
      <Icon className="h-4 w-4" />
    </motion.button>
  );
}