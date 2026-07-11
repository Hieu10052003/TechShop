"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  PackageCheck,
  Package,
  CreditCard,
  Stamp,
  MessagesSquare,
  RefreshCw,
} from "lucide-react";
import type { ProductPolicy } from "@/types/product";

const iconMap: Record<ProductPolicy["icon"], React.ElementType> = {
  truck: PackageCheck,
  package: Package,
  "credit-card": CreditCard,
  shield: Stamp,
  headphones: MessagesSquare,
  refresh: RefreshCw,
};

interface PolicyGridProps {
  policies: ProductPolicy[];
}

export function PolicyGrid({ policies }: PolicyGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {policies.map((policy, i) => {
        const Icon = iconMap[policy.icon];
        return (
          <motion.div
            key={policy.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="group relative flex flex-col items-start gap-2.5 rounded-2xl bg-white border border-zinc-100 p-4 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
          >
            {/* Decorative bg on hover */}
            <div
              className="absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-primary/5 scale-0 group-hover:scale-100 transition-transform duration-500 blur-xl"
              aria-hidden="true"
            />

            <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary group-hover:scale-110 group-hover:shadow-md group-hover:shadow-primary/20 transition-all duration-300">
              <Icon className="h-5 w-5" />
            </div>

            <div className="relative min-w-0">
              <div className="text-xs font-bold text-zinc-900 leading-tight">
                {policy.label}
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">
                {policy.sub}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}