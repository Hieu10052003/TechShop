"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Package } from "lucide-react";
import { Container, Breadcrumb } from "@/components/shared";
import { CATEGORIES } from "@/constants";
import { MOCK_PRODUCTS } from "@/data/products";

const CATEGORY_IMAGES: Record<string, string> = {
  "dien-thoai": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
  "laptop": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
  "tablet": "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&q=80",
  "tai-nghe": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  "camera": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80",
  "dong-ho": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
  "chuot": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
  "ban-phim": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
  "loa": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
  "sac-du-phong": "https://images.unsplash.com/photo-1609091839311-d5365fdcff08?w=600&q=80",
};

export default function CategoriesPage() {
  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        <Breadcrumb
          items={[{ label: "Trang chủ", href: "/" }, { label: "Danh mục" }]}
          className="mb-4"
        />

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-1.5">
            Khám phá
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Tất cả danh mục
          </h1>
          <p className="text-sm text-zinc-500 mt-1.5">
            <span className="font-bold text-zinc-700">{CATEGORIES.length}</span>{" "}
            danh mục với hơn{" "}
            <span className="font-bold text-zinc-700">
              {CATEGORIES.reduce((sum, c) => sum + c.productCount, 0)}
            </span>{" "}
            sản phẩm
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {CATEGORIES.map((cat, index) => {
            const realCount = MOCK_PRODUCTS.filter(
              (p) => p.category.slug === cat.slug
            ).length;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.4) }}
              >
                <Link
                  href={`/categories/${cat.slug}`}
                  className="group relative block aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-100 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
                >
                  <Image
                    src={
                      CATEGORY_IMAGES[cat.slug] ||
                      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80"
                    }
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="inline-flex items-center gap-1 self-start mb-1.5 px-2 py-0.5 rounded-md bg-white/15 backdrop-blur-md border border-white/25 text-[9px] font-extrabold uppercase tracking-wider text-white/90">
                      <Package className="h-2.5 w-2.5" />
                      {realCount} sản phẩm
                    </span>
                    <h3 className="text-white text-base md:text-lg font-black leading-tight drop-shadow-lg">
                      {cat.name}
                    </h3>
                  </div>

                  <motion.div
                    initial={false}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <span className="text-white text-lg">→</span>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}