import { Suspense } from "react";
import {
  FlashSale,
  NewsletterSection,
  TrustBadges,
  WhyUsSection,
} from "@/components/layout";
import { HeroBanner, PromotionBanner } from "@/components/banner";
import { CatalogBlock } from "@/components/catalog";
import { ProductGrid } from "@/components/product";
import { RecentlyViewed } from "@/components/shared";
import { getFeaturedProducts, MOCK_PRODUCTS } from "@/data/products";
import {
  MOCK_CATALOG_PHONE_TABLET,
  MOCK_CATALOG_LAPTOP_PC,
  MOCK_CATALOG_WATCH_AUDIO,
  MOCK_SIDE_BANNERS_PHONE,
  MOCK_SIDE_BANNERS_LAPTOP,
  MOCK_SIDE_BANNERS_WATCH_AUDIO,
} from "@/data/catalog";

function PhoneTabletBlock() {
  return (
    <CatalogBlock
      data={MOCK_CATALOG_PHONE_TABLET}
      sideBanners={MOCK_SIDE_BANNERS_PHONE}
    />
  );
}

function LaptopPcBlock() {
  return (
    <CatalogBlock
      data={MOCK_CATALOG_LAPTOP_PC}
      sideBanners={MOCK_SIDE_BANNERS_LAPTOP}
    />
  );
}

function WatchAudioBlock() {
  return (
    <CatalogBlock
      data={MOCK_CATALOG_WATCH_AUDIO}
      sideBanners={MOCK_SIDE_BANNERS_WATCH_AUDIO}
    />
  );
}

function FeaturedProductsSection() {
  const products = getFeaturedProducts().slice(0, 8);
  return (
    <ProductGrid
      products={products}
      badge="Sản phẩm hot"
      title="Nổi bật nhất tuần"
      subtitle="Được yêu thích và đánh giá cao nhất"
      viewAllHref="/products"
      columns={4}
    />
  );
}

function NewArrivalsSection() {
  const products = MOCK_PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  return (
    <ProductGrid
      products={products}
      badge="Mới về"
      title="Hàng mới cập nhật"
      subtitle="Xu hướng công nghệ mới nhất 2024"
      viewAllHref="/products?sort=newest"
      columns={4}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <TrustBadges />
      <FlashSale />
      <Suspense fallback={<div className="py-20" />}>
        <PhoneTabletBlock />
      </Suspense>
      <Suspense fallback={<div className="py-20" />}>
        <LaptopPcBlock />
      </Suspense>
      <Suspense fallback={<div className="py-20" />}>
        <WatchAudioBlock />
      </Suspense>
      <Suspense fallback={<div className="py-20" />}>
        <FeaturedProductsSection />
      </Suspense>
      <Suspense fallback={<div className="py-20" />}>
        <NewArrivalsSection />
      </Suspense>
      <WhyUsSection />
      <RecentlyViewed />
      <PromotionBanner />
      <NewsletterSection />
    </>
  );
}
