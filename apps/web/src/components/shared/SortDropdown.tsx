"use client";

import * as React from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SortOption<T extends string> {
  id: T;
  label: string;
}

interface SortDropdownProps<T extends string> {
  /** Label text trước current selection (ví dụ: "Sắp xếp:") */
  label?: string;
  options: readonly SortOption<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Custom width. Default: w-56 */
  widthClass?: string;
  /** Placement. Default: right */
  align?: "left" | "right";
}

/**
 * Standard sort dropdown with arrow icon.
 *
 * Usage:
 *   <SortDropdown
 *     label="Sắp xếp:"
 *     value={sort}
 *     onChange={setSort}
 *     options={SORT_OPTIONS}
 *   />
 */
export function SortDropdown<T extends string>({
  label,
  options,
  value,
  onChange,
  widthClass = "w-56",
  align = "right",
}: SortDropdownProps<T>) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const currentLabel = options.find((o) => o.id === value)?.label ?? "";

  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex items-center gap-2 h-10 px-4 rounded-xl",
          "bg-white border border-zinc-200 text-sm font-semibold",
          "hover:border-primary/40 transition-colors"
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {label && <span className="text-zinc-500">{label}</span>}
        <span className="text-zinc-900 truncate max-w-[160px]">{currentLabel}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-zinc-500 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={cn(
              "absolute top-full mt-2 z-30 rounded-xl",
              "bg-white border border-zinc-200 shadow-xl shadow-zinc-200/50 p-1.5",
              widthClass,
              align === "right" ? "right-0" : "left-0"
            )}
          >
            {options.map((opt) => {
              const active = opt.id === value;
              return (
                <button
                  key={opt.id}
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(opt.id as T);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between gap-3",
                    "px-3 py-2 rounded-lg text-sm font-medium text-left",
                    "transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-zinc-700 hover:bg-zinc-50"
                  )}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <Check className="h-4 w-4 flex-shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
