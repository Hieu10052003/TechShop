import { z } from "zod";

// ────────────────────────────────────────────────────────────
//  Query schema — GET /api/products
// ────────────────────────────────────────────────────────────

export const ProductListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  /** Lọc theo category slug (vd: "dien-thoai") */
  category: z.string().min(1).optional(),
  /** Lọc theo brand slug (vd: "apple") */
  brand: z.string().min(1).optional(),
  /** Search theo tên sản phẩm */
  search: z.string().min(1).optional(),
  /** Sắp xếp: createdAt_desc | price_asc | price_desc | rating_desc */
  sort: z
    .enum([
      "createdAt_desc",
      "price_asc",
      "price_desc",
      "rating_desc",
      "discount_desc",
    ])
    .default("createdAt_desc"),
  /** Còn hàng? */
  inStock: z.coerce.boolean().optional(),
  isFeatured: z.coerce.boolean().optional(),
  isFlashSale: z.coerce.boolean().optional(),
  /** Lọc giá min/max (VND) */
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
});

export type ProductListQuery = z.infer<typeof ProductListQuerySchema>;

// ────────────────────────────────────────────────────────────
//  Body schema — POST /api/products (admin) + PUT /api/products/[id]
// ────────────────────────────────────────────────────────────

export const ProductImageInputSchema = z.object({
  url: z.string().url(),
  alt: z.string().optional(),
  position: z.number().int().min(0).default(0),
});

export const ProductCreateSchema = z.object({
  slug: z
    .string()
    .min(1)
    .max(191)
    .regex(/^[a-z0-9-]+$/, "Slug chỉ chứa chữ thường, số và dấu gạch ngang"),
  name: z.string().min(1).max(255),
  description: z.string().max(5000).optional(),
  brandSlug: z.string().min(1),
  categorySlug: z.string().min(1),
  price: z.coerce.number().int().min(0),
  originalPrice: z.coerce.number().int().min(0).optional(),
  discount: z.coerce.number().int().min(0).max(100).default(0),
  stock: z.coerce.number().int().min(0).default(0),
  inStock: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isFlashSale: z.boolean().default(false),
  isNew: z.boolean().default(false),
  installmentHeadline: z.string().max(100).optional(),
  installmentMonths: z.coerce.number().int().min(1).max(36).optional(),
  installmentUpfront: z.string().max(100).optional(),
  installmentFee: z.string().max(100).optional(),
  smemberBenefit: z.string().max(500).optional(),
  studentBenefit: z.string().max(500).optional(),
  externalHref: z.string().url().optional(),
  images: z.array(ProductImageInputSchema).min(1, "Cần ít nhất 1 ảnh"),
});

export const ProductUpdateSchema = ProductCreateSchema.partial().extend({
  images: z.array(ProductImageInputSchema).optional(),
});

export type ProductCreateInput = z.infer<typeof ProductCreateSchema>;
export type ProductUpdateInput = z.infer<typeof ProductUpdateSchema>;
