"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowDownNarrowWide,
  ChevronDown,
} from "lucide-react";
import { Container } from "@/components/shared";
import { ProductGrid } from "@/components/product/ProductGrid";
import { MOCK_PRODUCTS } from "@/data/products";
import { fadeUp, spring } from "@/utils/motion";
import { cn } from "@/utils";
import { searchProducts } from "@/lib/search";

type SortOption = "relevance" | "price-asc" | "price-desc" | "discount" | "newest";
type PriceRange = "all" | "under-5m" | "5-15m" | "15-30m" | "over-30m";

const SORT_LABELS: Record<SortOption, string> = {
  relevance: "Liên quan nhất",
  "price-asc": "Giá thấp → cao",
  "price-desc": "Giá cao → thấp",
  discount: "Giảm giá nhiều nhất",
  newest: "Mới nhất",
};

const PRICE_RANGES: { id: PriceRange; label: string; min: number; max: number }[] = [
  { id: "all", label: "Tất cả", min: 0, max: Infinity },
  { id: "under-5m", label: "Dưới 5 triệu", min: 0, max: 5_000_000 },
  { id: "5-15m", label: "5 - 15 triệu", min: 5_000_000, max: 15_000_000 },
  { id: "15-30m", label: "15 - 30 triệu", min: 15_000_000, max: 30_000_000 },
  { id: "over-30m", label: "Trên 30 triệu", min: 30_000_000, max: Infinity },
];

export default function SearchPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen" />}>
      <SearchPageInner />
    </React.Suspense>
  );
}

function SearchPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = React.useState(initialQuery);
  const [sortBy, setSortBy] = React.useState<SortOption>("relevance");
  const [priceRange, setPriceRange] = React.useState<PriceRange>("all");
  const [showFilters, setShowFilters] = React.useState(false);
  const [searchInput, setSearchInput] = React.useState(initialQuery);

  // Mirror URL → state on initial mount and when URL changes externally
  React.useEffect(() => {
    setQuery(initialQuery);
    setSearchInput(initialQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  // Smart search + filter (synchronous — no debounce)
  const results = React.useMemo(() => {
    if (!searchInput.trim()) {
      let list = MOCK_PRODUCTS;
      const range = PRICE_RANGES.find((r) => r.id === priceRange)!;
      list = list.filter((p) => p.price >= range.min && p.price < range.max);
      switch (sortBy) {
        case "price-asc": return [...list].sort((a, b) => a.price - b.price);
        case "price-desc": return [...list].sort((a, b) => b.price - a.price);
        case "discount": return [...list].sort((a, b) => b.discount - a.discount);
        case "newest":
          return [...list].sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        default: return list;
      }
    }

    // Run scoring search engine
    const scored = searchProducts(MOCK_PRODUCTS, searchInput);
    let list = scored.map((s) => s.product);

    const range = PRICE_RANGES.find((r) => r.id === priceRange)!;
    list = list.filter((p) => p.price >= range.min && p.price < range.max);

    if (sortBy !== "relevance") {
      switch (sortBy) {
        case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
        case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
        case "discount": list = [...list].sort((a, b) => b.discount - a.discount); break;
        case "newest":
          list = [...list].sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          break;
      }
    }
    return list;
  }, [searchInput, sortBy, priceRange]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(searchInput);
    const params = new URLSearchParams(searchParams.toString());
    if (searchInput) params.set("q", searchInput);
    else params.delete("q");
    router.push(`/search?${params.toString()}`);
  };

  const activeFilters = [priceRange !== "all" ? priceRange : null].filter(Boolean).length;

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        {/* Search bar */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <form
            onSubmit={handleSearch}
            className="flex items-stretch gap-2 mb-6"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Tìm kiếm sản phẩm, thương hiệu, danh mục..."
                className="w-full h-12 pl-12 pr-20 rounded-2xl bg-white border-2 border-zinc-100 focus:border-primary focus:outline-none text-sm transition-colors"
                autoFocus
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setQuery("");
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-zinc-100 text-zinc-400"
                  aria-label="Xoá"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="shrink-0 h-12 px-5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Tìm kiếm
            </button>
          </form>
        </motion.div>

        {/* Results header */}
        <div className="flex items-end justify-between flex-wrap gap-3 mb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Kết quả tìm kiếm
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
              {searchInput ? (
                <>
                  "<span className="text-primary">{searchInput}</span>"
                </>
              ) : (
                "Tất cả sản phẩm"
              )}
            </h1>
            <p className="text-sm text-zinc-500 mt-1 tabular-nums flex items-center gap-1.5">
              <span>{results.length} kết quả</span>
              {activeFilters > 0 && ` · ${activeFilters} bộ lọc đang áp dụng`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-bold transition-colors",
                showFilters || activeFilters > 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:border-primary/40"
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Bộ lọc
              {activeFilters > 0 && (
                <span className="ml-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-foreground text-primary text-[10px] font-bold px-1">
                  {activeFilters}
                </span>
              )}
            </button>

            <SortDropdown sortBy={sortBy} onChange={setSortBy} />
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring.smooth}
            className="overflow-hidden mb-5"
          >
            <div className="rounded-2xl bg-white border border-zinc-100 p-5 space-y-4">
              <FilterGroup
                title="Khoảng giá"
                options={PRICE_RANGES.map((r) => ({ id: r.id, label: r.label }))}
                value={priceRange}
                onChange={(v) => setPriceRange(v as PriceRange)}
              />
              <button
                type="button"
                onClick={() => {
                  setPriceRange("all");
                }}
                className="text-xs font-bold text-zinc-500 hover:text-primary"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          </motion.div>
        )}

        {/* Results grid */}
        {results.length > 0 ? (
          <ProductGrid products={results} columns={4} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
              <Search className="h-9 w-9 text-zinc-400" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-zinc-900 mb-1">
              {searchInput
                ? `Không tìm thấy "${searchInput}"`
                : "Không có sản phẩm trong tầm giá này"}
            </h2>
            <p className="text-sm text-zinc-500 max-w-sm mb-4">
              {searchInput
                ? "Thử từ khoá khác hoặc điều chỉnh bộ lọc để có nhiều kết quả hơn."
                : "Thử mở rộng khoảng giá hoặc bỏ bộ lọc."}
            </p>
            {searchInput && (
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="text-xs text-zinc-500">Gợi ý:</span>
                {["iPhone", "Samsung Galaxy", "MacBook", "AirPods", "Laptop"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSearchInput(s);
                      setQuery(s);
                      const params = new URLSearchParams(searchParams.toString());
                      params.set("q", s);
                      router.push(`/search?${params.toString()}`);
                    }}
                    className="px-3 h-8 rounded-full bg-zinc-100 hover:bg-primary/10 hover:text-primary text-xs font-bold text-zinc-700 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </div>
  );
}

function FilterGroup({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={cn(
                "px-3 h-9 rounded-xl text-xs font-bold transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SortDropdown({
  sortBy,
  onChange,
}: {
  sortBy: SortOption;
  onChange: (v: SortOption) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-white border border-zinc-200 text-zinc-700 text-xs font-bold hover:border-primary/40"
      >
        <ArrowDownNarrowWide className="h-3.5 w-3.5" aria-hidden="true" />
        {SORT_LABELS[sortBy]}
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring.snappy}
          className="absolute right-0 top-full mt-2 z-30 min-w-[200px] rounded-2xl bg-white border border-zinc-100 shadow-lg p-1.5"
        >
          {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={cn(
                  "w-full text-left px-3 h-9 rounded-xl text-xs font-medium hover:bg-zinc-50 transition-colors",
                  sortBy === opt && "text-primary font-bold bg-primary/5"
                )}
              >
                {SORT_LABELS[opt]}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
