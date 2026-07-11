"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentlyViewedItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number;
  viewedAt: number; // timestamp
}

interface RecentlyViewedState {
  items: RecentlyViewedItem[];
  addView: (item: Omit<RecentlyViewedItem, "viewedAt">) => void;
  clearAll: () => void;
  removeItem: (productId: string) => void;
}

const MAX_ITEMS = 20;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      items: [],

      addView: (item) => {
        set((state) => {
          // Loại bỏ item cũ nếu trùng
          const filtered = state.items.filter(
            (i) => i.productId !== item.productId
          );
          // Thêm vào đầu
          const next = [
            { ...item, viewedAt: Date.now() },
            ...filtered,
          ].slice(0, MAX_ITEMS);
          return { items: next };
        });
      },

      clearAll: () => set({ items: [] }),

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        }));
      },
    }),
    {
      name: "techshop-recently-viewed",
    }
  )
);