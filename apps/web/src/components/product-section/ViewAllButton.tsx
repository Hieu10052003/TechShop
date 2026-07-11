"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/utils";

interface ViewAllButtonProps {
  href: string;
  label?: string;
  className?: string;
}

/**
 * Nút "Xem tất cả >" — nằm góc phải filter.
 * Hover: icon translateX(2px) + chữ đỏ.
 */
export function ViewAllButton({
  href,
  label = "Xem tất cả",
  className,
}: ViewAllButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-bold",
        "text-zinc-600 hover:text-[#E11B22]",
        "transition-colors duration-200",
        className
      )}
    >
      <span>{label}</span>
      <ChevronRight
        className={cn(
          "h-4 w-4 transition-transform duration-300",
          "group-hover:translate-x-1"
        )}
        aria-hidden="true"
      />
    </Link>
  );
}