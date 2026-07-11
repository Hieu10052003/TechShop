"use client";

import * as React from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  SlidersHorizontal,
  Package,
  TrendingUp,
  Tag,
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
import { CATEGORIES, BRANDS } from "@/constants";
import { MOCK_PRODUCTS } from "@/data/products";
import {
  ProductFilter,
  ProductFilterSheet,
  ActiveFiltersBar,
  MobileFilterChips,
} from "@/components/product-filter";
import type { ProductFilterState, ProductFilterActions } from "@/components/product-filter";
import { cn } from "@/utils";

// Global price bounds
const GLOBAL_PRICE_MIN = Math.min(...MOCK_PRODUCTS.map((p) => p.price));
const GLOBAL_PRICE_MAX = Math.max(...MOCK_PRODUCTS.map((p) => p.price));

type SortKey = "popular" | "newest" | "price-asc" | "price-desc" | "discount";

const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "popular", label: "Phổ biến" },
  { id: "newest", label: "Mới nhất" },
  { id: "price-asc", label: "Giá thấp → cao" },
  { id: "price-desc", label: "Giá cao → thấp" },
  { id: "discount", label: "Giảm nhiều" },
];

const PAGE_SIZE = 12;

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = params?.slug ?? "";

  const [filterOpen, setFilterOpen] = React.useState(false);

  const category = CATEGORIES.find((c) => c.slug === slug);
  const categorySlug = searchParams.get("category") ?? "all";
  const brand = searchParams.get("brand") ?? "all";
  const priceMin = Number(searchParams.get("priceMin") ?? GLOBAL_PRICE_MIN);
  const priceMax = Number(searchParams.get("priceMax") ?? GLOBAL_PRICE_MAX);
  const rating = searchParams.get("rating") ? Number(searchParams.get("rating")) : null;
  const inStockOnly = searchParams.get("inStock") === "1";
  const sort = (searchParams.get("sort") as SortKey) ?? "popular";
  const page = Number(searchParams.get("page") ?? "1");

  const updateParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v === null || v === "") params.delete(k);
        else params.set(k, v);
      });
      if (!("page" in updates)) params.delete("page");
      const qs = params.toString();
      router.push(`/categories/${slug}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, searchParams, slug]
  );

  const clearAll = () => router.push(`/categories/${slug}`, { scroll: false });

  const allProducts = React.useMemo(() => {
    if (!category) return [];
    return MOCK_PRODUCTS.filter((p) => p.category.slug === slug);
  }, [category, slug]);

  const availableBrands = React.useMemo(() => {
    const names = new Set(allProducts.map((p) => p.brand.name));
    return BRANDS.filter((b) => names.has(b.name));
  }, [allProducts]);

  const filtered = React.useMemo(() => {
    let result = [...allProducts];

    if (categorySlug !== "all") {
      result = result.filter((p) => p.category.slug === categorySlug);
    }
    if (brand !== "all") {
      const brandName = BRANDS.find((b) => b.id === brand)?.name;
      if (brandName) result = result.filter((p) => p.brand.name === brandName);
    }
    if (priceMin > GLOBAL_PRICE_MIN || priceMax < GLOBAL_PRICE_MAX) {
      result = result.filter((p) => p.price >= priceMin && p.price <= priceMax);
    }
    if (rating != null) {
      result = result.filter((p) => p.rating >= rating);
    }
    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        result.sort((a, b) => b.discount - a.discount);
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
  }, [allProducts, categorySlug, brand, priceMin, priceMax, rating, inStockOnly, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  // Active filter chips
  const activeChips = React.useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (categorySlug !== "all") {
      chips.push({
        key: "category",
        label: CATEGORIES.find((x) => x.id === categorySlug)?.name ?? categorySlug,
        onRemove: () => updateParams({ category: null }),
      });
    }
    if (brand !== "all") {
      chips.push({
        key: "brand",
        label: BRANDS.find((x) => x.id === brand)?.name ?? brand,
        onRemove: () => updateParams({ brand: null }),
      });
    }
    if (priceMin > GLOBAL_PRICE_MIN || priceMax < GLOBAL_PRICE_MAX) {
      const fmt = (v: number) =>
        v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}tr` : `${(v / 1000).toFixed(0)}K`;
      chips.push({
        key: "price",
        label: `${fmt(priceMin)} – ${fmt(priceMax)}`,
        onRemove: () => updateParams({ priceMin: null, priceMax: null }),
      });
    }
    if (rating != null) {
      chips.push({
        key: "rating",
        label: `${rating}★ trở lên`,
        onRemove: () => updateParams({ rating: null }),
      });
    }
    if (inStockOnly) {
      chips.push({
        key: "inStock",
        label: "Còn hàng",
        onRemove: () => updateParams({ inStock: null }),
      });
    }
    return chips;
  }, [categorySlug, brand, priceMin, priceMax, rating, inStockOnly, updateParams]);

  // Sub-categories
  const subCategories = React.useMemo(() => {
    if (!category) return [];
    const subMap: Record<string, { id: string; name: string; slug: string }[]> = {
      "dien-thoai": [
        { id: "apple", name: "iPhone", slug: "apple" },
        { id: "samsung", name: "Samsung Galaxy", slug: "samsung" },
        { id: "xiaomi", name: "Xiaomi", slug: "xiaomi" },
        { id: "oppo", name: "OPPO", slug: "oppo" },
      ],
      laptop: [
        { id: "gaming", name: "Laptop Gaming", slug: "gaming" },
        { id: "vanphong", name: "Laptop văn phòng", slug: "van-phong" },
        { id: "mongnhe", name: "Mỏng nhẹ", slug: "mong-nhe" },
      ],
    };
    return subMap[slug] ?? [];
  }, [category, slug]);

  if (!category) {
    return (
      <Container className="py-20 text-center">
        <p className="text-2xl font-black mb-2">Không tìm thấy danh mục</p>
        <p className="text-sm text-zinc-500 mb-6">
          Danh mục "{slug}" không tồn tại
        </p>
        <Button asChild>
          <a href="/categories">Xem tất cả danh mục</a>
        </Button>
      </Container>
    );
  }

  const maxDiscount = Math.max(...allProducts.map((p) => p.discount), 0);

  /* ── Shared filter props ── */
  const filter: ProductFilterState = {
    category: "all",
    brand,
    priceMin,
    priceMax,
    minRating: rating,
    inStockOnly,
  };

  const actions: ProductFilterActions = {
    onCategoryChange: () => {
      /* Category fixed on /categories/[slug] — no-op */
    },
    onBrandChange: (v) => updateParams({ brand: v }),
    onPriceChange: ({ min, max }) =>
      updateParams({ priceMin: String(min), priceMax: String(max) }),
    onRatingChange: (v) =>
      updateParams({ rating: v == null ? null : String(v) }),
    onInStockChange: (v) => updateParams({ inStock: v ? "1" : null }),
    onClearAll: clearAll,
  };

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      {/* Hero header */}
      <section className="bg-white border-b border-zinc-100">
        <Container className="py-8 md:py-10">
          <Breadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Danh mục", href: "/categories" },
              { label: category.name },
            ]}
            className="mb-4"
          />

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-1.5 flex items-center gap-1.5">
                <Tag className="h-3 w-3" /> Danh mục
              </p>
              <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
                {category.name}
              </h1>
              <p className="text-sm text-zinc-500 mt-1.5">
                <span className="font-bold text-zinc-700 tabular-nums">
                  {allProducts.length}
                </span>{" "}
                sản phẩm
                {maxDiscount > 0 && (
                  <>
                    {" "}· Giảm đến{" "}
                    <span className="font-bold text-primary">{maxDiscount}%</span>
                  </>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <StatChip
                icon={Package}
                label="Sản phẩm"
                value={allProducts.length.toString()}
              />
              <StatChip
                icon={TrendingUp}
                label="Thương hiệu"
                value={availableBrands.length.toString()}
              />
            </div>
          </div>

          {/* Sub-categories */}
          {subCategories.length > 0 && (
            <div className="mt-5 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-zinc-500 uppercase">
                Phổ loại:
              </span>
              {subCategories.map((sub) => (
                <a
                  key={sub.id}
                  href={`/categories/${slug}?brand=${sub.slug}`}
                  className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-primary/10 hover:text-primary text-xs font-bold text-zinc-700 transition-colors"
                >
                  {sub.name}
                </a>
              ))}
            </div>
          )}
        </Container>
      </section>

      <Container className="py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          {/* Sidebar filter */}
          <aside className="hidden lg:block">
            <ProductFilter filter={filter} actions={actions} />
          </aside>

          {/* Right content */}
          <div className="min-w-0">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-4 bg-white border border-zinc-100 rounded-2xl px-4 py-3">
              <span className="text-sm text-zinc-700">
                Hiển thị{" "}
                <span className="font-bold tabular-nums">
                  {filtered.length > 0 ? (currentPage - 1) * PAGE_SIZE + 1 : 0}-
                  {Math.min(currentPage * PAGE_SIZE, filtered.length)}
                </span>{" "}
                /{" "}
                <span className="font-bold tabular-nums">{filtered.length}</span>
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
              label="Thương hiệu"
              chips={availableBrands.slice(0, 6).map((b) => ({
                key: b.id,
                label: b.name,
                active: brand === b.id,
                onClick: () =>
                  updateParams({ brand: brand === b.id ? null : b.id }),
              }))}
              className="mt-3 mb-3"
            />

            {/* Mobile filter button */}
            <div className="lg:hidden mb-4">
              <Button
                onClick={() => setFilterOpen(true)}
                variant="outline"
                className="w-full rounded-xl font-bold"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Bộ lọc{activeChips.length > 0 && ` (${activeChips.length})`}
              </Button>
            </div>

            {/* Grid */}
            {pageItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-zinc-100">
                <p className="text-base font-bold text-zinc-900">
                  Chưa có sản phẩm
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  Thử chọn thương hiệu khác
                </p>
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
          </div>
        </div>
      </Container>

      {/* Mobile filter sheet */}
      <ProductFilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filter={filter}
        actions={actions}
        resultCount={filtered.length}
      />

      <BackToTop />
    </div>
  );
}

function StatChip({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-100">
      <Icon className="h-4 w-4 text-primary" />
      <div className="text-left">
        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        <p className="text-sm font-black text-zinc-900 tabular-nums">{value}</p>
      </div>
    </div>
  );
}
