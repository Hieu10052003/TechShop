import type { ProductDTO } from "@techshop/shared";
import type { Product } from "@/types";
import type { ProductDetail } from "@/types/product";

/**
 * Adapter — chuyển ProductDTO (BE shape) → Product (UI shape).
 * UI Product có thêm shortDescription, tags, specs (hiện chưa có ở BE).
 *
 * Sau này nên migrate UI sang dùng ProductDTO trực tiếp + bỏ Product cũ,
 * nhưng tạm thời adapter này giữ code UI không phải refactor nhiều.
 */
export function toProduct(dto: ProductDTO): Product {
  return {
    ...dto,
    shortDescription: dto.description ?? "",
    tags: [],
    specs: {} as Product["specs"],
  } as unknown as Product;
}

export function toProductDetail(dto: ProductDTO): ProductDetail {
  return {
    ...toProduct(dto),
    description: dto.description ?? "",
    gallery: dto.images.map((i) => i.url),
    benefits: {
      smember: dto.smemberBenefit ?? "",
      student: dto.studentBenefit ?? "",
    },
    installment: dto.installmentHeadline
      ? {
          headline: dto.installmentHeadline,
          months: dto.installmentMonths ?? 0,
          upfront: dto.installmentUpfront ?? "",
          fee: dto.installmentFee ?? "",
        }
      : undefined,
  } as unknown as ProductDetail;
}
