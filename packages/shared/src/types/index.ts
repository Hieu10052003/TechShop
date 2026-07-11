// ────────────────────────────────────────────────────────────
//  API Envelope — chuẩn response cho mọi endpoint
// ────────────────────────────────────────────────────────────

/** Generic success: { success: true, data, meta? } */
export type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
};

/** Error: { success: false, error: { code, message, details? } } */
export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ────────────────────────────────────────────────────────────
//  Pagination
// ────────────────────────────────────────────────────────────

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
};

export type Paginated<T> = ApiSuccess<T[]> & { meta: PaginationMeta };

// ────────────────────────────────────────────────────────────
//  Auth
// ────────────────────────────────────────────────────────────

export type UserRole = "CUSTOMER" | "ADMIN" | "STAFF";

export type PublicUser = {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: UserRole;
  avatar: string | null;
  isActive: boolean;
  createdAt: string;
};

export type AuthSession = {
  user: PublicUser;
};

export type LoginResponse = ApiSuccess<AuthSession>;
export type RegisterResponse = ApiSuccess<AuthSession>;

// ────────────────────────────────────────────────────────────
//  Catalog — Product DTO
// ────────────────────────────────────────────────────────────

export type ProductImageDTO = {
  id: string;
  url: string;
  alt: string | null;
  position: number;
};

export type BrandDTO = {
  id: string;
  slug: string;
  name: string;
  logo: string | null;
  country: string | null;
};

export type CategoryDTO = {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  image: string | null;
};

export type ProductDTO = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  brand: BrandDTO;
  category: CategoryDTO;
  price: number;
  originalPrice: number | null;
  discount: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stock: number;
  isFeatured: boolean;
  isFlashSale: boolean;
  isNew: boolean;
  installmentHeadline: string | null;
  installmentMonths: number | null;
  installmentUpfront: string | null;
  installmentFee: string | null;
  smemberBenefit: string | null;
  studentBenefit: string | null;
  externalHref: string | null;
  images: ProductImageDTO[];
  reviewTotal: number;
  createdAt: string;
  updatedAt: string;
};

// ────────────────────────────────────────────────────────────
//  Common
// ────────────────────────────────────────────────────────────

export type SortOption =
  | "createdAt_desc"
  | "price_asc"
  | "price_desc"
  | "rating_desc"
  | "discount_desc";
