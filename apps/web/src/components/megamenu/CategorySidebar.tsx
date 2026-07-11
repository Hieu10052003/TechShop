"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, LayoutGrid, Flame } from "lucide-react";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import type { Category, CategorySlug } from "@/types/megamenu";
import { useMegaMenu } from "@/store/megamenu-store";
import { cn } from "@/lib/utils";

interface Props {
  categories: Category[];
}

export function CategorySidebar({ categories }: Props) {
  const pathname = usePathname();
  const { activeCategory, open, close } = useMegaMenu();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(close, 150);
  };

  const handleEnter = (id: CategorySlug) => {
    cancelClose();
    open(id);
  };

  return (
    <nav
      className="bg-white rounded-[20px] border border-neutral-100"
      aria-label="Danh mục sản phẩm"
    >
      {/* ── Header band: icon + title + count badge ── */}
      <div className="relative h-12 px-4 flex items-center gap-2.5 bg-gradient-to-r from-[#E11B22] via-[#E11B22] to-[#B91C1C] overflow-hidden">
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        {/* Soft glow top-right */}
        <div
          className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/15 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative h-7 w-7 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
          <LayoutGrid className="h-4 w-4 text-white" aria-hidden="true" />
        </div>
        <h2 className="relative text-sm font-black uppercase tracking-wider text-white">
          Danh mục
        </h2>
        <span className="relative ml-auto flex items-center gap-1 text-[10px] font-bold bg-white/20 text-white px-2 py-0.5 rounded-full">
          <Flame className="h-2.5 w-2.5" aria-hidden="true" />
          {categories.length} nhóm
        </span>
      </div>

      {/* ── Category list ── */}
      <div className="p-2">
        {categories.map((cat) => {
          const Icon = (Icons as unknown as Record<string, React.FC<{ className?: string }>>)[
            cat.iconName
          ];
          const IconComp = Icon ?? Icons.Square;
          const isActive = activeCategory === cat.id;
          const isCurrent = pathname === cat.href;

          return (
            <motion.div
              key={cat.id}
              onMouseEnter={() => handleEnter(cat.id)}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              <Link
                href={cat.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-4 rounded-2xl",
                  "h-[58px] text-sm transition-colors duration-200",
                  isActive || isCurrent
                    ? "bg-[#FFF1F2] text-[#E11B22] font-bold"
                    : "text-neutral-800 font-semibold hover:bg-[#FFF1F2] hover:text-[#E11B22]"
                )}
                aria-current={isCurrent ? "page" : undefined}
              >
                <IconComp
                  className={cn(
                    "h-5 w-5 shrink-0 transition-colors",
                    isActive || isCurrent
                      ? "text-[#E11B22]"
                      : "text-neutral-500"
                  )}
                  aria-hidden="true"
                />
                <span className="flex-1 truncate">{cat.label}</span>
                <ChevronRight
                  className={cn(
                    "h-4 w-4 shrink-0 transition-all",
                    isActive
                      ? "text-[#E11B22] translate-x-0.5"
                      : "text-neutral-400"
                  )}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </nav>
  );
}