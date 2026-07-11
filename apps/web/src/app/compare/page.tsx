"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  GitCompare,
  Check,
  Minus,
  Star,
  ShoppingCart,
  Heart,
  Search,
  Trash2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useCompareStore, useCartStore, useWishlistStore } from "@/store";
import { MOCK_PRODUCTS } from "@/data/products";
import { formatPrice, cn } from "@/utils";
import type { Product } from "@/types";

function ComparePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = React.useState("");

  const items = useCompareStore((s) => s.items);
  const removeItem = useCompareStore((s) => s.removeItem);
  const addItem = useCompareStore((s) => s.addItem);
  const clearAll = useCompareStore((s) => s.clearAll);

  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const wishedIds = useWishlistStore((s) => s.items.map((i) => i.product.id));

  // Auto-add products from URL
  React.useEffect(() => {
    const ids = searchParams.get("ids")?.split(",").filter(Boolean) || [];
    if (ids.length > 0 && items.length === 0) {
      const toAdd = ids
        .map((id) => MOCK_PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, 4);
      toAdd.forEach((p) => addItem(p));
    }
  }, [searchParams, items.length, addItem]);

  const searchResults = React.useMemo(() => {
    if (!search) return [];
    const q = search.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.name.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [search]);

  const maxSpecLength = Math.max(
    ...items.map((p) => p.specs?.length || 0),
    0
  );

  if (items.length === 0) {
    return (
      <EmptyState
        search={search}
        setSearch={setSearch}
        results={searchResults}
        onAdd={(p) => {
          addItem(p);
          setSearch("");
        }}
        isInCompare={() => false}
      />
    );
  }

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary mb-1.5">
              <GitCompare className="h-3 w-3" />
              So sánh
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">
              So sánh sản phẩm
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Đang so sánh {items.length} sản phẩm (tối đa 4)
            </p>
          </div>
          <Button
            variant="outline"
            onClick={clearAll}
            className="rounded-xl"
          >
            <Trash2 className="h-4 w-4" />
            Xoá tất cả
          </Button>
        </div>

        {/* Quick add */}
        {items.length < 4 && (
          <div className="rounded-2xl bg-white border border-zinc-100 p-4 mb-5">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
              <input
                type="search"
                placeholder="Thêm sản phẩm để so sánh..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
              />
            </div>
            {searchResults.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      addItem(p);
                      setSearch("");
                    }}
                    disabled={items.some((i) => i.id === p.id)}
                    className="flex items-center gap-2 p-2 rounded-lg border border-zinc-200 hover:border-primary hover:bg-primary/5 disabled:opacity-50 transition-colors text-left"
                  >
                    <div className="relative h-10 w-10 rounded-md bg-zinc-100 overflow-hidden shrink-0">
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-zinc-900 truncate">
                        {p.name}
                      </p>
                      <p className="text-[10px] text-primary tabular-nums">
                        {formatPrice(p.price)}
                      </p>
                    </div>
                    {items.some((i) => i.id === p.id) ? (
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Plus className="h-4 w-4 text-zinc-400 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Comparison table */}
        <div className="rounded-2xl bg-white border border-zinc-100 overflow-hidden">
          <div className="overflow-x-auto">
            <div
              className="grid"
              style={{
                gridTemplateColumns: `200px repeat(${items.length}, minmax(220px, 1fr))`,
              }}
            >
              {/* Product headers */}
              <div className="bg-zinc-50/80 border-b border-zinc-100 p-4">
                <p className="text-xs font-black uppercase tracking-wider text-zinc-500">
                  Sản phẩm
                </p>
              </div>
              {items.map((product) => (
                <div
                  key={product.id}
                  className="border-l border-zinc-100 bg-zinc-50/80 p-4 relative"
                >
                  <button
                    onClick={() => removeItem(product.id)}
                    className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white border border-zinc-200 inline-flex items-center justify-center hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 transition-colors"
                    aria-label="Xoá"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              {/* Image + name + price */}
              <div className="border-b border-zinc-100 p-4" />
              {items.map((product) => (
                <div
                  key={product.id}
                  className="border-l border-b border-zinc-100 p-4"
                >
                  <Link href={`/products/${product.slug}`} className="block group">
                    <div className="relative aspect-square bg-gradient-to-b from-white to-zinc-50 rounded-lg overflow-hidden mb-3">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-contain p-3 group-hover:scale-105 transition-transform"
                        unoptimized
                      />
                      {product.discount > 0 && (
                        <span className="absolute top-1.5 left-1.5 inline-flex items-center px-1.5 py-0.5 rounded-md bg-primary text-primary-foreground text-[10px] font-extrabold">
                          -{product.discount}%
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-black text-zinc-900 line-clamp-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-[10px] text-primary font-bold uppercase tracking-wider mt-1">
                    {product.brand.name}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-2">
                    <span className="text-base font-black text-rose-600 tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    {product.discount > 0 && (
                      <span className="text-xs text-zinc-400 line-through tabular-nums">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-zinc-700 tabular-nums">
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      ({product.reviewCount})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3">
                    <Button
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      size="sm"
                      className="flex-1 rounded-lg text-xs font-bold"
                    >
                      <ShoppingCart className="h-3 w-3" />
                      Thêm
                    </Button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={cn(
                        "h-7 w-7 rounded-lg inline-flex items-center justify-center transition-colors",
                        wishedIds.includes(product.id)
                          ? "bg-rose-500 text-white"
                          : "bg-zinc-100 text-zinc-500 hover:text-rose-500"
                      )}
                      aria-label="Yêu thích"
                    >
                      <Heart
                        className={cn(
                          "h-3.5 w-3.5",
                          wishedIds.includes(product.id) && "fill-current"
                        )}
                      />
                    </button>
                  </div>
                </div>
              ))}

              {/* Specs rows */}
              <CompareRow label="Giá hiện tại">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    <span className="text-sm font-black text-rose-600 tabular-nums">
                      {formatPrice(p.price)}
                    </span>
                  </div>
                ))}
              </CompareRow>

              <CompareRow label="Giá gốc">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    {p.discount > 0 ? (
                      <span className="text-sm text-zinc-400 line-through tabular-nums">
                        {formatPrice(p.originalPrice)}
                      </span>
                    ) : (
                      <Minus className="h-4 w-4 text-zinc-300" />
                    )}
                  </div>
                ))}
              </CompareRow>

              <CompareRow label="Giảm giá">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    {p.discount > 0 ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-50 text-rose-600 text-xs font-extrabold">
                        -{p.discount}%
                      </span>
                    ) : (
                      <Minus className="h-4 w-4 text-zinc-300" />
                    )}
                  </div>
                ))}
              </CompareRow>

              <CompareRow label="Đánh giá">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-zinc-900 tabular-nums">
                        {p.rating.toFixed(1)}
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        ({p.reviewCount})
                      </span>
                    </div>
                  </div>
                ))}
              </CompareRow>

              <CompareRow label="Danh mục">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    <span className="text-sm text-zinc-700">{p.category.name}</span>
                  </div>
                ))}
              </CompareRow>

              <CompareRow label="Thương hiệu">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    <span className="text-sm text-zinc-700">{p.brand.name}</span>
                  </div>
                ))}
              </CompareRow>

              <CompareRow label="Tình trạng">
                {items.map((p) => (
                  <div key={p.id} className="border-l border-zinc-100 px-4 py-3">
                    {p.stock > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <Check className="h-3 w-3" />
                        Còn hàng
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-zinc-400">Hết hàng</span>
                    )}
                  </div>
                ))}
              </CompareRow>

              {/* Specs */}
              {Array.from({ length: maxSpecLength }).map((_, i) => (
                <CompareRow
                  key={i}
                  label={items[0]?.specs?.[i]?.label || `Thông số ${i + 1}`}
                >
                  {items.map((p) => (
                    <div
                      key={p.id}
                      className="border-l border-zinc-100 px-4 py-3"
                    >
                      <span className="text-sm text-zinc-700">
                        {p.specs?.[i]?.value || "—"}
                      </span>
                    </div>
                  ))}
                </CompareRow>
              ))}
            </div>
          </div>
        </div>

        {/* Diff highlighting */}
        <div className="mt-6 rounded-2xl bg-blue-50 border border-blue-200 p-4 flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-blue-900">
              Mẹo: Phát hiện sự khác biệt nhanh
            </p>
            <p className="text-xs text-blue-700 mt-1 leading-relaxed">
              Các thông số giống nhau sẽ giúp bạn thấy rõ điểm khác biệt quan trọng
              giữa các sản phẩm.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

function CompareRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="bg-zinc-50/50 border-b border-zinc-100 px-4 py-3 text-xs font-black uppercase tracking-wider text-zinc-500">
        {label}
      </div>
      {children}
    </>
  );
}

function EmptyState({
  search,
  setSearch,
  results,
  onAdd,
  isInCompare,
}: {
  search: string;
  setSearch: (v: string) => void;
  results: Product[];
  onAdd: (p: Product) => void;
  isInCompare: (id: string) => boolean;
}) {
  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-12 md:py-16 max-w-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex h-20 w-20 rounded-3xl bg-primary/10 items-center justify-center mb-4">
            <GitCompare className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">
            So sánh sản phẩm
          </h1>
          <p className="text-sm text-zinc-500 mt-2">
            Thêm 2-4 sản phẩm để bắt đầu so sánh thông số, giá và tính năng
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-zinc-100 p-5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
            <input
              type="search"
              placeholder="Tìm sản phẩm để thêm vào so sánh..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
            />
          </div>
          {results.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
              {results.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onAdd(p)}
                  disabled={isInCompare(p.id)}
                  className="flex items-center gap-3 p-3 rounded-xl border border-zinc-200 hover:border-primary hover:bg-primary/5 disabled:opacity-50 transition-colors text-left"
                >
                  <div className="relative h-12 w-12 rounded-md bg-zinc-100 overflow-hidden shrink-0">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-zinc-900 truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-primary font-bold tabular-nums">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                  <Plus className="h-4 w-4 text-zinc-400" />
                </button>
              ))}
            </div>
          )}
          {!search && (
            <div className="text-center py-6">
              <p className="text-xs text-zinc-500">
                Gợi ý: iPhone 15 Pro Max, Galaxy S24 Ultra, MacBook Pro M3
              </p>
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/products">
              Hoặc khám phá sản phẩm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default function ComparePage() {
  return (
    <React.Suspense fallback={<div className="py-20" />}>
      <ComparePageInner />
    </React.Suspense>
  );
}