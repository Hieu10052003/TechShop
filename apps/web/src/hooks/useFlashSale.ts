"use client";

import { useQuery } from "@tanstack/react-query";
import { MOCK_FLASH_SALE_PRODUCTS } from "@/data/products";
import type { FlashSaleProduct } from "@/types";

export function useFlashSaleProducts() {
  return useQuery<FlashSaleProduct[]>({
    queryKey: ["products", "flash-sale"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_FLASH_SALE_PRODUCTS;
    },
    staleTime: 60_000,
  });
}