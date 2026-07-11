"use client";

import * as React from "react";
import { Crown, GraduationCap } from "lucide-react";
import { cn } from "@/utils";

interface MemberBenefitProps {
  text: string;
  className?: string;
}

/**
 * Smember benefit — badge xanh rất nhạt, icon Crown.
 */
export function MemberBenefit({ text, className }: MemberBenefitProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5",
        "px-2 py-1 rounded-md",
        "bg-emerald-50 ring-1 ring-emerald-200/60",
        "text-emerald-700",
        className
      )}
    >
      <Crown className="h-3 w-3 fill-current shrink-0" aria-hidden="true" />
      <span className="text-[10px] md:text-[11px] font-bold leading-tight line-clamp-1">
        {text}
      </span>
    </div>
  );
}

interface StudentBenefitProps {
  text: string;
  className?: string;
}

/**
 * Student benefit — badge xanh dương rất nhạt, icon GraduationCap.
 */
export function StudentBenefit({ text, className }: StudentBenefitProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5",
        "px-2 py-1 rounded-md",
        "bg-sky-50 ring-1 ring-sky-200/60",
        "text-sky-700",
        className
      )}
    >
      <GraduationCap className="h-3 w-3 fill-current shrink-0" aria-hidden="true" />
      <span className="text-[10px] md:text-[11px] font-bold leading-tight line-clamp-1">
        {text}
      </span>
    </div>
  );
}