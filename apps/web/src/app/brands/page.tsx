"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { Container, Breadcrumb } from "@/components/shared";
import { BrandLogo } from "@/components/common/BrandLogo";
import { BRANDS } from "@/constants";
import { MOCK_PRODUCTS } from "@/data/products";

export default function BrandsPage() {
  const brandsWithCount = BRANDS.map((b) => ({
    ...b,
    realCount: MOCK_PRODUCTS.filter((p) => p.brand.name === b.name).length,
  })).sort((a, b) => b.realCount - a.realCount);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        <Breadcrumb
          items={[
            { label: "Trang chủ", href: "/" },
            { label: "Thương hiệu" },
          ]}
          className="mb-4"
        />

        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-1.5">
            Đối tác chính hãng
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Thương hiệu nổi bật
          </h1>
          <p className="text-sm text-zinc-500 mt-1.5">
            <span className="font-bold text-zinc-700">
              {brandsWithCount.length}
            </span>{" "}
            thương hiệu · 100% chính hãng
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
          {brandsWithCount.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
            >
              <Link
                href={`/brands/${brand.slug}`}
                className="group block rounded-2xl bg-white border border-zinc-100 p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all"
              >
                <div className="flex items-center justify-center h-14 mb-3">
                  <BrandLogo
                    name={brand.name}
                    className="h-8 w-auto opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500">
                    <Globe className="h-3 w-3" />
                    {brand.country}
                  </span>
                  <span className="text-xs font-bold text-zinc-900 tabular-nums">
                    {brand.realCount} SP
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}