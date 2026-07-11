"use client";

import { motion } from "framer-motion";
import {
  Truck,
  RefreshCw,
  CreditCard,
  BadgeCheck,
  Headphones,
} from "lucide-react";

const TRUST_BADGES = [
  {
    icon: Truck,
    title: "Miễn phí vận chuyển",
    description: "Đơn từ 499k",
    bgClass: "bg-violet-50",
    iconClass: "text-violet-600",
    borderClass: "hover:border-violet-200",
  },
  {
    icon: RefreshCw,
    title: "Đổi trả dễ dàng",
    description: "Trong 7 ngày",
    bgClass: "bg-purple-50",
    iconClass: "text-purple-600",
    borderClass: "hover:border-purple-200",
  },
  {
    icon: CreditCard,
    title: "Thanh toán an toàn",
    description: "Nhiều hình thức",
    bgClass: "bg-fuchsia-50",
    iconClass: "text-fuchsia-600",
    borderClass: "hover:border-fuchsia-200",
  },
  {
    icon: BadgeCheck,
    title: "Sản phẩm chính hãng",
    description: "Cam kết 100%",
    bgClass: "bg-indigo-50",
    iconClass: "text-indigo-600",
    borderClass: "hover:border-indigo-200",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description: "1900 1234",
    bgClass: "bg-violet-50",
    iconClass: "text-violet-700",
    borderClass: "hover:border-violet-300",
  },
];

export function TrustBadges() {
  return (
    <section
      className="py-3 md:py-4 bg-white"
      aria-label="Cam kết dịch vụ"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.06, delayChildren: 0.04 },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4"
        >
          {TRUST_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border border-transparent ${badge.bgClass} ${badge.borderClass} transition-colors duration-300`}
              >
                <div className="shrink-0">
                  <Icon
                    className={`h-7 w-7 md:h-8 md:w-8 ${badge.iconClass}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs md:text-sm text-zinc-900 leading-tight">
                    {badge.title}
                  </p>
                  <p className="text-[11px] md:text-xs text-zinc-500 leading-tight mt-0.5">
                    {badge.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}