import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { IProduct } from "../../products/types/product.types";

interface IWishlistStore {
  items: IProduct[];

  addItem: (item: IProduct) => void;
  removeItem: (id: number) => void;
  toggleItem: (item: IProduct) => void;
  isInWishlist: (id: number) => boolean;
  clear: () => void;
}

export const selectWishlistCount = (state: IWishlistStore) => state.items.length;

export const useWishlistStore = create<IWishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          if (existingItem) {
            return { items: state.items };
          }
          return { items: [...state.items, item] };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      toggleItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              items: state.items.filter((i) => i.id !== item.id),
            };
          }
          return { items: [...state.items, item] };
        }),

      isInWishlist: (id) => !!get().items.some((item) => item.id === id),

      clear: () => set({ items: [] }),
    }),
    { name: "shopsphere-wishlist" }
  )
);
