"use client";

import * as React from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Globe,
  Award,
  Package,
  SlidersHorizontal,
} from "lucide-react";
import {
  Container,
  Breadcrumb,
  Pagination,
  SortDropdown,
  BackToTop,
} from "@/components/shared";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/common/BrandLogo";
import { BRANDS, CATEGORIES } from "@/constants";
import { MOCK_PRODUCTS } from "@/data/products";
import {
  ActiveFiltersBar,
  MobileFilterChips,
} from "@/components/product-filter";

type SortKey = "popular" | "newest" | "price-asc" | "price-desc";

const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "popular", label: "Phổ biến" },
  { id: "newest", label: "Mới nhất" },
  { id: "price-asc", label: "Giá thấp → cao" },
  { id: "price-desc", label: "Giá cao → thấp" },
];

const PAGE_SIZE = 12;

export default function BrandClient() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = params?.slug ?? "";

  const [filterOpen] = React.useState(false);

  const brand = BRANDS.find((b) => b.slug === slug);
  const categorySlug = searchParams.get("category") ?? "all";
  const sort = (searchParams.get("sort") as SortKey) ?? "popular";
  const page = Number(searchParams.get("page") ?? "1");

  const updateParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v === null || v === "" || v === "all") params.delete(k);
        else params.set(k, v);
      });
      if (!("page" in updates)) params.delete("page");
      const qs = params.toString();
      router.push(`/brands/${slug}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, searchParams, slug]
  );

  const clearAll = () => router.push(`/brands/${slug}`, { scroll: false });

  const allProducts = React.useMemo(() => {
    if (!brand) return [];
    return MOCK_PRODUCTS.filter((p) => p.brand.name === brand.name);
  }, [brand]);

  const availableCategories = React.useMemo(() => {
    const slugs = new Set(allProducts.map((p) => p.category.slug));
    return CATEGORIES.filter((c) => slugs.has(c.slug));
  }, [allProducts]);

  const filtered = React.useMemo(() => {
    let result = [...allProducts];
    if (categorySlug !== "all") {
      result = result.filter((p) => p.category.slug === categorySlug);
    }
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "popular":
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
    return result;
  }, [allProducts, categorySlug, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const activeChips = React.useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (categorySlug !== "all") {
      chips.push({
        key: "category",
        label: CATEGORIES.find((c) => c.slug === categorySlug)?.name ?? categorySlug,
        onRemove: () => updateParams({ category: null }),
      });
    }
    return chips;
  }, [categorySlug, updateParams]);

  if (!brand) {
    return (
      <Container className="py-20 text-center">
        <p className="text-2xl font-black mb-2">Không tìm thấy thương hiệu</p>
        <p className="text-sm text-zinc-500 mb-6">Thương hiệu "{slug}" không tồn tại</p>
        <Button asChild>
          <a href="/brands">Xem tất cả thương hiệu</a>
        </Button>
      </Container>
    );
  }

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      {/* Hero */}
      <section className="bg-white border-b border-zinc-100">
        <Container className="py-8 md:py-10">
          <Breadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Thương hiệu", href: "/brands" },
              { label: brand.name },
            ]}
            className="mb-4"
          />

          <div className="flex flex-wrap items-center gap-6">
            <div className="shrink-0 h-20 w-20 md:h-24 md:w-24 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
              <BrandLogo name={brand.name} className="h-12 w-auto" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-1">
                Thương hiệu chính hãng
              </p>
              <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
                {brand.name}
              </h1>
              <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  {brand.country}
                </span>
                <span className="w-px h-3 bg-zinc-300" />
                <span className="inline-flex items-center gap-1">
                  <Package className="h-3 w-3" />
                  <span className="font-bold text-zinc-700 tabular-nums">{allProducts.length}</span> sản phẩm
                </span>
                <span className="w-px h-3 bg-zinc-300" />
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3 w-3" />
                  100% chính hãng
                </span>
              </div>
            </div>
          </div>

          {/* Categories chips */}
          {availableCategories.length > 0 && (
            <div className="mt-5 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-zinc-500 uppercase">
                Loại:
              </span>
              {availableCategories.map((c) => (
                <a
                  key={c.id}
                  href={`/brands/${slug}?category=${c.slug}`}
                  className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-primary/10 hover:text-primary text-xs font-bold text-zinc-700 transition-colors"
                >
                  {c.name}
                </a>
              ))}
            </div>
          )}
        </Container>
      </section>

      <Container className="py-6 md:py-8">
        {/* Sort bar */}
        <div className="flex items-center justify-between mb-4 bg-white border border-zinc-100 rounded-2xl px-4 py-3">
          <span className="text-sm text-zinc-700">
            <span className="font-bold tabular-nums">{filtered.length}</span> sản phẩm
          </span>
          <SortDropdown
            label="Sắp xếp:"
            options={SORT_OPTIONS}
            value={sort}
            onChange={(id) => updateParams({ sort: id })}
          />
        </div>

        {/* Active filters bar */}
        <ActiveFiltersBar items={activeChips} onClearAll={clearAll} />

        {/* Mobile quick filter chips */}
        <MobileFilterChips
          label="Danh mục"
          chips={availableCategories.slice(0, 6).map((c) => ({
            key: c.id,
            label: c.name,
            active: categorySlug === c.slug,
            onClick: () =>
              updateParams({
                category: categorySlug === c.slug ? null : c.slug,
              }),
          }))}
          className="mt-3 mb-4"
        />

        {/* Grid */}
        {pageItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-zinc-100">
            <p className="text-base font-bold text-zinc-900">Chưa có sản phẩm</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4"
          >
            {pageItems.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
              >
                <ProductCard product={p} index={i} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            current={currentPage}
            total={totalPages}
            onChange={(p) => updateParams({ page: String(p) })}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
            className="mt-8"
          />
        )}
      </Container>

      <BackToTop />
    </div>
  );
}
