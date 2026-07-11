"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { ChevronRight, X, Flame } from "lucide-react";
import type { Category } from "@/types/megamenu";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
  categories: Category[];
}

interface SectionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function AccordionSection({ title, defaultOpen = false, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-100">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 px-4 text-sm font-bold text-neutral-900"
      >
        {title}
        <ChevronRight
          className={cn("h-4 w-4 transition-transform", open && "rotate-90")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileDrawer({ open, onClose, categories }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200] lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="absolute left-0 top-0 bottom-0 w-[320px] max-w-[85vw] bg-white shadow-2xl overflow-y-auto"
          >
            <div className="sticky top-0 z-10 bg-white flex items-center justify-between px-4 h-14 border-b border-neutral-100">
              <h2 className="text-base font-black text-neutral-900 flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#E11B22]" aria-hidden="true" />
                Danh mục
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-neutral-100"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Categories — accordion */}
            {categories.map((cat) => {
              const Icon = (Icons as unknown as Record<string, React.FC<{ className?: string }>>)[
                cat.iconName
              ];
              const IconComp = Icon ?? Icons.Square;
              return (
                <AccordionSection key={cat.id} title={cat.label} defaultOpen={false}>
                  <div className="flex items-center gap-3 py-2">
                    <IconComp className="h-5 w-5 text-[#E11B22]" aria-hidden="true" />
                    <Link
                      href={cat.href}
                      onClick={onClose}
                      className="flex-1 text-sm font-semibold text-neutral-800"
                    >
                      Xem tất cả {cat.label}
                    </Link>
                    <ChevronRight className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                  </div>
                </AccordionSection>
              );
            })}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}