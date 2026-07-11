"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Filter,
  SlidersHorizontal,
  Grid3x3,
  LayoutGrid,
} from "lucide-react";
import { cn } from "@/utils";
import {
  Container,
  Breadcrumb,
  Pagination,
  SortDropdown,
  BackToTop,
} from "@/components/shared";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import {
  ProductFilter,
  ProductFilterSheet,
  ActiveFiltersBar,
  MobileFilterChips,
} from "@/components/product-filter";
import { MOCK_PRODUCTS } from "@/data/products";
import { CATEGORIES, BRANDS } from "@/constants";

/* ─── Filter types ─── */
type SortKey =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "discount"
  | "popular"
  | "rating";

const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "newest", label: "Mới nhất" },
  { id: "popular", label: "Phổ biến nhất" },
  { id: "rating", label: "Đánh giá cao" },
  { id: "price-asc", label: "Giá thấp → cao" },
  { id: "price-desc", label: "Giá cao → thấp" },
  { id: "discount", label: "Giảm giá nhiều" },
];

// Global price bounds — used to detect "no filter" state
const GLOBAL_PRICE_MIN = Math.min(...MOCK_PRODUCTS.map((p) => p.price));
const GLOBAL_PRICE_MAX = Math.max(...MOCK_PRODUCTS.map((p) => p.price));

