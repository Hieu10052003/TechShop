"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Category, Brand, HotProduct, MegaMenuData } from "@/types/megamenu";
import { useMegaMenu } from "@/store/megamenu-store";
import { cn } from "@/lib/utils";
import { MegaMenuHeader } from "./MegaMenuHeader";
import { BrandSection } from "./BrandSection";
import { HotProductSection } from "./HotProductSection";
import { TrendingSection } from "./TrendingSection";
import { PriceFilter } from "./PriceFilter";

interface Props {
  category: Category;
  data: MegaMenuData;
}

export function MegaMenu({ category, data }: Props) {
  const { activeCategory, close } = useMegaMenu();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visible = activeCategory === category.id;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(close, 150);
  };

  const brandTitle =
    category.id === "laptop"
      ? "Hãng laptop"
      : category.id === "audio"
        ? "Hãng âm thanh"
        : category.id === "watch"
          ? "Hãng đồng hồ"
          : category.id === "accessory"
            ? "Hãng phụ kiện"
            : category.id === "camera"
              ? "Hãng camera"
              : "Hãng điện thoại";

  const hotTitle =
    category.id === "laptop"
      ? "Laptop HOT"
      : category.id === "audio"
        ? "Tai nghe HOT"
        : category.id === "watch"
          ? "Đồng hồ HOT"
          : category.id === "accessory"
            ? "Phụ kiện HOT"
            : category.id === "camera"
              ? "Camera HOT"
              : "Điện thoại HOT";

  const priceTitle =
    category.id === "laptop"
      ? "Mức giá laptop"
      : category.id === "watch"
        ? "Mức giá đồng hồ"
        : category.id === "audio"
          ? "Mức giá âm thanh"
          : "Mức giá điện thoại";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          className="relative z-50"
        >
          <div
            className="bg-white rounded-[20px] border border-neutral-100 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)] min-h-[680px]"
            style={{ width: 1190 }}
          >
            <MegaMenuHeader category={category} />

            {/* 4-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {/* Column 2 — Brands */}
              <div className="space-y-6">
                <BrandSection title={brandTitle} brands={data.phoneBrands} />
                <section className="space-y-3">
                  <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
                    {priceTitle}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {data.priceRanges.map((range) => (
                      <PriceFilter
                        key={range.id}
                        range={range}
                        basePath={category.href}
                      />
                    ))}
                  </div>
                </section>
              </div>

              {/* Column 3 — Hot products + Trending */}
              <div className="space-y-6">
                <HotProductSection title={hotTitle} products={data.phoneHot} />
                <TrendingSection items={data.trending} />
              </div>

              {/* Column 4 — Tablet / Laptop section */}
              <div className="md:col-span-2 xl:col-span-1">
                <TabletOrLaptopColumn
                  categoryId={category.id}
                  data={data}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Inline mini versions cho col 4 (brand logo + hot product link) */
function TabletOrLaptopColumn({
  categoryId,
  data,
}: {
  categoryId: Category["id"];
  data: MegaMenuData;
}) {
  if (categoryId === "laptop" && data.laptop) {
    return (
      <div className="space-y-5">
        {data.laptop.brands.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
              Laptop Gaming
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {data.laptop.brands.map((b) => (
                <BrandSectionItem key={b.id} brand={b} />
              ))}
            </div>
          </div>
        )}
        {data.laptop.hotProducts.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
              Laptop Gaming HOT
            </h3>
            <div className="space-y-2">
              {data.laptop.hotProducts.map((p) => (
                <HotProductLink key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const brandLabel =
    categoryId === "phone"
      ? "Hãng máy tính bảng"
      : categoryId === "watch"
        ? "Phụ kiện đồng hồ"
        : "Sản phẩm HOT khác";

  const hotLabel =
    categoryId === "phone"
      ? "Máy tính bảng HOT"
      : categoryId === "watch"
        ? "Đồng hồ HOT"
        : "Đề xuất cho bạn";

  return (
    <div className="space-y-5">
      {data.tablet.brands.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
            {brandLabel}
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {data.tablet.brands.map((b) => (
              <BrandSectionItem key={b.id} brand={b} />
            ))}
          </div>
        </div>
      )}
      {data.tablet.hotProducts.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[15px] font-bold text-neutral-900 tracking-tight">
            {hotLabel}
          </h3>
          <div className="space-y-2">
            {data.tablet.hotProducts.map((p) => (
              <HotProductLink key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function BrandSectionItem({ brand }: { brand: Brand }) {
  const [errored, setErrored] = useState(false);
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link
        href={`/brands/${brand.slug}`}
        className={cn(
          "group flex items-center justify-center h-14 px-3 rounded-2xl",
          "bg-white border border-[#E5E7EB]",
          "transition-all duration-200",
          "hover:border-[#E11B22] hover:shadow-[0_4px_16px_rgba(225,27,34,0.08)]"
        )}
      >
        {!errored ? (
          <Image
            src={brand.logo}
            alt={brand.name}
            width={48}
            height={32}
            className="object-contain h-7 w-auto max-w-[80%] opacity-80 group-hover:opacity-100 transition-opacity"
            onError={() => setErrored(true)}
            unoptimized
          />
        ) : (
          <span className="font-bold text-xs text-neutral-900 group-hover:text-[#E11B22] transition-colors">
            {brand.name}
          </span>
        )}
      </Link>
    </motion.div>
  );
}

function HotProductLink({ product }: { product: HotProduct }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          "group/hp flex items-center justify-between w-full",
          "h-14 px-3.5 rounded-2xl",
          "bg-white border border-[#E5E7EB]",
          "transition-all duration-200",
          "hover:bg-[#FFF1F2] hover:border-[#FECDD3]"
        )}
      >
        <span className="flex items-center gap-2 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E11B22] shrink-0" aria-hidden="true" />
          <span className="font-semibold text-[13px] text-neutral-900 group-hover/hp:text-[#E11B22] truncate transition-colors">
            {product.name}
          </span>
        </span>
        {product.badge && (
          <span className="ml-2 px-2 py-0.5 rounded-md text-[9px] font-black tracking-wider shrink-0 bg-[#E11B22] text-white">
            {product.badge}
          </span>
        )}
      </Link>
    </motion.div>
  );
}