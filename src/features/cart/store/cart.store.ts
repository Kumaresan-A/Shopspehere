import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { IProduct } from "../../products/types/product.types";

export interface ICartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

interface ICartStore {
  items: ICartItem[];

  addItem: (product: IProduct) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export const selectCartItemCount = (state: ICartStore) =>
  state.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotal = (state: ICartStore) =>
  state.items.reduce((total, item) => total + item.price * item.quantity, 0);

export const useCartStore = create<ICartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.id === product.id
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                quantity: 1,
              },
            ],
          };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== id
          ),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.id !== id)
              : state.items.map((item) =>
                  item.id === id
                    ? { ...item, quantity }
                    : item
                ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "shopsphere-cart",
    }
  )
);
