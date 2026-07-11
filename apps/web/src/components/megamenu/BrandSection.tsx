"use client";

import type { Brand } from "@/types/megamenu";
import { BrandCard } from "./BrandCard";

interface Props {
  title: string;
  brands: Brand[];
  compact?: boolean;
}

export function BrandSection({ title, brands, compact = false }: Props) {
  return (
    <section className="space-y-3">
      <h3 className="text-[24px] font-bold text-neutral-900 tracking-tight">
        {title}
      </h3>
      <div
        className={
          compact
            ? "grid grid-cols-3 gap-3"
            : "grid grid-cols-3 gap-3"
        }
      >
        {brands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} compact={compact} />
        ))}
      </div>
    </section>
  );
}