import { memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Trash2 } from 'lucide-react';

import OptimizedImage from '@/components/ui/OptimizedImage';
import { formatCurrency } from '@/features/cart/utils/cart.utils';
import type { IProduct } from '@/features/products/types/product.types';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';

interface WishlistItemCardProps {
  product: IProduct;
  onMoveToCart: (product: IProduct) => void;
  onRemove: (id: number) => void;
}

const WishlistItemCard = memo((props: WishlistItemCardProps) => {
  const { product, onMoveToCart, onRemove } = props;

  const handleMoveToCart = useCallback(() => {
    onMoveToCart(product);
  }, [onMoveToCart, product]);

  const handleRemove = useCallback(() => {
    onRemove(product.id);
  }, [onRemove, product.id]);

  const isOutOfStock = product.stock <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="relative aspect-4/3 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Link to={`/products/${product.id}`} className="block h-full w-full">
          <OptimizedImage
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {product.discountPercentage > 0 && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <button
          type="button"
          onClick={handleRemove}
          aria-label={`Remove ${product.title} from wishlist`}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow-sm transition-colors hover:bg-red-50 hover:text-red-600 dark:bg-gray-900/90 dark:text-gray-400 dark:hover:bg-red-950/60 dark:hover:text-red-400"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span className="truncate font-medium">
            {formatCategoryLabel(product.category)}
          </span>
          {product.rating > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-amber-600 dark:text-amber-400">
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mb-1.5 line-clamp-1 text-base font-semibold text-gray-900 transition-colors hover:text-blue-600 dark:text-gray-100 dark:hover:text-blue-400"
        >
          {product.title}
        </Link>

        <div className="mb-4 flex items-baseline justify-between gap-2">
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {formatCurrency(product.price)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {isOutOfStock ? 'Out of stock' : `${product.stock} in stock`}
          </p>
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
          <button
            type="button"
            onClick={handleMoveToCart}
            disabled={isOutOfStock}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Move to Cart
          </button>
        </div>
      </div>
    </article>
  );
});

WishlistItemCard.displayName = 'WishlistItemCard';

export default WishlistItemCard;
