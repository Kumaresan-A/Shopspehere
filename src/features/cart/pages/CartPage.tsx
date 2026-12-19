import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';

import type { IProduct } from '@/features/products/types/product.types';
import {
  selectWishlistItems,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';
import CartEmptyState from '@/features/cart/components/CartEmptyState';
import CartItemRow from '@/features/cart/components/CartItemRow';
import CartSummary from '@/features/cart/components/CartSummary';
import {
  type ICartItem,
  selectCartItemCount,
  selectCartItems,
  selectCartTotal,
  selectCartUniqueCount,
  useCartStore,
} from '@/features/cart/store/cart.store';
import { formatCurrency } from '@/features/cart/utils/cart.utils';

const toWishlistProduct = (item: ICartItem): IProduct => {
  return {
    id: item.id,
    title: item.title,
    description: '',
    category: item.category ?? 'general',
    price: item.price,
    discountPercentage: item.discountPercentage ?? 0,
    rating: 0,
    stock: item.stock ?? 1,
    thumbnail: item.thumbnail,
    images: [item.thumbnail],
  };
}

const CartPage = () => {
  const items = useCartStore(selectCartItems);
  const itemCount = useCartStore(selectCartItemCount);
  const uniqueCount = useCartStore(selectCartUniqueCount);
  const subtotal = useCartStore(selectCartTotal);
  const incrementItem = useCartStore((state) => state.incrementItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const wishlistItems = useWishlistStore(selectWishlistItems);
  const addWishlistItem = useWishlistStore((state) => state.addItem);

  const handleIncrement = useCallback(
    (id: number) => {
      incrementItem(id);
    },
    [incrementItem]
  );

  const handleDecrement = useCallback(
    (id: number) => {
      decrementItem(id);
    },
    [decrementItem]
  );

  const handleRemove = useCallback(
    (id: number) => {
      removeItem(id);
      toast.info('Removed item from cart');
    },
    [removeItem]
  );

  const handleSaveToWishlist = useCallback(
    (item: ICartItem) => {
      const alreadyWishlisted = wishlistItems.some((w) => w.id === item.id);
      if (alreadyWishlisted) {
        toast.info(`"${item.title}" is already in your wishlist`);
        return;
      }

      addWishlistItem(toWishlistProduct(item));
      toast.success(`Saved "${item.title}" to wishlist`);
    },
    [addWishlistItem, wishlistItems]
  );

  const handleClearCart = useCallback(() => {
    clearCart();
    toast.info('Shopping cart cleared');
  }, [clearCart]);

  const handleCheckout = useCallback(() => {
    toast.success(`Checkout initiated for ${formatCurrency(subtotal)} (${itemCount} items)`);
  }, [itemCount, subtotal]);

  const wishlistIds = useMemo(
    () => new Set(wishlistItems.map((item) => item.id)),
    [wishlistItems]
  );

  if (items.length === 0) {
    return (
      <section className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Review and manage the products you plan to order.
          </p>
        </div>

        <CartEmptyState />
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              isWishlisted={wishlistIds.has(item.id)}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onRemove={handleRemove}
              onSaveToWishlist={handleSaveToWishlist}
            />
          ))}
        </div>

        <CartSummary
          itemCount={itemCount}
          uniqueCount={uniqueCount}
          subtotal={subtotal}
          onCheckout={handleCheckout}
          onClearCart={handleClearCart}
        />
      </div>
    </section>
  );
};

export default CartPage;
