"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useCartStore } from "@/store";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/utils";

interface SuggestedAddOnsProps {
  products: Product[];
  title?: string;
  subtitle?: string;
}

export function SuggestedAddOns({
  products,
  title = "Gợi ý mua kèm",
  subtitle = "Sản phẩm thường được mua cùng — giảm thêm 5% khi mua combo.",
}: SuggestedAddOnsProps) {
  const addItem = useCartStore((s) => s.addItem);
  const items = useCartStore((s) => s.items);
  const inCart = new Set(items.map((i) => i.id));

  return (
    <div className="rounded-2xl bg-white border border-zinc-100 p-5">
      <div className="mb-4">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
          Thường mua cùng
        </span>
        <h3 className="text-base font-black text-zinc-900 mt-0.5 tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 snap-x snap-mandatory scrollbar-hide">
        {products.map((product) => {
          const added = inCart.has(product.id);
          const savings = product.discount > 0 ? product.originalPrice - product.price : 0;
          return (
            <motion.div
              key={product.id}
              whileHover={{ y: -2 }}
              className="shrink-0 w-44 snap-start rounded-2xl border border-zinc-100 hover:border-zinc-200 hover:shadow-sm transition-all p-3 group"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden bg-zinc-50 mb-3">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="176px"
                  className="object-cover"
                  unoptimized
                />
                {product.discount > 0 && (
                  <div className="absolute top-1.5 left-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-md px-1.5 py-0.5 tabular-nums">
                    -{product.discount}%
                  </div>
                )}
              </div>

              <div className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug min-h-[32px] group-hover:text-primary transition-colors">
                {product.name}
              </div>

              <div className="mt-2 space-y-1.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-bold text-primary tabular-nums">
                    {formatPrice(product.price)}
                  </span>
                  {savings > 0 && (
                    <span className="text-[10px] text-zinc-400 line-through tabular-nums">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => addItem(product, 1)}
                  disabled={added}
                  className={cn(
                    "w-full h-7 rounded-lg text-[11px] font-bold transition-colors inline-flex items-center justify-center gap-1",
                    added
                      ? "bg-emerald-500 text-white"
                      : "bg-zinc-900 text-white hover:bg-primary"
                  )}
                  aria-label={added ? "Đã thêm vào giỏ" : `Thêm ${product.name} vào giỏ`}
                >
                  {added ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" /> Đã thêm
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" aria-hidden="true" /> Thêm vào giỏ
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}