"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, Sparkles, Heart, ArrowRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Container,
  EmptyState,
} from "@/components/shared";
import {
  CartItem,
  CartSummary,
  SuggestedAddOns,
  StickyCartBar,
} from "@/components/cart";
import { useCartStore, useWishlistStore } from "@/store";
import { MOCK_PRODUCTS } from "@/data/products";
import { formatPrice } from "@/utils";
import { useCreateOrder } from "@/hooks/useProducts";

const SUGGESTIONS = MOCK_PRODUCTS.filter(
  (p) => p.category.slug !== "dien-thoai" && p.category.slug !== "laptop"
).slice(0, 8);

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistAdd = useWishlistStore((s) => s.addItem);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());
  const [coupon, setCoupon] = React.useState<{
    code: string;
    discount: number;
    label: string;
  } | null>(null);

  const createOrder = useCreateOrder();

  // Auto-select all on mount
  React.useEffect(() => {
    setSelectedIds(new Set(items.map((i) => i.id)));
  }, [items.length]);

  const selectedItems = items.filter((i) => selectedIds.has(i.id));
  const subtotal = selectedItems.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const totalSavings = selectedItems.reduce(
    (sum, i) =>
      sum +
      (i.product.originalPrice - i.product.price) * i.quantity,
    0
  );
  const shipping = subtotal === 0 ? 0 : subtotal >= 500000 ? 0 : 30000;
  const finalTotal =
    subtotal - (coupon?.discount ?? 0) + shipping;

  const handleSelectChange = (id: string, selected: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (selected) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(items.map((i) => i.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleMoveToWishlist = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      wishlistAdd(item.product);
      removeItem(id);
    }
  };

  const handleClearAll = () => {
    if (selectedIds.size === 0) return;
    if (confirm(`Xoá ${selectedIds.size} sản phẩm đã chọn?`)) {
      selectedIds.forEach((id) => removeItem(id));
      setSelectedIds(new Set());
    }
  };

  const handleCheckout = async () => {
    if (selectedItems.length === 0) return;
    try {
      await createOrder.mutateAsync({
        items: selectedItems.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          price: i.product.price,
        })),
        shippingAddress: {
          fullName: "",
          phone: "",
          province: "",
          district: "",
          ward: "",
          street: "",
        },
        paymentMethod: "cod",
        shippingMethod: "standard",
        couponCode: coupon?.code,
      });
      if (typeof window !== "undefined") {
        window.location.href = "/checkout";
      }
    } catch (err) {
      // In a real app, show toast notification
      if (typeof window !== "undefined") {
        window.location.href = "/checkout";
      }
    }
  };

  if (items.length === 0) {
    return <EmptyCartView />;
  }

  const allSelected = selectedIds.size === items.length && items.length > 0;

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 md:mb-8 flex items-end justify-between flex-wrap gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              Giỏ hàng của bạn
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 mt-1">
              Có {items.length} sản phẩm
            </h1>
          </div>
          {selectedIds.size > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-red-500 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" /> Xoá {selectedIds.size} sản phẩm đã chọn
            </motion.button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          {/* LEFT - Cart items 70% */}
          <div className="lg:col-span-7 space-y-3">
            {/* Select all bar */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-4 flex items-center gap-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="peer sr-only"
                />
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${
                    allSelected
                      ? "bg-zinc-900 border-zinc-900"
                      : "border-zinc-300"
                  }`}
                >
                  {allSelected && (
                    <svg viewBox="0 0 12 12" className="h-3 w-3 text-white">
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

            {/* Items */}
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  selected={selectedIds.has(item.id)}
                  onSelectChange={handleSelectChange}
                  onQuantityChange={updateQuantity}
                  onRemove={removeItem}
                  onMoveToWishlist={handleMoveToWishlist}
                />
              ))}
            </AnimatePresence>

            {/* Suggested add-ons */}
            <SuggestedAddOns products={SUGGESTIONS} />
          </div>

          {/* RIGHT - Summary 30% */}
          <div className="lg:col-span-3">
            <CartSummary
              subtotal={subtotal}
              totalSavings={totalSavings}
              shippingFee={shipping}
              coupon={coupon}
              onApplyCoupon={setCoupon}
              onRemoveCoupon={() => setCoupon(null)}
              onCheckout={handleCheckout}
              isCheckingOut={createOrder.isPending}
              selectedCount={selectedItems.length}
            />
          </div>
        </div>
      </Container>

      {/* Sticky mobile checkout bar */}
      <StickyCartBar
        totalItems={items.length}
        totalPrice={finalTotal}
        selectedCount={selectedItems.length}
        onCheckout={handleCheckout}
        onClearSelected={handleClearAll}
        isCheckingOut={createOrder.isPending}
      />
    </div>
  );
}

function EmptyCartView() {
  return (
    <Container className="py-16 md:py-24">
      <div className="max-w-md mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className="relative w-32 h-32 mx-auto mb-6"
        >
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" aria-hidden="true" />
          <div className="relative w-full h-full rounded-full bg-primary/10 flex items-center justify-center">
            <ShoppingCart className="h-14 w-14 text-primary" aria-hidden="true" />
          </div>
        </motion.div>
        <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-2">
          Giỏ hàng trống
        </h1>
        <p className="text-sm text-zinc-500 mb-6">
          Khám phá và thêm sản phẩm yêu thích vào giỏ hàng
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <Button
            asChild
            size="lg"
            className="rounded-2xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
          >
            <Link href="/products">
              <Sparkles className="h-4 w-4 mr-1" />
              Khám phá sản phẩm
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-2xl font-bold border-2"
          >
            <Link href="/wishlist">
              <Heart className="h-4 w-4 mr-1" />
              Yêu thích của tôi
            </Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}