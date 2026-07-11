"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PriceRange } from "@/types/megamenu";
import { cn } from "@/lib/utils";

export function PriceFilter({ range, basePath }: { range: PriceRange; basePath: string }) {
  const params = new URLSearchParams();
  if (range.min !== undefined) params.set("min", String(range.min));
  if (range.max !== undefined) params.set("max", String(range.max));
  const href = `${basePath}${params.toString() ? `?${params}` : ""}`;

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link
        href={href}
        className={cn(
          "inline-flex items-center justify-center",
          "px-5 py-3 rounded-full",
          "border border-[#E5E7EB] bg-white",
          "text-xs font-semibold text-neutral-700",
          "transition-colors duration-200",
          "hover:bg-[#E11B22] hover:border-[#E11B22] hover:text-white"
        )}
      >
        {range.label}
      </Link>
    </motion.div>
  );
}