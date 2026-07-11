export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: Category;
  brand: Brand;
  stock: number;
  isFeatured: boolean;
  isFlashSale: boolean;
  isNew: boolean;
  tags: string[];
  specs: ProductSpec[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  productCount: number;
  subcategories?: Category[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  country: string;
  productCount: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  image: string;
  mobileImage?: string;
  link: string;
  buttonText: string;
  variant: "primary" | "secondary" | "accent";
  isActive: boolean;
  order: number;
}

export interface FlashSaleProduct extends Product {
  flashSalePrice: number;
  flashSaleDiscount: number;
  flashSaleEndTime: string;
  soldQuantity: number;
  totalQuantity: number;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedSpecs?: Record<string, string>;
  selectedVariants?: Record<string, string>;
}

export interface WishlistItem {
  id: string;
  product: Product;
  addedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: "user" | "admin";
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  user: User;
  rating: number;
  comment: string;
  images?: string[];
  createdAt: string;
  helpful: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipping"
  | "delivered"
  | "cancelled";

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  ward: string;
  district: string;
  city: string;
  isDefault: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  validFrom: string;
  validTo: string;
  usageLimit: number;
  usedCount: number;
}

export interface NewsletterSubscription {
  email: string;
  subscribedAt: string;
  isActive: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
