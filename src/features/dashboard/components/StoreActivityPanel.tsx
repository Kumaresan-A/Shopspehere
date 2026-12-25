import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingCart } from 'lucide-react';

import {
  selectCartItemCount,
  selectCartTotal,
  selectCartUniqueCount,
  useCartStore,
} from '@/features/cart/store/cart.store';
import { formatCurrency } from '@/features/cart/utils/cart.utils';
import {
  selectWishlistCount,
  selectWishlistItems,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';

const StoreActivityPanel = () => {
  const cartItemCount = useCartStore(selectCartItemCount);
  const cartUniqueCount = useCartStore(selectCartUniqueCount);
  const cartTotal = useCartStore(selectCartTotal);
  const wishlistCount = useWishlistStore(selectWishlistCount);
  const wishlistItems = useWishlistStore(selectWishlistItems);

  const wishlistTotalValue = useMemo(
    () => wishlistItems.reduce((sum, item) => sum + item.price, 0),
    [wishlistItems]
  );

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Shopping Cart
            </p>
            <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(cartTotal)}
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {cartItemCount} {cartItemCount === 1 ? 'unit' : 'units'} across{' '}
              {cartUniqueCount} {cartUniqueCount === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
            aria-hidden="true"
          >
            <ShoppingCart className="h-5 w-5" />
          </div>
        </div>

        <Link
          to="/cart"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          View shopping cart
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Saved Wishlist
            </p>
            <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
              {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'}
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Combined value: {formatCurrency(wishlistTotalValue)}
            </p>
          </div>

          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
            aria-hidden="true"
          >
            <Heart className="h-5 w-5" />
          </div>
        </div>

        <Link
          to="/wishlist"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Open wishlist
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

export default StoreActivityPanel;
