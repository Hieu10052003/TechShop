"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Trash2, ArrowRight, Package } from "lucide-react";
import { Container } from "@/components/shared";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/button";
import { useWishlistStore, useCartStore } from "@/store";
import { MOCK_PRODUCTS } from "@/data/products";
import { fadeUp, staggerContainer, staggerItem, spring } from "@/utils/motion";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const addToCart = useCartStore((s) => s.addItem);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  // Auto-select all
  React.useEffect(() => {
    setSelectedIds(new Set(items.map((i) => i.id)));
  }, [items.length]);

  // Recommendations
  const recommendations = MOCK_PRODUCTS.filter(
    (p) => !items.some((i) => i.id === p.id)
  ).slice(0, 8);

  if (items.length === 0) {
    return (
      <Container className="py-16 md:py-24">
        <div className="max-w-md mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={spring.bouncy}
            className="relative w-32 h-32 mx-auto mb-6"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" aria-hidden="true" />
            <div className="relative w-full h-full rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className="h-14 w-14 text-primary" aria-hidden="true" />
            </div>
          </motion.div>
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
            Chưa có sản phẩm yêu thích
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 mt-2 tracking-tight">
            Lưu lại những sản phẩm bạn thích
          </h1>
          <p className="text-sm md:text-base text-zinc-500 mt-3 leading-relaxed">
            Bấm vào biểu tượng{" "}
            <Heart className="inline h-4 w-4 text-primary fill-primary" aria-hidden="true" />{" "}
            trên bất kỳ sản phẩm nào để xem lại ở đây.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-6 rounded-2xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
          >
            <Link href="/products">
              Khám phá sản phẩm
              <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    );
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? new Set(items.map((i) => i.id)) : new Set());
  };

  const handleAddSelectedToCart = () => {
    selectedIds.forEach((id) => {
      const product = items.find((i) => i.id === id)?.product;
      if (product) addToCart(product, 1);
    });
  };

  const handleRemoveSelected = () => {
    if (confirm(`Xoá ${selectedIds.size} sản phẩm khỏi yêu thích?`)) {
      selectedIds.forEach((id) => {
        const item = items.find((i) => i.id === id);
        if (item) removeItem(item.product.id);
      });
      setSelectedIds(new Set());
    }
  };

  const allSelected = selectedIds.size === items.length;

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6 md:mb-8 flex items-end justify-between flex-wrap gap-3"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Danh sách yêu thích
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
              Có {items.length} sản phẩm
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Lưu lại những sản phẩm bạn đang cân nhắc
            </p>
          </div>
          <div className="flex items-center gap-2">
            {selectedIds.size > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                type="button"
                onClick={handleRemoveSelected}
                className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl border border-zinc-200 text-zinc-600 hover:border-primary/40 hover:text-primary text-xs font-bold transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Xoá đã chọn
              </motion.button>
            )}
            <button
              type="button"
              onClick={() => {
                if (confirm("Xoá tất cả sản phẩm yêu thích?")) clearWishlist();
              }}
              className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl text-zinc-500 hover:text-primary text-xs font-bold transition-colors"
            >
              Xoá tất cả
            </button>
          </div>
        </motion.div>

        {/* Bulk action bar */}
        <div className="rounded-2xl bg-white border border-zinc-100 p-4 flex items-center gap-3 mb-4">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={(e) => handleSelectAll(e.target.checked)}
              className="peer sr-only"
              aria-label="Chọn tất cả"
            />
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-md border-2 transition-colors ${
                allSelected
                  ? "bg-primary border-primary"
                  : "border-zinc-300 hover:border-zinc-400"
              }`}
            >
              {allSelected && (
                <svg viewBox="0 0 12 12" className="h-3 w-3 text-primary-foreground" aria-hidden="true">
                  <path
                    d="M2 6.5L4.5 9L10 3.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
            </span>
          </label>
          <span className="text-sm font-bold text-zinc-900">
            Chọn tất cả ({items.length})
          </span>
          <span className="text-xs text-zinc-500 ml-auto">
            {selectedIds.size}/{items.length} đã chọn
          </span>
        </div>

        {/* Wishlist items - dùng ProductGrid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <ProductGrid products={items.map((i) => i.product)} columns={4} />
        </motion.div>

        {/* Add selected to cart CTA */}
        {selectedIds.size > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={spring.snappy}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-zinc-200 shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.08)] lg:hidden"
          >
            <div className="container mx-auto px-3 py-3 flex items-stretch gap-2">
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="text-[10px] text-zinc-500 leading-none">Đã chọn</div>
                <div className="text-sm font-bold text-zinc-900 leading-tight">
                  {selectedIds.size} sản phẩm
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddSelectedToCart}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm shadow-sm shadow-primary/30 transition-colors"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Thêm vào giỏ
              </button>
            </div>
            <div className="h-[env(safe-area-inset-bottom)]" />
          </motion.div>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="mt-16 md:mt-20">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                Có thể bạn thích
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
                Sản phẩm tương tự
              </h2>
            </div>
            <ProductGrid products={recommendations} columns={4} />
          </div>
        )}
      </Container>
    </div>
  );
}
