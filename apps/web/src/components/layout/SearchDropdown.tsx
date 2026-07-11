"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  TrendingUp,
  Clock,
  Tag,
  ArrowRight,
} from "lucide-react";
import { cn, formatPrice } from "@/utils";
import { MOCK_PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/constants";
import { normalize, searchProducts } from "@/lib/search";

const RECENT_SEARCHES_KEY = "techshop-recent-searches";
const MAX_RECENT = 5;
const MAX_SUGGESTIONS = 6;

function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string) {
  if (!query.trim()) return;
  const recent = getRecentSearches().filter((s) => s !== query);
  const updated = [query, ...recent].slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
}

function removeRecentSearch(query: string) {
  const recent = getRecentSearches().filter((s) => s !== query);
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recent));
}

function clearRecentSearches() {
  localStorage.removeItem(RECENT_SEARCHES_KEY);
}

// (legacy fuzzyMatch removed; using lib/search.ts scoring engine instead)

interface SearchDropdownProps {
  query: string;
  onQueryChange: (q: string) => void;
  onClose: () => void;
}

export function SearchDropdown({
  query,
  onQueryChange,
  onClose,
}: SearchDropdownProps) {
  const router = useRouter();
  const [recentSearches, setRecentSearches] = React.useState<string[]>([]);
  const [selectedIdx, setSelectedIdx] = React.useState(-1);

  // Synchronous, instant search — no debounce, no minChars gate.
  // With ~5 products in MOCK_PRODUCTS, search is microsecond-fast.
  // Runs on every keystroke; memoized so identical queries don't recompute.
  const { suggestions, brandSuggestions } = React.useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return { suggestions: [], brandSuggestions: [] };
    }
    const top = searchProducts(MOCK_PRODUCTS, trimmed, { limit: 6, minScore: 30 });
    const products = top.map((s) => s.product);
    // Inline brand extraction
    const normalized = normalize(trimmed);
    const brandMap = new Map<string, { name: string; slug: string }>();
    for (const p of MOCK_PRODUCTS) {
      const brand = p.brand.name;
      const brandSlug = p.brand.slug;
      if (
        !brandMap.has(brandSlug) &&
        (normalize(brand).includes(normalized) ||
          normalize(brand).split(/\s+/).some((t) => t.startsWith(normalized)) ||
          normalize(brand) === normalized)
      ) {
        brandMap.set(brandSlug, { name: brand, slug: brandSlug });
      }
    }
    return {
      suggestions: products,
      brandSuggestions: Array.from(brandMap.values()).slice(0, 4),
    };
  }, [query]);

  // Load recent searches on mount
  React.useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  // Reset selection when query changes
  React.useEffect(() => {
    setSelectedIdx(-1);
  }, [query]);

  const categorySuggestions = query.trim()
    ? CATEGORIES.filter((c) => {
        const n = normalize(c.name);
        const q = normalize(query);
        if (!q) return false;
        if (n.includes(q)) return true;
        // Word-boundary prefix match
        return n.split(/\s+/).some((t) => t.startsWith(q) && q.length >= 2);
      }).slice(0, 4)
    : [];

  const handleSelect = (text: string) => {
    saveRecentSearch(text);
    onQueryChange(text);
    router.push(`/search?q=${encodeURIComponent(text)}`);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const total = suggestions.length + brandSuggestions.length + categorySuggestions.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(i + 1, total - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      if (selectedIdx >= 0 && selectedIdx < suggestions.length) {
        handleSelect(suggestions[selectedIdx].name);
      } else if (
        selectedIdx >= suggestions.length &&
        selectedIdx < suggestions.length + brandSuggestions.length
      ) {
        const brand = brandSuggestions[selectedIdx - suggestions.length];
        router.push(`/brands/${brand.slug}`);
        onClose();
      } else if (
        selectedIdx >= suggestions.length + brandSuggestions.length &&
        selectedIdx < total
      ) {
        handleSelect(
          categorySuggestions[selectedIdx - suggestions.length - brandSuggestions.length].name
        );
      } else if (query.trim()) {
        handleSelect(query.trim());
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  const handleRemoveRecent = (e: React.MouseEvent, q: string) => {
    e.stopPropagation();
    removeRecentSearch(q);
    setRecentSearches(getRecentSearches());
  };

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;
  const hasSuggestions =
    suggestions.length > 0 ||
    brandSuggestions.length > 0 ||
    categorySuggestions.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15 }}
      className="absolute left-0 top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-zinc-100 z-50 overflow-hidden"
      onKeyDown={handleKeyDown}
      role="listbox"
      aria-label="Kết quả tìm kiếm"
    >
      {/* Search suggestions */}
      {hasQuery && (
        <div className="px-4 pt-3 pb-2">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              {hasSuggestions
                ? `Kết quả cho "${query}"`
                : `Không tìm thấy "${query}"`}
            </p>
            <button
              onClick={() => onQueryChange("")}
              className="text-xs text-zinc-400 hover:text-zinc-700 font-bold flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              Xoá
            </button>
          </div>

          {/* Products */}
          {suggestions.length > 0 ? (
            <div className="mb-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 px-1 flex items-center justify-between">
                <span>Sản phẩm</span>
                <span className="text-primary normal-case tracking-normal font-bold">
                  {suggestions.length} kết quả
                </span>
              </p>
              {suggestions.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  onClick={() => {
                    saveRecentSearch(p.name);
                    onClose();
                  }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-50 transition-colors group",
                    selectedIdx === i && "bg-zinc-50"
                  )}
                  role="option"
                  aria-selected={selectedIdx === i}
                >
                  <div className="relative h-10 w-10 rounded-lg bg-zinc-50 overflow-hidden shrink-0">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="40px"
                      className="object-contain p-1"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-zinc-900 line-clamp-1 group-hover:text-primary transition-colors">
                      {p.name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {p.brand.name} ·{" "}
                      <span className="text-rose-600 font-black">
                        {formatPrice(p.price)}
                      </span>
                    </p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-300 group-hover:text-primary shrink-0" />
                </Link>
              ))}
            </div>
          ) : null}

          {/* Brand suggestions */}
          {brandSuggestions.length > 0 && (
            <div className="mb-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 px-1">
                Thương hiệu
              </p>
              {brandSuggestions.map((b, i) => {
                const idx = suggestions.length + i;
                return (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    onClick={() => {
                      saveRecentSearch(b.name);
                      onClose();
                    }}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-zinc-50 transition-colors group",
                      selectedIdx === idx && "bg-zinc-50"
                    )}
                    role="option"
                    aria-selected={selectedIdx === idx}
                  >
                    <Tag className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="text-sm font-bold text-zinc-900 group-hover:text-primary">
                      {b.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Categories */}
          {categorySuggestions.length > 0 && (
            <div className="mb-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 px-1">
                Danh mục
              </p>
              {categorySuggestions.map((c, i) => {
                const idx = suggestions.length + brandSuggestions.length + i;
                return (
                  <Link
                    key={c.slug}
                    href={`/categories/${c.slug}`}
                    onClick={() => {
                      saveRecentSearch(c.name);
                      onClose();
                    }}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-zinc-50 transition-colors group",
                      selectedIdx === idx && "bg-zinc-50"
                    )}
                    role="option"
                    aria-selected={selectedIdx === idx}
                  >
                    <Tag className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="text-sm font-semibold text-zinc-700 group-hover:text-primary">
                      {c.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {!hasSuggestions && (
            <div className="py-6 text-center">
              <Search className="h-8 w-8 text-zinc-300 mx-auto mb-2" />
              <p className="text-sm font-bold text-zinc-500">
                Không tìm thấy kết quả
              </p>
              <Link
                href={`/search?q=${encodeURIComponent(query)}`}
                onClick={onClose}
                className="text-xs text-primary font-bold hover:underline mt-1 inline-block"
              >
                Tìm kiếm nâng cao →
              </Link>
            </div>
          )}

          {/* Search full page */}
          <div className="pt-2 border-t border-zinc-100">
            <Link
              href={`/search?q=${encodeURIComponent(query)}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-primary hover:bg-primary/5 rounded-xl transition-colors"
            >
              <Search className="h-4 w-4" />
              Xem tất cả kết quả cho "{query}"
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Recent searches — only when no query */}
      {!hasQuery && recentSearches.length > 0 && (
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Tìm kiếm gần đây
            </p>
            <button
              onClick={() => {
                clearRecentSearches();
                setRecentSearches([]);
              }}
              className="text-[10px] text-zinc-400 hover:text-zinc-700 font-bold"
            >
              Xoá tất cả
            </button>
          </div>
          <div className="space-y-0.5">
            {recentSearches.map((s) => (
              <button
                key={s}
                onClick={() => handleSelect(s)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-zinc-50 transition-colors text-left"
              >
                <Clock className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                <span className="text-sm font-semibold text-zinc-700 flex-1 truncate">
                  {s}
                </span>
                <button
                  onClick={(e) => handleRemoveRecent(e, s)}
                  className="h-6 w-6 rounded-md inline-flex items-center justify-center text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200 transition-colors shrink-0"
                  aria-label={`Xoá "${s}" khỏi lịch sử`}
                >
                  <X className="h-3 w-3" />
                </button>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Trending — shown when no query & no recent */}
      {!hasQuery && recentSearches.length === 0 && (
        <div className="px-4 py-3">
          <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 flex items-center gap-1 mb-2">
            <TrendingUp className="h-3 w-3" />
            Xu hướng tìm kiếm
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["iPhone 15", "MacBook Air M3", "AirPods Pro", "Samsung Galaxy S24", "Xiaomi 14"].map(
              (t) => (
                <button
                  key={t}
                  onClick={() => handleSelect(t)}
                  className="px-3 py-1.5 rounded-full bg-zinc-100 text-xs font-bold text-zinc-700 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {t}
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Keyboard hint */}
      <div className="px-4 py-2 border-t border-zinc-100 bg-zinc-50/50 flex items-center gap-4 text-[10px] text-zinc-400 font-bold">
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-white border border-zinc-200 shadow-sm text-[9px]">↑↓</kbd>
          di chuyển
        </span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-white border border-zinc-200 shadow-sm text-[9px]">Enter</kbd>
          chọn
        </span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-white border border-zinc-200 shadow-sm text-[9px]">Esc</kbd>
          đóng
        </span>
      </div>
    </motion.div>
  );
}
