"use client";

import { cn } from "@/lib/utils";

interface AvailabilityFilterProps {
  value: boolean;
  onChange: (v: boolean) => void;
}

/**
 * "Chỉ hiển thị hàng có sẵn" toggle.
 *
 * Usage:
 *   <AvailabilityFilter value={inStock} onChange={setInStock} />
 */
export function AvailabilityFilter({ value, onChange }: AvailabilityFilterProps) {
  return (
    <button
      onClick={() => onChange(!value)}
      aria-pressed={value}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 border",
        value
          ? "bg-primary text-primary-foreground border-primary shadow-sm"
          : "bg-white text-zinc-700 border-zinc-200 hover:border-primary hover:text-primary"
      )}
    >
      {/* Checkbox indicator */}
      <span
        className={cn(
          "flex-shrink-0 h-4 w-4 rounded flex items-center justify-center transition-colors",
          value ? "bg-white/20" : "border-2 border-zinc-300"
        )}
        aria-hidden="true"
      >
        {value && (
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
            <path
              d="M2 6l3 3 5-5"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>

      <span>Chỉ hiển thị hàng có sẵn</span>
    </button>
  );
}
