/**
 * Motion library — Spring presets, stagger helpers, scroll-driven variants.
 * Centralized để đảm bảo mọi animation đều cùng "feel" — đỡ bị rời rạc.
 */
import type { Transition, Variants } from "framer-motion";

/* ─────────────────────────────────────────────
   Spring presets — tất cả cùng 1 dạng curve,
   khác intensity để dùng cho từng context.
───────────────────────────────────────────── */

/** Default: hover, tap, button interactions */
export const spring = {
  smooth: { type: "spring", stiffness: 260, damping: 26, mass: 0.6 } satisfies Transition,
  snappy: { type: "spring", stiffness: 380, damping: 28, mass: 0.5 } satisfies Transition,
  bouncy: { type: "spring", stiffness: 320, damping: 18, mass: 0.7 } satisfies Transition,
  gentle: { type: "spring", stiffness: 140, damping: 22, mass: 0.8 } satisfies Transition,
  slow: { type: "spring", stiffness: 80, damping: 20, mass: 1 } satisfies Transition,
} as const;

/** Easing curves cho non-spring (page transitions, parallax) */
export const easing = {
  out: [0.16, 1, 0.3, 1] as [number, number, number, number], // expo out
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number], // smooth in-out
  emphasize: [0.2, 0, 0, 1] as [number, number, number, number],
} as const;

/* ─────────────────────────────────────────────
   Variants — reusable animations
───────────────────────────────────────────── */

/** Fade in từ dưới (entrance) */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing.out },
  },
};

/** Fade in với scale nhẹ (cards) */
export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: spring.smooth,
  },
};

/** Stagger container — tự động stagger children 0.06s */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

/** Stagger container chậm hơn — dùng cho hero / large sections */
export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

/** Stagger item (dùng với staggerContainer) */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: spring.smooth,
  },
};

/* ─────────────────────────────────────────────
   Page transitions — dùng trong template.tsx
───────────────────────────────────────────── */
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easing.out },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: easing.emphasize },
  },
};

/* ─────────────────────────────────────────────
   Hover / Tap presets — magnetic + lift
───────────────────────────────────────────── */

/** Card lift — dùng cho ProductCard, CartItem */
export const cardHover = {
  rest: { y: 0, boxShadow: "0 0 0 0 rgba(0,0,0,0)" },
  hover: {
    y: -2,
    boxShadow: "0 12px 24px -8px rgba(0,0,0,0.08)",
    transition: spring.smooth,
  },
  tap: {
    y: 0,
    scale: 0.98,
    transition: spring.snappy,
  },
};

/** Icon nudge — dùng cho arrow trong CTA */
export const iconNudge = {
  rest: { x: 0 },
  hover: { x: 2, transition: spring.snappy },
};

/* ─────────────────────────────────────────────
   Scroll-driven helpers
───────────────────────────────────────────── */

/** Parallax y dùng với useScroll + useTransform.
 *  Trả về input/output range cho y offset dựa trên scroll progress.
 *  Dùng: const y = useTransform(scrollYProgress, [0, 1], [0, -60]) */
export const parallaxY = (amount: number = 60) => ({
  input: [0, 1] as [number, number],
  output: [0, -amount] as [number, number],
});

/** Scale theo scroll progress (zoom in nhẹ) */
export const scrollScale = (from: number = 0.95, to: number = 1) => ({
  input: [0, 0.5, 1] as [number, number, number],
  output: [from, to, to] as [number, number, number],
});

/** Opacity fade khi scroll ra khỏi viewport */
export const scrollFade = {
  input: [0, 0.3, 0.7, 1] as [number, number, number, number],
  output: [1, 1, 0.3, 0] as [number, number, number, number],
};
