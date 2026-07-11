"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import {
  productService,
  cartService,
  couponService,
  orderService,
  type ProductsQueryParams,
} from "@/services";
import type { ProductDetail } from "@/types/product";
import type { Product } from "@/types";

export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (params: ProductsQueryParams) => [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (slug: string) => [...productKeys.details(), slug] as const,
  related: (productId: string, categorySlug: string) =>
    [...productKeys.all, "related", productId, categorySlug] as const,
  accessories: (productId: string) =>
    [...productKeys.all, "accessories", productId] as const,
  faqs: (productId: string) => [...productKeys.all, "faqs", productId] as const,
};

export function useProducts(params: ProductsQueryParams = {}) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productService.getProducts(params),
  });
}

export function useProductBySlug(slug: string) {
  return useQuery<ProductDetail>({
    queryKey: productKeys.detail(slug),
    queryFn: () => productService.getProductBySlug(slug),
    enabled: !!slug,
    staleTime: 60_000,
  });
}

export function useRelatedProducts(productId: string, categorySlug: string) {
  return useQuery<Product[]>({
    queryKey: productKeys.related(productId, categorySlug),
    queryFn: () => productService.getRelatedProducts(productId, categorySlug),
    enabled: !!productId && !!categorySlug,
  });
}

export function useAccessories(productId: string) {
  return useQuery<Product[]>({
    queryKey: productKeys.accessories(productId),
    queryFn: () => productService.getAccessories(productId),
    enabled: !!productId,
  });
}

export function useFAQs(productId: string) {
  return useQuery({
    queryKey: productKeys.faqs(productId),
    queryFn: () => productService.getFAQs(productId),
    enabled: !!productId,
  });
}

export function useSubmitReview(productId: string) {
  return useMutation({
    mutationFn: (payload: { rating: number; title: string; content: string }) =>
      productService.submitReview(productId, payload),
  });
}

export function useCart() {
  return useQuery({
    queryKey: ["cart"],
    queryFn: cartService.getCart,
  });
}

export function useCoupons() {
  return useQuery({
    queryKey: ["coupons"],
    queryFn: couponService.getAvailableCoupons,
    staleTime: 5 * 60_000,
  });
}

export function useValidateCoupon() {
  return useMutation<
    { valid: boolean; discount: number },
    Error,
    { code: string; subtotal: number }
  >({
    mutationFn: (input) => couponService.validateCoupon(input.code, input.subtotal),
  });
}

export function useShippingMethods() {
  return useQuery({
    queryKey: ["shipping-methods"],
    queryFn: orderService.getShippingMethods,
    staleTime: Infinity,
  });
}

export function usePaymentMethods() {
  return useQuery({
    queryKey: ["payment-methods"],
    queryFn: orderService.getPaymentMethods,
    staleTime: Infinity,
  });
}

export function useCreateOrder() {
  return useMutation({
    mutationFn: orderService.createOrder,
  });
}