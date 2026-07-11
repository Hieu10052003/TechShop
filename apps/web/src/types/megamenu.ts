/**
 * Mega Menu — Domain Types
 * Tách biệt hoàn toàn khỏi UI, dùng chung cho REST API/GraphQL.
 */

export type CategorySlug =
  | "phone"
  | "laptop"
  | "audio"
  | "watch"
  | "accessory"
  | "camera"
  | "pc"
  | "trade-in"
  | "promotion"
  | "tech-news";

export interface Category {
  id: CategorySlug;
  label: string;
  iconName: string; // lucide icon name
  href: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  /** Số sản phẩm trong brand này */
  count?: number;
}

export interface PriceRange {
  id: string;
  label: string;
  min?: number;
  max?: number;
}

export interface HotProduct {
  id: string;
  name: string;
  slug: string;
  /** HOT | NEW | SALE */
  badge?: "HOT" | "NEW" | "SALE";
}

export interface TrendingSearch {
  id: string;
  query: string;
  href: string;
  /** Thay đổi % tuần (vd: +12, -3) */
  trend?: number;
}

export interface TabletSection {
  brands: Brand[];
  hotProducts: HotProduct[];
}

export interface LaptopSection {
  brands: Brand[];
  hotProducts: HotProduct[];
}

export interface MegaMenuData {
  categoryId: CategorySlug;
  /** Hãng (điện thoại) — col 2 top */
  phoneBrands: Brand[];
  /** Điện thoại hot — col 3 top */
  phoneHot: HotProduct[];
  /** Mức giá — col 2 bottom */
  priceRanges: PriceRange[];
  /** Trending — col 3 bottom */
  trending: TrendingSearch[];
  /** Tablet — col 4 */
  tablet: TabletSection;
  /** Laptop — col 4 (chỉ khi category = laptop) */
  laptop?: LaptopSection;
}