const PAGE_SIZE = 12;

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL state
  const category = searchParams.get("category") ?? "all";
  const brand = searchParams.get("brand") ?? "all";
  const priceMin = Number(searchParams.get("priceMin") ?? GLOBAL_PRICE_MIN);
  const priceMax = Number(searchParams.get("priceMax") ?? GLOBAL_PRICE_MAX);
  const sort = (searchParams.get("sort") as SortKey) ?? "newest";
  const page = Number(searchParams.get("page") ?? "1");
  const q = searchParams.get("q") ?? "";
  const rating = searchParams.get("rating") ? Number(searchParams.get("rating")) : null;
  const inStockOnly = searchParams.get("inStock") === "1";

  const [filterOpen, setFilterOpen] = React.useState(false);
  const [view, setView] = React.useState<"grid" | "compact">("grid");

  /* ── URL helpers ── */
  const updateParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v === null || v === "") params.delete(k);
        else params.set(k, v);
      });
      if (!("page" in updates)) params.delete("page");
      const qs = params.toString();
      router.push(`/products${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, searchParams]
  );

  const clearAll = () => {
    const base = q ? `?q=${q}` : "";
    router.push(`/products${base}`, { scroll: false });
  };

  /* ── Filter pipeline ── */
  const filtered = React.useMemo(() => {
    let result = [...MOCK_PRODUCTS];

    if (q) {
      const needle = q.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(needle) ||
          p.tags.some((t) => t.toLowerCase().includes(needle))
      );
    }
    if (category !== "all") {
      result = result.filter((p) => p.category.slug === category);
    }
    if (brand !== "all") {
      const brandName = BRANDS.find((b) => b.id === brand)?.name;
      if (brandName) result = result.filter((p) => p.brand.name === brandName);
    }
    // Price range filter — min and max inclusive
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
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }
    return result;
  }, [category, brand, priceMin, priceMax, sort, q, rating, inStockOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  /* ── Active filter chips ── */
  const activeChips = React.useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (q) {
      chips.push({
        key: "q",
        label: `"${q}"`,
        onRemove: () => updateParams({ q: null }),
      });
    }
    if (category !== "all") {
      const c = CATEGORIES.find((x) => x.id === category);
      if (c)
        chips.push({
          key: `cat-${category}`,
          label: c.name,
          onRemove: () => updateParams({ category: null }),
        });
    }
    if (brand !== "all") {
      const b = BRANDS.find((x) => x.id === brand);
      if (b)
        chips.push({
          key: `brand-${brand}`,
          label: b.name,
          onRemove: () => updateParams({ brand: null }),
        });
    }
    if (priceMin > GLOBAL_PRICE_MIN || priceMax < GLOBAL_PRICE_MAX) {
      const fmt = (v: number) =>
        v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}tr` : `${(v / 1000).toFixed(0)}K`;
      chips.push({
        key: "price",
        label: `${fmt(priceMin)} – ${fmt(priceMax)}`,
        onRemove: () => {
          updateParams({ priceMin: null, priceMax: null });
        },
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
  }, [category, brand, priceMin, priceMax, q, rating, inStockOnly, updateParams]);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        <Breadcrumb
          items={[
            { label: "Trang chủ", href: "/" },
            { label: q ? `Tìm: "${q}"` : "Tất cả sản phẩm" },
          ]}
          className="mb-4"
        />

        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">
              {q ? `Kết quả tìm kiếm` : "Tất cả sản phẩm"}
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              <span className="font-bold text-zinc-700 tabular-nums">
                {filtered.length}
              </span>{" "}
              sản phẩm
              {q && (
                <>
                  {" "}cho từ khoá{" "}
                  <span className="font-bold text-primary">"{q}"</span>
                </>
              )}
            </p>
          </div>

          {/* View + Sort */}
          <div className="flex items-center gap-2">
            {/* View toggle */}
            <div className="hidden sm:flex items-center bg-white border border-zinc-200 rounded-xl p-1">
              <button
                onClick={() => setView("grid")}
                aria-label="Grid lớn"
                aria-pressed={view === "grid"}
                className={cn(
                  "h-8 w-8 inline-flex items-center justify-center rounded-lg transition-colors",
                  view === "grid"
                    ? "bg-primary text-primary-foreground"
                    : "text-zinc-500 hover:text-zinc-900"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setView("compact")}
                aria-label="Grid nhỏ"
                aria-pressed={view === "compact"}
                className={cn(
                  "h-8 w-8 inline-flex items-center justify-center rounded-lg transition-colors",
                  view === "compact"
                    ? "bg-primary text-primary-foreground"
                    : "text-zinc-500 hover:text-zinc-900"
                )}
              >
                <Grid3x3 className="h-4 w-4" />
              </button>
            </div>

            {/* Sort dropdown */}
            <SortDropdown
              label="Sắp xếp:"
              options={SORT_OPTIONS}
              value={sort}
              onChange={(id) => updateParams({ sort: id })}
            />
          </div>
        </div>

        {/* Body: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* ── Sidebar filters ── */}
          <aside className="hidden lg:block">
            <ProductFilter
              filter={{ category, brand, priceMin, priceMax, minRating: rating, inStockOnly }}
              actions={{
                onCategoryChange: (v) => updateParams({ category: v }),
                onBrandChange: (v) => updateParams({ brand: v }),
                onPriceChange: ({ min, max }) =>
                  updateParams({
                    priceMin: String(min),
                    priceMax: String(max),
                  }),
                onRatingChange: (v) =>
                  updateParams({ rating: v == null ? null : String(v) }),
                onInStockChange: (v) =>
                  updateParams({ inStock: v ? "1" : null }),
                onClearAll: clearAll,
              }}
            />
          </aside>

          {/* ── Right content ── */}
          <div className="min-w-0">
            {/* Active filters bar */}
            <ActiveFiltersBar
              items={activeChips}
              onClearAll={clearAll}
            />

            {/* Mobile quick filter chips */}
            <MobileFilterChips
              label="Thương hiệu hot"
              chips={[
                { key: "apple", label: "iPhone", active: brand === "1", onClick: () => updateParams({ brand: brand === "1" ? null : "1" }) },
                { key: "samsung", label: "Samsung", active: brand === "2", onClick: () => updateParams({ brand: brand === "2" ? null : "2" }) },
                { key: "xiaomi", label: "Xiaomi", active: brand === "12", onClick: () => updateParams({ brand: brand === "12" ? null : "12" }) },
                { key: "dell", label: "Dell", active: brand === "3", onClick: () => updateParams({ brand: brand === "3" ? null : "3" }) },
                { key: "asus", label: "Asus", active: brand === "4", onClick: () => updateParams({ brand: brand === "4" ? null : "4" }) },
                { key: "sony", label: "Sony", active: brand === "9", onClick: () => updateParams({ brand: brand === "9" ? null : "9" }) },
              ]}
              className="mb-3"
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
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-zinc-100">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <Filter className="h-7 w-7 text-zinc-400" />
                </div>
                <p className="text-base font-bold text-zinc-900 mb-1">
                  Không tìm thấy sản phẩm
                </p>
                <p className="text-sm text-zinc-500 mb-4">
                  Thử thay đổi bộ lọc hoặc từ khoá tìm kiếm
                </p>
                <Button onClick={clearAll} className="rounded-xl">
                  Xoá bộ lọc
                </Button>
              </div>
            ) : (
              <motion.div
                layout
                className={cn(
                  "grid gap-3 md:gap-4",
                  view === "grid"
                    ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                    : "grid-cols-2 md:grid-cols-4 xl:grid-cols-5"
                )}
              >
                {pageItems.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
                  >
                    <ProductCard product={product} index={i} />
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
        filter={{ category, brand, priceMin, priceMax, minRating: rating, inStockOnly }}
        actions={{
          onCategoryChange: (v) => updateParams({ category: v }),
          onBrandChange: (v) => updateParams({ brand: v }),
          onPriceChange: ({ min, max }) =>
            updateParams({
              priceMin: String(min),
              priceMax: String(max),
            }),
          onRatingChange: (v) =>
            updateParams({ rating: v == null ? null : String(v) }),
          onInStockChange: (v) =>
            updateParams({ inStock: v ? "1" : null }),
          onClearAll: clearAll,
        }}
        resultCount={filtered.length}
      />

      <BackToTop />
    </div>
  );
}
