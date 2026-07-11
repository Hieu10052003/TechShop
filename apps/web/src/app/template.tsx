"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { pageTransition } from "@/utils/motion";

/**
 * App Router template — chạy lại mỗi khi path thay đổi,
 * kết hợp AnimatePresence để tạo page transition mượt.
 *
 * Khác với layout.tsx (chỉ render 1 lần, persist state).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        variants={pageTransition}
        initial="hidden"
        animate="visible"
        exit="exit"
        id="main"
        className="min-h-screen"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
