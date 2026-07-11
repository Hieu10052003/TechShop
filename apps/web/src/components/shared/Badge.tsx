"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full font-bold leading-none whitespace-nowrap transition-all",
  {
    variants: {
      variant: {
        default: "bg-zinc-900 text-white",
        primary: "bg-primary text-primary-foreground",
        destructive: "bg-primary text-primary-foreground",
        success: "bg-emerald-500 text-white",
        warning: "bg-amber-500 text-white",
        info: "bg-blue-500 text-white",
        outline: "border border-border bg-transparent text-foreground",
        ghost: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200",
        violet: "bg-primary/10 text-primary",
      },
      size: {
        sm: "h-5 px-2 text-[10px]",
        md: "h-6 px-2.5 text-xs",
        lg: "h-7 px-3 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
);
Badge.displayName = "Badge";