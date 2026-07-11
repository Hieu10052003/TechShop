"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Filter,
  Grid3x3,
  List,
  Trash2,
  ShoppingCart,
  X,
  Search,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { useWishlistStore, useCartStore } from "@/store";
import { formatPrice, cn } from "@/utils";
import { MOCK_PRODUCTS } from "@/data/products";
import type { Product } from "@/types";

const SORTS = [
  { id: "newest", label: "Mới thêm" },
  { id: "price-asc", label: "Giá tăng dần" },
  { id: "price-desc", label: "Giá giảm dần" },
  { id: "name", label: "Tên A-Z" },
];

export default function WishlistDetailPage() {
  const wishlistItems = useWishlistStore((s) => s.items);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const clearAll = useWishlistStore((s) => s.clearWishlist);
  const addToCart = useCartStore((s) => s.addItem);

  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [search, setSearch] = React.useState("");
  const [brandFilter, setBrandFilter] = React.useState<string>("all");
  const [sortBy, setSortBy] = React.useState("newest");
  const [inStockOnly, setInStockOnly] = React.useState(false);

  // Lấy product data từ items
  const products: Product[] = React.useMemo(() => {
    return wishlistItems
      .map((i) => MOCK_PRODUCTS.find((p) => p.id === i.product.id))
      .filter((p): p is Product => Boolean(p));
  }, [wishlistItems]);

  const brands = React.useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand.name))).sort();
  }, [products]);

  const filtered = React.useMemo(() => {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.name.toLowerCase().includes(q)
      );
    }

    if (brandFilter !== "all") {
      result = result.filter((p) => p.brand.name === brandFilter);
    }

    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [products, search, brandFilter, inStockOnly, sortBy]);

  if (products.length === 0) {
    return (
      <div className="bg-zinc-50/50 min-h-screen">
        <Container className="py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
            <AccountSidebar />
            <div className="rounded-2xl bg-white border border-zinc-100 p-12 text-center">
              <Heart className="h-12 w-12 text-zinc-300 mx-auto" />
              <p className="text-base font-bold text-zinc-900 mt-4">
                Danh sách yêu thích trống
              </p>
              <p className="text-sm text-zinc-500 mt-1 mb-5">
                Hãy thêm sản phẩm bạn yêu thích để xem lại sau
              </p>
              <Button asChild className="rounded-xl">
                <Link href="/products">Khám phá sản phẩm</Link>
              </Button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          <AccountSidebar />

          <div>
            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
              <div>
                <h1 className="text-xl md:text-2xl font-black text-zinc-900 tracking-tight">
                  Sản phẩm yêu thích
                </h1>
                <p className="text-sm text-zinc-500 mt-1">
                  {filtered.length}/{products.length} sản phẩm
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAll}
                  className="rounded-xl"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Xoá tất cả</span>
                </Button>
                <div className="flex items-center bg-white border border-zinc-200 rounded-xl p-0.5">
                  <button
                    onClick={() => setView("grid")}
                    className={cn(
                      "h-8 w-8 inline-flex items-center justify-center rounded-lg transition-colors",
                      view === "grid"
                        ? "bg-zinc-900 text-white"
                        : "text-zinc-500 hover:text-zinc-900"
                    )}
                    aria-label="Grid view"
                  >
                    <Grid3x3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={cn(
                      "h-8 w-8 inline-flex items-center justify-center rounded-lg transition-colors",
                      view === "list"
                        ? "bg-zinc-900 text-white"
                        : "text-zinc-500 hover:text-zinc-900"
                    )}
                    aria-label="List view"
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-4 mb-5">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-3">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
                  <input
                    type="search"
                    placeholder="Tìm trong yêu thích..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
                  />
                </div>
                <select
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                  className="h-11 px-3 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm font-bold"
                >
                  <option value="all">Tất cả thương hiệu</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-11 px-3 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm font-bold"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-zinc-100">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="rounded"
                  />
                  <span className="font-bold text-zinc-700">
                    Chỉ hiển thị còn hàng
                  </span>
                </label>
                {(search || brandFilter !== "all" || inStockOnly) && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setBrandFilter("all");
                      setInStockOnly(false);
                    }}
                    className="text-xs font-bold text-rose-500 hover:underline"
                  >
                    Xoá bộ lọc
                  </button>
                )}
              </div>
            </div>

            {/* List */}
            {filtered.length === 0 ? (
              <div className="rounded-2xl bg-white border border-zinc-100 p-12 text-center">
                <p className="text-sm text-zinc-500">
                  Không tìm thấy sản phẩm phù hợp
                </p>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.2) }}
                    className="group relative rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-md transition-all overflow-hidden"
                  >
                    <button
                      onClick={() => removeItem(p.id)}
                      className="absolute top-2 right-2 z-10 h-7 w-7 rounded-full bg-white/90 backdrop-blur-sm inline-flex items-center justify-center text-zinc-500 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                      aria-label="Xoá"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <Link href={`/products/${p.slug}`} className="block">
                      <div className="relative aspect-square bg-gradient-to-b from-white to-zinc-50">
                        <Image
                          src={p.images[0]}
                          alt={p.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-contain p-3 group-hover:scale-105 transition-transform"
                          unoptimized
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {p.brand.name}
                        </p>
                        <h3 className="text-sm font-bold text-zinc-900 line-clamp-2 mt-1 min-h-[36px]">
                          {p.name}
                        </h3>
                        <div className="flex items-baseline gap-1.5 mt-1.5">
                          <span className="text-sm font-black text-rose-600 tabular-nums">
                            {formatPrice(p.price)}
                          </span>
                          {p.discount > 0 && (
                            <span className="text-[10px] text-zinc-400 line-through tabular-nums">
                              {formatPrice(p.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                    <div className="px-3 pb-3">
                      <Button
                        size="sm"
                        onClick={() => addToCart(p)}
                        disabled={p.stock === 0}
                        className="w-full rounded-lg text-xs"
                      >
                        <ShoppingCart className="h-3 w-3" />
                        Thêm giỏ
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    className="group flex items-center gap-3 p-3 rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 transition-colors"
                  >
                    <Link
                      href={`/products/${p.slug}`}
                      className="relative h-20 w-20 rounded-lg overflow-hidden bg-zinc-50 shrink-0"
                    >
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                        unoptimized
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        {p.brand.name}
                      </p>
                      <Link href={`/products/${p.slug}`}>
                        <h3 className="text-sm font-bold text-zinc-900 line-clamp-2 group-hover:text-primary transition-colors">
                          {p.name}
                        </h3>
                      </Link>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-sm font-black text-rose-600 tabular-nums">
                          {formatPrice(p.price)}
                        </span>
                        {p.discount > 0 && (
                          <span className="text-xs text-zinc-400 line-through tabular-nums">
                            {formatPrice(p.originalPrice)}
                          </span>
                        )}
                        {p.stock === 0 && (
                          <span className="text-[10px] font-bold text-zinc-400">
                            · Hết hàng
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        size="sm"
                        onClick={() => addToCart(p)}
                        disabled={p.stock === 0}
                        className="rounded-lg text-xs"
                      >
                        <ShoppingCart className="h-3 w-3" />
                        <span className="hidden md:inline">Thêm</span>
                      </Button>
                      <button
                        onClick={() => removeItem(p.id)}
                        className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-zinc-500 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                        aria-label="Xoá"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}