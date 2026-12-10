import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { IProduct } from '../../products/types/product.types';

interface IWishlistStore {
    items: IProduct[];

    addItem: (item: IProduct) => void;
    removeItem: (id: number) => void;
    toggleItem: (item: IProduct) => void;
    isInWhishlist: (id: number) => boolean;
    clear: () => void;
}

export const useWishlistStore = create<IWishlistStore>()(
    persist((set, get) => ({
        items: [],
        addItem: (item: IProduct) => set((state) => { 
            const existingItem = state.items.find((i) => i.id === item.id);
            if (existingItem) {
                return { items: state.items };
            }
            return { items: [...state.items, item] };
        }),
        removeItem: (id: number) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
        toggleItem: (item: IProduct) => set((state) => {
            const existingItem = state.items.find((i) => i.id === item.id);
            if (existingItem) {
                return { items: state.items.filter((item) => item.id !== item.id) };
            }
            return { items: [...state.items, item] };
        }),
        isInWhishlist: (id: number) => !!get().items.some((item) => item.id === id),
        clear: () => set({ items: [] }),
    }), { name: 'whishlist' })
);