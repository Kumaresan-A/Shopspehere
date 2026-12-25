import { memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Minus, Plus, Trash2 } from 'lucide-react';

import OptimizedImage from '@/components/ui/OptimizedImage';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';
import type { ICartItem } from '@/features/cart/store/cart.store';
import { formatCurrency, getCartItemSubtotal } from '@/features/cart/utils/cart.utils';

interface CartItemRowProps {
  item: ICartItem;
  isWishlisted: boolean;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
  onSaveToWishlist: (item: ICartItem) => void;
}

const CartItemRow = memo((props: CartItemRowProps) => {
  const {
    item,
    isWishlisted,
    onIncrement,
    onDecrement,
    onRemove,
    onSaveToWishlist,
  } = props;

  const handleDecrement = useCallback(() => {
    onDecrement(item.id);
  }, [item.id, onDecrement]);

  const handleIncrement = useCallback(() => {
    onIncrement(item.id);
  }, [item.id, onIncrement]);

  const handleRemove = useCallback(() => {
    onRemove(item.id);
  }, [item.id, onRemove]);

  const handleSaveToWishlist = useCallback(() => {
    onSaveToWishlist(item);
  }, [item, onSaveToWishlist]);

  const subtotal = getCartItemSubtotal(item);
  const isAtStockLimit =
    typeof item.stock === 'number' && item.stock > 0 && item.quantity >= item.stock;

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">
      <Link
        to={`/products/${item.id}`}
        className="flex h-24 w-24 shrink-0 items-center justify-center self-start overflow-hidden rounded-lg bg-gray-100 p-2 dark:bg-gray-800 sm:self-center"
      >
        <OptimizedImage
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-contain"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1">
        {item.category && (
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
            {formatCategoryLabel(item.category)}
          </p>
        )}

        <Link
          to={`/products/${item.id}`}
          className="line-clamp-1 text-base font-semibold text-gray-900 transition-colors hover:text-blue-600 dark:text-gray-100 dark:hover:text-blue-400"
        >
          {item.title}
        </Link>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
          <span>Unit price: {formatCurrency(item.price)}</span>
          {typeof item.stock === 'number' && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({item.stock} available)
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSaveToWishlist}
            className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
          >
            <Heart
              className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
              aria-hidden="true"
            />
            {isWishlisted ? 'In Wishlist' : 'Save for later'}
          </button>

          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-1 text-xs font-medium text-red-600 transition-colors hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-gray-100 pt-3 dark:border-gray-800 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:pt-0">
        <div
          className="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-700"
          role="group"
          aria-label={`Quantity for ${item.title}`}
        >
          <button
            type="button"
            onClick={handleDecrement}
            aria-label={
              item.quantity <= 1
                ? `Remove ${item.title} from cart`
                : `Decrease quantity of ${item.title}`
            }
            className="flex h-8 w-8 items-center justify-center rounded-l-lg text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span className="min-w-[2.25rem] text-center text-sm font-semibold text-gray-900 dark:text-white">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={handleIncrement}
            disabled={isAtStockLimit}
            aria-label={`Increase quantity of ${item.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-r-lg text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="text-right">
          <p className="text-base font-bold text-gray-900 dark:text-white">
            {formatCurrency(subtotal)}
          </p>
          {isAtStockLimit && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Max stock reached
            </p>
          )}
        </div>
      </div>
    </article>
  );
});

CartItemRow.displayName = 'CartItemRow';

export default CartItemRow;
