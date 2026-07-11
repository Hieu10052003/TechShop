import type { Product } from "./index";

export type VariantType = "storage" | "color" | "ram" | "size";
export type PromotionIcon =
  | "sparkles"
  | "graduation-cap"
  | "refresh"
  | "credit-card"
  | "tag"
  | "truck"
  | "shield"
  | "gift"
  | "wallet";

export interface VariantOption {
  id: string;
  label: string;
  hex?: string;
  image?: string;
  priceModifier: number;
  inStock: boolean;
}

export interface ProductVariant {
  id: string;
  type: VariantType;
  label: string;
  required: boolean;
  options: VariantOption[];
}

export interface ProductPromotion {
  id: string;
  icon: PromotionIcon;
  title: string;
  description: string;
}

export interface ProductPolicy {
  id: string;
  icon: "truck" | "package" | "credit-card" | "shield" | "headphones" | "refresh";
  label: string;
  sub: string;
}

export interface ProductFAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ProductDetail extends Product {
  variants: ProductVariant[];
  promotions: ProductPromotion[];
  policies: ProductPolicy[];
  faqs: ProductFAQ[];
  accessories: Product[];
}

export interface SelectedVariant {
  variantId: string;
  optionId: string;
  label: string;
  priceModifier: number;
}