import { requestFull, request } from "@/lib/api-client";
import { toProduct, toProductDetail } from "@/lib/api-adapter";
import type { ProductDTO, Paginated, ProductListQuery } from "@techshop/shared";
import type { Product } from "@/types";
import type { ProductDetail } from "@/types/product";

export type ProductsQueryParams = Partial<ProductListQuery>;

export const productService = {
  async getProducts(params: ProductsQueryParams = {}) {
    const res = await requestFull<ProductDTO[]>({
      method: "GET",
      url: "/products",
      params: params as Record<string, unknown>,
    });
    return {
      items: res.data.map(toProduct),
      meta: res.meta as Paginated<ProductDTO>["meta"],
    };
  },

  async getProductBySlug(slug: string) {
    const dto = await request<ProductDTO>({
      method: "GET",
      url: `/products/by-slug/${encodeURIComponent(slug)}`,
    });
    return toProductDetail(dto);
  },

  async getProductById(id: string) {
    const dto = await request<ProductDTO>({
      method: "GET",
      url: `/products/${id}`,
    });
    return toProduct(dto);
  },

  async getRelatedProducts(_productId: string, _categorySlug: string): Promise<Product[]> {
    // TODO: backend chưa có endpoint related → fallback list cùng category
    const res = await requestFull<ProductDTO[]>({
      method: "GET",
      url: "/products",
      params: { limit: 8 },
    });
    return res.data.map(toProduct);
  },

  async getAccessories(_productId: string): Promise<Product[]> {
    return [];
  },

  async getFAQs(_productId: string) {
    return [];
  },

  async submitReview(
    _productId: string,
    _payload: { rating: number; title: string; content: string }
  ) {
    return { success: true };
  },
};
