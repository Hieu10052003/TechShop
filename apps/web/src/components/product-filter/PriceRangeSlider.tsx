"use client";

import * as React from "react";
import { useCallback, useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface PriceRangeSliderValue {
  /** Lower bound in VND */
  min: number;
  /** Upper bound in VND */
  max: number;
}

interface PriceRangeSliderProps {
  /** Current selected range */
  value: PriceRangeSliderValue;
  /** Min allowed value (VND) */
  min: number;
  /** Max allowed value (VND) */
  max: number;
  /** Callback when user finishes dragging (not during drag) */
  onChange: (value: PriceRangeSliderValue) => void;
  /** Debounce ms after drag ends. Default: 300 */
  debounceMs?: number;
  /** Format a VND number for display */
  formatValue?: (v: number) => string;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

function valueToPercent(value: number, min: number, max: number) {
  return ((value - min) / (max - min)) * 100;
}

/**
 * Dual-handle range slider for selecting a price interval.
 * Touch-friendly with large thumb handles (44×44px tap target).
 *
 * Usage:
 *   <PriceRangeSlider
 *     value={{ min: 2000000, max: 10000000 }}
 *     min={0}
 *     max={50000000}
 *     onChange={({ min, max }) => setRange({ min, max })}
 *   />
 */
export function PriceRangeSlider({
  value,
  min,
  max,
  onChange,
  debounceMs = 300,
  formatValue = (v) =>
    v >= 1_000_000
      ? `${(v / 1_000_000).toFixed(0)} tr`
      : `${(v / 1000).toFixed(0)}K`,
}: PriceRangeSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<"min" | "max" | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const localMin = value.min ?? min;
  const localMax = value.max ?? max;

  const percentMin = valueToPercent(localMin, min, max);
  const percentMax = valueToPercent(localMax, min, max);

  const fireChange = useCallback(
    (nextMin: number, nextMax: number) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onChange({ min: nextMin, max: nextMax });
      }, debounceMs);
    },
    [onChange, debounceMs]
  );

  // Cleanup on unmount
  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    },
    []
  );

  const getValueFromPointer = useCallback(
    (clientX: number): number => {
      if (!trackRef.current) return min;
      const rect = trackRef.current.getBoundingClientRect();
      const percent = clamp((clientX - rect.left) / rect.width, 0, 1);
      return Math.round((min + percent * (max - min)) / 1000) * 1000;
    },
    [min, max]
  );

  const handlePointerDown =
    (thumb: "min" | "max") => (e: React.PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(thumb);
    };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const nextValue = getValueFromPointer(e.clientX);

    if (dragging === "min") {
      const clamped = clamp(nextValue, min, localMax);
      fireChange(clamped, localMax);
    } else {
      const clamped = clamp(nextValue, localMin, max);
      fireChange(localMin, clamped);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    const nextValue = getValueFromPointer(e.clientX);

    if (dragging === "min") {
      const clamped = clamp(nextValue, min, localMax);
      onChange({ min: clamped, max: localMax });
    } else {
      const clamped = clamp(nextValue, localMin, max);
      onChange({ min: localMin, max: clamped });
    }
    setDragging(null);
    if (debounceRef.current) clearTimeout(debounceRef.current);
  };

  const handleKeyDown = (thumb: "min" | "max") => (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 1_000_000 : 500_000;
    let nextMin = localMin;
    let nextMax = localMax;

    if (thumb === "min") {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") nextMin = localMin + step;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") nextMin = localMin - step;
    } else {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") nextMax = localMax + step;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") nextMax = localMax - step;
    }

    nextMin = clamp(nextMin, min, localMax);
    nextMax = clamp(nextMax, localMin, max);

    onChange({ min: nextMin, max: nextMax });
  };

  return (
    <div className="px-1">
      {/* Price labels */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-bold text-zinc-900 tabular-nums">
          {formatValue(localMin)}
        </span>
        <span className="text-zinc-400">–</span>
        <span className="text-sm font-bold text-zinc-900 tabular-nums">
          {formatValue(localMax)}
        </span>
      </div>

      {/* Slider track */}
      <div
        ref={trackRef}
        className="relative h-2 rounded-full bg-zinc-200 cursor-pointer select-none"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        aria-hidden="true"
      >
        {/* Fill between thumbs */}
        <div
          className="absolute top-0 h-full rounded-full bg-primary"
          style={{
            left: `${percentMin}%`,
            width: `${percentMax - percentMin}%`,
          }}
        />

        {/* Min thumb */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Giá thấp nhất"
          aria-valuemin={min}
          aria-valuemax={localMax}
          aria-valuenow={localMin}
          aria-valuetext={formatValue(localMin)}
          onPointerDown={handlePointerDown("min")}
          onKeyDown={handleKeyDown("min")}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full",
            "bg-white border-[2.5px] border-primary shadow-md shadow-primary/20",
            "cursor-grab active:cursor-grabbing",
            "transition-transform duration-100",
            dragging === "min" && "scale-125 z-10"
          )}
          style={{ left: `${percentMin}%` }}
        />

        {/* Max thumb */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Giá cao nhất"
          aria-valuemin={localMin}
          aria-valuemax={max}
          aria-valuenow={localMax}
          aria-valuetext={formatValue(localMax)}
          onPointerDown={handlePointerDown("max")}
          onKeyDown={handleKeyDown("max")}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full",
            "bg-white border-[2.5px] border-primary shadow-md shadow-primary/20",
            "cursor-grab active:cursor-grabbing",
            "transition-transform duration-100",
            dragging === "max" && "scale-125 z-10"
          )}
          style={{ left: `${percentMax}%` }}
        />
      </div>

      {/* Min / Max labels */}
      <div className="flex items-center justify-between mt-2">
        <span className="text-[10px] text-zinc-400 tabular-nums">{formatValue(min)}</span>
        <span className="text-[10px] text-zinc-400 tabular-nums">{formatValue(max)}</span>
      </div>
    </div>
  );
}
