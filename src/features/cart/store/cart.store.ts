import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { IProduct } from '@/features/products/types/product.types';
import {
  getCartItemCount,
  getCartSubtotal,
  normalizeQuantity,
} from '@/features/cart/utils/cart.utils';

export interface ICartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  stock?: number;
  category?: string;
  discountPercentage?: number;
}

export interface ICartStore {
  items: ICartItem[];

  addItem: (product: IProduct, quantity?: number) => void;
  removeItem: (id: number) => void;
  incrementItem: (id: number) => void;
  decrementItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export const selectCartItems = (state: ICartStore) => state.items;

export const selectCartItemCount = (state: ICartStore) =>
  getCartItemCount(state.items);

export const selectCartUniqueCount = (state: ICartStore) => state.items.length;

export const selectCartTotal = (state: ICartStore) =>
  getCartSubtotal(state.items);

export const selectCartItemById = (id: number) => (state: ICartStore) =>
  state.items.find((item) => item.id === id);

export const selectCartItemQuantity = (id: number) => (state: ICartStore) =>
  state.items.find((item) => item.id === id)?.quantity ?? 0;

export const useCartStore = create<ICartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          if (product.stock <= 0) {
            return state;
          }

          const amountToAdd = normalizeQuantity(quantity, product.stock);
          if (amountToAdd <= 0) {
            return state;
          }

          const existingItem = state.items.find((item) => item.id === product.id);

          if (existingItem) {
            const nextQuantity = normalizeQuantity(
              existingItem.quantity + amountToAdd,
              product.stock
            );

            if (nextQuantity === existingItem.quantity) {
              return state;
            }

            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? {
                      ...item,
                      price: product.price,
                      stock: product.stock,
                      category: product.category,
                      discountPercentage: product.discountPercentage,
                      quantity: nextQuantity,
                    }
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
                stock: product.stock,
                category: product.category,
                discountPercentage: product.discountPercentage,
                quantity: amountToAdd,
              },
            ],
          };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      incrementItem: (id) =>
        set((state) => {
          const target = state.items.find((item) => item.id === id);
          if (!target) {
            return state;
          }

          const nextQuantity = normalizeQuantity(target.quantity + 1, target.stock);
          if (nextQuantity === target.quantity) {
            return state;
          }

          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: nextQuantity } : item
            ),
          };
        }),

      decrementItem: (id) =>
        set((state) => {
          const target = state.items.find((item) => item.id === id);
          if (!target) {
            return state;
          }

          const nextQuantity = normalizeQuantity(target.quantity - 1, target.stock);
          if (nextQuantity <= 0) {
            return {
              items: state.items.filter((item) => item.id !== id),
            };
          }

          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: nextQuantity } : item
            ),
          };
        }),

      updateQuantity: (id, quantity) =>
        set((state) => {
          const target = state.items.find((item) => item.id === id);
          if (!target) {
            return state;
          }

          if (!Number.isFinite(quantity)) {
            return state;
          }

          const nextQuantity = normalizeQuantity(quantity, target.stock);
          if (nextQuantity <= 0) {
            return {
              items: state.items.filter((item) => item.id !== id),
            };
          }

          if (nextQuantity === target.quantity) {
            return state;
          }

          return {
            items: state.items.map((item) =>
              item.id === id ? { ...item, quantity: nextQuantity } : item
            ),
          };
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'shopsphere-cart',
    }
  )
);
