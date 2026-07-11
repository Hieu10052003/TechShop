"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

interface CompareState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  isInCompare: (productId: string) => boolean;
}

const MAX_ITEMS = 4;

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const exists = get().items.find((p) => p.id === product.id);
        if (exists) {
          set({ items: get().items.filter((p) => p.id !== product.id) });
          return;
        }
        if (get().items.length >= MAX_ITEMS) {
          // Loại bỏ cái cũ nhất
          set({ items: [...get().items.slice(1), product] });
          return;
        }
        set({ items: [...get().items, product] });
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((p) => p.id !== productId) });
      },

      clearAll: () => set({ items: [] }),

      isInCompare: (productId) => {
        return get().items.some((p) => p.id === productId);
      },
    }),
    {
      name: "techshop-compare",
    }
  )
);