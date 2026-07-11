import type { Product } from "./index";

/**
 * Type system cho ProductSection — dạng "Campaign Section"
 * lấy cảm hứng từ CellphoneS, Xiaomi Store, Samsung Store.
 *
 * Tách riêng Product type của section (SectionProduct) so với Product global
 * để không phụ thuộc chặt vào detail page, dễ gắn API sau này.
 */

export interface CategoryTab {
  id: string;
  label: string;
  slug: string;
}

export interface SubCategory {
  id: string;
  label: string;
  icon: string; // emoji hoặc tên lucide-icon
  href: string;
}

export interface BrandChip {
  id: string;
  label: string;
  slug: string;
}

export interface SectionProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number; // %
  rating: number;
  reviewCount: number;
  installment: InstallmentInfo;
  benefits: MemberBenefits;
  inStock: boolean;
  href: string;
}

export interface InstallmentInfo {
  /** "Trả góp 0%" / "Trả góp 0đ" */
  headline: string;
  upfront: string; // "0đ" | "30%"
  fee: string; // "Không phí chuyển đổi"
  months: number; // 6 | 12 | 24
}

export interface MemberBenefits {
  smember: string; // "Smember giảm 500K"
  student: string; // "Student giảm 2%"
}

export interface ProductSectionData {
  categoryTabs: CategoryTab[];
  /** sub-categories theo từng category id; nếu thiếu sẽ fallback default */
  subCategoriesByCategory: Record<string, SubCategory[]>;
  brands: BrandChip[];
  /** products theo category id; activeBrand là filter */
  productsByCategory: Record<string, SectionProduct[]>;
}

export interface ProductSectionProps {
  data: ProductSectionData;
  banner: SectionBanner;
  isLoading?: boolean;
}

export interface SectionBanner {
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  badge?: string;
  gradient: string;
}