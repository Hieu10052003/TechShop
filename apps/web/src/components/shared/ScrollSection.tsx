"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type HTMLMotionProps } from "framer-motion";
import { staggerContainer, staggerContainerSlow, staggerItem, fadeUp, parallaxY } from "@/utils/motion";
import { cn } from "@/utils";

/* ─────────────────────────────────────────────
   ScrollSection — dùng stagger khi vào viewport.
   Cung cấp consistent entrance feel.
───────────────────────────────────────────── */
interface ScrollSectionProps extends Omit<HTMLMotionProps<"section">, "variants"> {
  children: React.ReactNode;
  /** Slow stagger dùng cho hero / large sections */
  slow?: boolean;
  /** Set false để dùng fadeUp đơn lẻ thay vì stagger */
  stagger?: boolean;
  /** Margin offset khi trigger animation */
  margin?: string;
}

export function ScrollSection({
  children,
  slow = false,
  stagger = true,
  margin = "-80px",
  className,
  ...rest
}: ScrollSectionProps) {
  if (!stagger) {
    return (
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin }}
        variants={fadeUp}
        className={className}
        {...rest}
      >
        {children}
      </motion.section>
    );
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      variants={slow ? staggerContainerSlow : staggerContainer}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
}

/* ─────────────────────────────────────────────
   StaggerItem — dùng với ScrollSection stagger
───────────────────────────────────────────── */
export function StaggerItem({
  children,
  className,
  ...rest
}: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={staggerItem} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   ParallaxY — element move theo scroll progress.
   Wrap content; pass yOffset để đảo chiều.
───────────────────────────────────────────── */
interface ParallaxYProps {
  children: React.ReactNode;
  className?: string;
  /** Negative = move up khi scroll down, positive = move down */
  amount?: number;
}

export function ParallaxY({ children, className, amount = 60 }: ParallaxYProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, parallaxY(amount).input, parallaxY(amount).output);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MagneticButton — nút "hút" theo con trỏ khi hover.
   Dùng cho CTA nổi bật.
───────────────────────────────────────────── */
interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  strength?: number;
  children: React.ReactNode;
}

export function MagneticButton({
  strength = 0.3,
  children,
  className,
  ...rest
}: MagneticButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * strength, y: y * strength });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={position}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      className={cn("relative", className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
