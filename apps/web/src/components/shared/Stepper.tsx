"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/utils";

interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeConfig = {
  sm: { wrapper: "h-8", button: "h-7 w-7", text: "w-7 text-xs" },
  md: { wrapper: "h-10", button: "h-9 w-9", text: "w-9 text-sm" },
  lg: { wrapper: "h-12", button: "h-11 w-11", text: "w-11 text-base" },
};

export function Stepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  className,
}: StepperProps) {
  const cfg = sizeConfig[size];
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-1",
        cfg.wrapper,
        className
      )}
    >
      <motion.button
        whileTap={{ scale: 0.92 }}
        type="button"
        onClick={dec}
        disabled={value <= min}
        aria-label="Giảm"
        className={cn(
          "inline-flex items-center justify-center rounded-xl bg-white dark:bg-zinc-900 shadow-sm transition-all",
          "hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-700",
          "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-foreground",
          cfg.button
        )}
      >
        <Minus className="h-3.5 w-3.5" />
      </motion.button>
      <motion.span
        key={value}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.15 }}
        className={cn(
          "inline-flex items-center justify-center font-bold tabular-nums",
          cfg.text
        )}
      >
        {value}
      </motion.span>
      <motion.button
        whileTap={{ scale: 0.92 }}
        type="button"
        onClick={inc}
        disabled={value >= max}
        aria-label="Tăng"
        className={cn(
          "inline-flex items-center justify-center rounded-xl bg-white dark:bg-zinc-900 shadow-sm transition-all",
          "hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-700",
          "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-foreground",
          cfg.button
        )}
      >
        <Plus className="h-3.5 w-3.5" />
      </motion.button>
    </div>
  );
}