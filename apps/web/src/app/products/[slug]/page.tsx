"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  useProductBySlug,
  useRelatedProducts,
  useFAQs,
  useAccessories,
} from "@/hooks/useProducts";
import {
  ProductGallery,
  ProductInfo,
  PromotionList,
  PolicyGrid,
  ProductActions,
  ProductTabs,
  RelatedProducts,
  StickyMobileBuyBar,
} from "@/components/product/detail";
import {
  Container,
  Skeleton,
  EmptyState,
  RecentlyViewed,
  useTrackProductView,
  ProductJsonLd,
  BreadcrumbJsonLd,
} from "@/components/shared";
import { useCartStore } from "@/store";
import type { SelectedVariant } from "@/types/product";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";

  const { data: product, isLoading, isError } = useProductBySlug(slug);
  const { data: relatedProducts = [] } = useRelatedProducts(
    product?.id ?? "",
    product?.category.slug ?? ""
  );
  const { data: faqs = [], isLoading: loadingFAQs } = useFAQs(product?.id ?? "");
  const { data: accessories = [] } = useAccessories(product?.id ?? "");

  const [selectedVariants, setSelectedVariants] = React.useState<SelectedVariant[]>([]);
  const [quantity, setQuantity] = React.useState(1);

  const addItem = useCartStore((s) => s.addItem);

  const trackView = useTrackProductView();

  React.useEffect(() => {
    if (product) {
      trackView({
        id: product.id,
        slug: product.slug,
        name: product.name,
        images: product.images,
        price: product.price,
        originalPrice: product.originalPrice,
        discount: product.discount,
      });
    }
  }, [product, trackView]);

  const finalPrice = React.useMemo(() => {
    if (!product) return 0;
    const modifier = selectedVariants.reduce((sum, v) => sum + v.priceModifier, 0);
    return product.price + modifier;
  }, [product, selectedVariants]);

  const finalOriginalPrice = React.useMemo(() => {
    if (!product) return 0;
    const modifier = selectedVariants.reduce((sum, v) => sum + v.priceModifier, 0);
    return product.originalPrice + modifier;
  }, [product, selectedVariants]);

  React.useEffect(() => {
    if (!product) return;
    const defaults = product.variants.map((v) => ({
      variantId: v.id,
      optionId: v.options[0]?.id ?? "",
      label: v.options[0]?.label ?? "",
      priceModifier: v.options[0]?.priceModifier ?? 0,
    }));
    setSelectedVariants(defaults);
    setQuantity(1);
  }, [product]);

  const handleVariantChange = (variant: SelectedVariant) => {
    setSelectedVariants((prev) => {
      const idx = prev.findIndex((v) => v.variantId === variant.variantId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = variant;
        return next;
      }
      return [...prev, variant];
    });
  };

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addItem(product, quantity);
    if (typeof window !== "undefined") {
      window.location.href = "/checkout";
    }
  };

  if (isLoading) return <ProductDetailSkeleton />;

  if (isError || !product) {
    return (
      <Container className="py-20">
        <EmptyState
          title="Không tìm thấy sản phẩm"
          description="Sản phẩm không tồn tại hoặc đã bị xoá"
          action={
            <Button asChild>
              <Link href="/products">Quay lại danh sách</Link>
            </Button>
          }
        />
      </Container>
    );
  }

  return (
    <div className="bg-white">
      <ProductJsonLd
        product={{
          name: product.name,
          description: product.description,
          image: product.images,
          price: finalPrice,
          originalPrice: finalOriginalPrice,
          brand: product.brand.name,
          slug: product.slug,
          rating: product.rating,
          reviewCount: product.reviewCount,
          availability: product.stock > 0 ? "InStock" : "OutOfStock",
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Trang chủ", href: "/" },
          { name: "Sản phẩm", href: "/products" },
          { name: product.category.name, href: `/categories/${product.category.slug}` },
          { name: product.name, href: `/products/${product.slug}` },
        ]}
      />
      <Container className="py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* LEFT - Gallery 45% */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
          >
            <ProductGallery
              images={product.images}
              productName={product.name}
              discount={product.discount}
            />
          </motion.div>

          {/* RIGHT - Info 55% */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <ProductInfo
              product={product}
              variants={product.variants}
              selectedVariants={selectedVariants}
              onVariantChange={handleVariantChange}
              finalPrice={finalPrice}
              finalOriginalPrice={finalOriginalPrice}
            />

            {/* Promotions */}
            {product.promotions.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold text-zinc-900">Khuyến mãi</h3>
                </div>
                <PromotionList promotions={product.promotions} />
              </div>
            )}

            {/* Actions */}
            <ProductActions
              product={product}
              price={finalPrice}
              originalPrice={finalOriginalPrice}
              quantity={quantity}
              maxQuantity={99}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />

            {/* Policies */}
            {product.policies.length > 0 && (
              <PolicyGrid policies={product.policies} />
            )}
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-12 md:mt-16">
          <ProductTabs
            product={product}
            faqs={faqs}
            accessories={accessories}
            isLoadingFAQs={loadingFAQs}
          />
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 md:mt-20">
            <RelatedProducts products={relatedProducts} />
          </div>
        )}

        {/* Recently viewed */}
        <div className="mt-12 md:mt-16">
          <RecentlyViewed />
        </div>
      </Container>

      {/* Sticky mobile buy bar */}
      <StickyMobileBuyBar
        product={product}
        price={finalPrice}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <Container className="py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        <div className="lg:col-span-5 space-y-3">
          <Skeleton variant="rectangle" className="aspect-square w-full" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} variant="rectangle" className="h-16 w-16" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="80%" className="h-8" />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="rectangle" className="h-32 w-full" />
          <Skeleton variant="rectangle" className="h-24 w-full" />
          <Skeleton variant="rectangle" className="h-14 w-full" />
        </div>
      </div>
    </Container>
  );
}