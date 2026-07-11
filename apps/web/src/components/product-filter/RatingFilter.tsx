"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RatingFilterValue {
  minStars: number;
}

interface RatingFilterProps {
  value: number | null; // null = all, 1-5 = that many stars
  onChange: (stars: number | null) => void;
}

const RATING_OPTIONS = [
  { stars: 5, label: "5 sao" },
  { stars: 4, label: "4 sao trở lên" },
  { stars: 3, label: "3 sao trở lên" },
  { stars: 2, label: "2 sao trở lên" },
] as const;

/**
 * Star rating filter with clickable rows.
 *
 * Usage:
 *   <RatingFilter value={rating} onChange={setRating} />
 */
export function RatingFilter({ value, onChange }: RatingFilterProps) {
  return (
    <div className="space-y-1">
      {RATING_OPTIONS.map(({ stars, label }) => {
        const active = value === stars;
        return (
          <button
            key={stars}
            onClick={() => onChange(active ? null : stars)}
            aria-pressed={active}
            className={cn(
              "w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-colors",
              active
                ? "bg-primary/10 text-primary font-bold"
                : "text-zinc-700 hover:bg-zinc-50 font-medium"
            )}
          >
            {/* Stars */}
            <span className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < stars ? "fill-amber-400 text-amber-400" : "fill-zinc-200 text-zinc-200"
                  )}
                />
              ))}
            </span>

            {/* Label */}
            <span className="text-xs">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
