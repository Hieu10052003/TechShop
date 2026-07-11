"use client";

import type { HotProduct } from "@/types/megamenu";
import { HotProductChip } from "./HotProductChip";

interface Props {
  title: string;
  products: HotProduct[];
}

export function HotProductSection({ title, products }: Props) {
  return (
    <section className="space-y-3">
      <h3 className="text-[24px] font-bold text-neutral-900 tracking-tight">
        {title}
      </h3>
      {products.length === 0 ? (
        <p className="text-xs text-neutral-400 italic py-4">Đang cập nhật…</p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {products.map((product) => (
            <HotProductChip key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}