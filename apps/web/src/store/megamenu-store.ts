"use client";

import { create } from "zustand";
import type { CategorySlug } from "@/types/megamenu";

interface MegaMenuState {
  activeCategory: CategorySlug | null;
  open: (id: CategorySlug) => void;
  close: () => void;
  hoverDelay: number;
}

export const useMegaMenu = create<MegaMenuState>((set) => ({
  activeCategory: null,
  hoverDelay: 200,
  open: (id) => set({ activeCategory: id }),
  close: () => set({ activeCategory: null }),
}));