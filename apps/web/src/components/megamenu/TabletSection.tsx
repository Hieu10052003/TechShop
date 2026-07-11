"use client";

import type { Brand, HotProduct } from "@/types/megamenu";
import { BrandCard } from "./BrandCard";
import { HotProductChip } from "./HotProductChip";

interface Props {
  brands: Brand[];
  hotProducts: HotProduct[];
}

export function TabletSection({ brands, hotProducts }: Props) {
  return (
    <section className="space-y-5">
      {brands.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
            Hãng máy tính bảng
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {brands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} compact />
            ))}
          </div>
        </div>
      )}
      {hotProducts.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
            Máy tính bảng HOT
          </h3>
          <div className="space-y-2">
            {hotProducts.map((product) => (
              <HotProductChip key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}