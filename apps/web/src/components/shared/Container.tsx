"use client";

import { cn } from "@/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl";
}

export function Container({ className, size = "lg", ...props }: ContainerProps) {
  const maxW = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-[1440px]",
  }[size];
  return (
    <div
      className={cn("mx-auto w-full px-4 md:px-6 lg:px-8", maxW, className)}
      {...props}
    />
  );
}