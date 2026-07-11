"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  GraduationCap,
  RefreshCw,
  CreditCard,
  Tag,
  Truck,
  Shield,
  Gift,
  Wallet,
} from "lucide-react";
import type { ProductPromotion, PromotionIcon } from "@/types/product";

const iconMap: Record<PromotionIcon, React.ElementType> = {
  sparkles: Sparkles,
  "graduation-cap": GraduationCap,
  refresh: RefreshCw,
  "credit-card": CreditCard,
  tag: Tag,
  truck: Truck,
  shield: Shield,
  gift: Gift,
  wallet: Wallet,
};

interface PromotionCardProps {
  promotion: ProductPromotion;
}

export function PromotionCard({ promotion }: PromotionCardProps) {
  const Icon = iconMap[promotion.icon] ?? Sparkles;
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="group relative flex items-start gap-3 rounded-2xl bg-gradient-to-br from-primary/8 via-primary/4 to-transparent hover:from-primary/12 hover:via-primary/8 transition-all duration-300 p-3.5 border border-primary/10 hover:border-primary/30 overflow-hidden"
    >
      {/* Subtle pattern bg */}
      <div
        className="absolute -right-4 -bottom-4 h-16 w-16 rounded-full bg-primary/8 blur-xl scale-0 group-hover:scale-100 transition-transform duration-500"
        aria-hidden="true"
      />

      <div className="relative shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md shadow-primary/25 group-hover:scale-110 transition-transform duration-300">
        <Icon className="h-4 w-4" />
      </div>

      <div className="relative min-w-0 flex-1">
        <h4 className="text-xs font-bold text-zinc-900 leading-tight">
          {promotion.title}
        </h4>
        {promotion.description && (
          <p className="text-[11px] text-zinc-600 leading-tight mt-0.5">
            {promotion.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

interface PromotionListProps {
  promotions: ProductPromotion[];
}

export function PromotionList({ promotions }: PromotionListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {promotions.map((promo, i) => (
        <motion.div
          key={promo.id}
          initial={{ opacity: 0, y: 4 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 }}
        >
          <PromotionCard promotion={promo} />
        </motion.div>
      ))}
    </div>
  );
}