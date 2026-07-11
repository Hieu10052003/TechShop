"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Brand } from "@/types/megamenu";
import { cn } from "@/lib/utils";

export function BrandCard({ brand, compact = false }: { brand: Brand; compact?: boolean }) {
  const [errored, setErrored] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="relative"
    >
      <Link
        href={`/brands/${brand.slug}`}
        className={cn(
          "group/brand relative flex items-center justify-center w-full",
          "bg-white border border-[#E5E7EB] rounded-2xl",
          "transition-all duration-200",
          "hover:border-[#E11B22] hover:shadow-[0_4px_16px_rgba(225,27,34,0.08)]",
          compact ? "h-14 px-3" : "h-[62px] px-4 gap-3"
        )}
        aria-label={`Xem sản phẩm ${brand.name}`}
      >
        {!errored ? (
          <Image
            src={brand.logo}
            alt={brand.name}
            width={compact ? 32 : 48}
            height={compact ? 32 : 48}
            className="object-contain h-8 w-auto max-w-[60%] opacity-80 group-hover/brand:opacity-100 transition-opacity"
            onError={() => setErrored(true)}
            unoptimized
          />
        ) : (
          <span className="font-bold text-sm text-neutral-900 group-hover/brand:text-[#E11B22] transition-colors">
            {brand.name}
          </span>
        )}
        {brand.count && !compact && (
          <span className="absolute top-1.5 right-1.5 text-[9px] font-bold text-neutral-400 group-hover/brand:text-[#E11B22] transition-colors">
            {brand.count}
          </span>
        )}
      </Link>
    </motion.div>
  );
}