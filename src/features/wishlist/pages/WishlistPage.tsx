import { useCallback } from 'react';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { useAddToCart } from '@/features/cart/hooks/useAddToCart';
import { useCartStore } from '@/features/cart/store/cart.store';
import type { IProduct } from '@/features/products/types/product.types';
import WishlistEmptyState from '@/features/wishlist/components/WishlistEmptyState';
import WishlistItemCard from '@/features/wishlist/components/WishlistItemCard';
import {
  selectWishlistCount,
  selectWishlistItems,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';

const WishlistPage = () => {
  const items = useWishlistStore(selectWishlistItems);
  const count = useWishlistStore(selectWishlistCount);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const clearWishlist = useWishlistStore((state) => state.clear);
  const addCartItem = useCartStore((state) => state.addItem);
  const addToCart = useAddToCart();

  const handleMoveToCart = useCallback(
    (product: IProduct) => {
      const added = addToCart(product);
      if (added) {
        removeItem(product.id);
      }
    },
    [addToCart, removeItem]
  );

  const handleRemove = useCallback(
    (id: number) => {
      removeItem(id);
      toast.info('Removed item from wishlist');
    },
    [removeItem]
  );

  const handleMoveAllToCart = useCallback(() => {
    const inStockItems = items.filter((item) => item.stock > 0);
    if (inStockItems.length === 0) {
      toast.warning('No in-stock items available to move to cart');
      return;
    }

    inStockItems.forEach((item) => {
      addCartItem(item);
      removeItem(item.id);
    });

    toast.success(
      `Moved ${inStockItems.length} ${inStockItems.length === 1 ? 'item' : 'items'} to cart`
    );
  }, [addCartItem, items, removeItem]);

  const handleClearWishlist = useCallback(() => {
    clearWishlist();
    toast.info('Wishlist cleared');
  }, [clearWishlist]);

  if (items.length === 0) {
    return (
      <section className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Wishlist
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Save favorite items for later and add them to your cart in one click.
          </p>
        </div>

        <WishlistEmptyState />
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Wishlist
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {count} saved {count === 1 ? 'product' : 'products'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleMoveAllToCart}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Move All to Cart
          </button>

          <button
            type="button"
            onClick={handleClearWishlist}
            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Clear Wishlist
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => (
          <WishlistItemCard
            key={product.id}
            product={product}
            onMoveToCart={handleMoveToCart}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </section>
  );
};

export default WishlistPage;
