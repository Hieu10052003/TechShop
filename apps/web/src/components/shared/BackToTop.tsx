"use client";

import * as React from "react";
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface BackToTopProps {
  /** Show button after this many pixels of scroll. Default: 400 */
  threshold?: number;
  /** Position. Default: bottom-right */
  position?: "bottom-right" | "bottom-left" | "bottom-center";
  /** Additional offset, in tailwind class. Default: bottom-6 right-6 */
  className?: string;
}

/**
 * Floating back-to-top button with scroll progress ring.
 *
 * Usage:
 *   <BackToTop /> {/* inside layout/page component *\/}
 */
export function BackToTop({
  threshold = 400,
  position = "bottom-right",
  className,
}: BackToTopProps) {
  const [visible, setVisible] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
      setProgress(ratio);
      setVisible(scrollTop > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const positions = {
    "bottom-right": "right-4 md:right-6 bottom-4 md:bottom-6",
    "bottom-left": "left-4 md:left-6 bottom-4 md:bottom-6",
    "bottom-center": "left-1/2 -translate-x-1/2 bottom-4 md:bottom-6",
  };

  // SVG circle for progress ring
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={handleClick}
          aria-label="Cuộn lên đầu trang"
          className={cn(
            "fixed z-40 h-12 w-12 rounded-full",
            "bg-white border border-zinc-200 shadow-lg shadow-zinc-300/40",
            "flex items-center justify-center",
            "hover:border-primary hover:text-primary text-zinc-700",
            "transition-colors active:scale-90",
            "select-none touch-manipulation",
            positions[position],
            className
          )}
        >
          {/* Progress ring */}
          <svg
            className="absolute inset-0 -rotate-90"
            viewBox="0 0 52 52"
            aria-hidden="true"
          >
            <circle
              cx="26"
              cy="26"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.15"
              strokeWidth="2"
            />
            <circle
              cx="26"
              cy="26"
              r={ringRadius}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              style={{ transition: "stroke-dashoffset 0.1s linear" }}
            />
          </svg>
          <ChevronUp className="h-5 w-5 relative z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
