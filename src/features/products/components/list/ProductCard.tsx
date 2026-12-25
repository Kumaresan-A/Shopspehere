import { memo, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';

import OptimizedImage from '@/components/ui/OptimizedImage';
import { useAddToCart } from '@/features/cart/hooks/useAddToCart';
import {
  selectCartItemQuantity,
  useCartStore,
} from '@/features/cart/store/cart.store';
import { usePrefetchProduct } from '@/features/products/hooks/usePrefetchProduct';
import { saveProductScrollY } from '@/features/products/hooks/useProductScrollRestoration';
import type { IProduct } from '@/features/products/types/product.types';
import {
  formatCategoryLabel,
  PRODUCTS_BASE_PATH,
  type ProductNavigationState,
  resolveProductsBackPath,
} from '@/features/products/utils/productQueryParams';
import { useToggleWishlist } from '@/features/wishlist/hooks/useToggleWishlist';
import {
  selectIsInWishlist,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';

interface ProductCardProps {
  product: IProduct;
  onSelectProduct?: (productId: number) => void;
  isSelected?: boolean;
}

const ProductCard = memo((props: ProductCardProps) => {
  const { product, onSelectProduct, isSelected = false } = props;

  const location = useLocation();
  const addToCart = useAddToCart();
  const toggleWishlist = useToggleWishlist();
  const prefetchProduct = usePrefetchProduct();
  const isWishlisted = useWishlistStore(selectIsInWishlist(product.id));
  const cartQuantity = useCartStore(selectCartItemQuantity(product.id));

  const handlePrefetch = () => {
    prefetchProduct(product.id);
  };

  const handleOpenProduct = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (onSelectProduct) {
      event.preventDefault();
      onSelectProduct(product.id);
      return;
    }

    if (location.pathname === PRODUCTS_BASE_PATH) {
      saveProductScrollY(`${location.pathname}${location.search}`, window.scrollY);
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
  };

  const from =
    location.pathname === PRODUCTS_BASE_PATH
      ? `${location.pathname}${location.search}`
      : resolveProductsBackPath(location.state);
  const linkState: ProductNavigationState | undefined =
    from !== PRODUCTS_BASE_PATH ? { from } : undefined;

  return (
    <article
      onMouseEnter={handlePrefetch}
      onFocus={handlePrefetch}
      className={`group flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-shadow hover:shadow-md dark:bg-gray-900 ${
        isSelected
          ? 'border-blue-500 ring-2 ring-blue-500/30 dark:border-blue-400 dark:ring-blue-400/30'
          : 'border-gray-200 dark:border-gray-800'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Link
          to={`/products/${product.id}`}
          state={linkState}
          onClick={handleOpenProduct}
          className="block h-full w-full"
        >
          <OptimizedImage
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {product.discountPercentage > 0 && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors ${
            isWishlisted
              ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/80 dark:text-rose-400'
              : 'bg-white/90 text-gray-500 hover:bg-white hover:text-rose-500 dark:bg-gray-900/90 dark:text-gray-400 dark:hover:text-rose-400'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
          <span className="truncate font-medium">
            {formatCategoryLabel(product.category)}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-amber-600 dark:text-amber-400">
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/products/${product.id}`}
          state={linkState}
          onClick={handleOpenProduct}
          className="mb-1.5 line-clamp-1 text-base font-semibold text-gray-900 transition-colors hover:text-blue-600 dark:text-gray-100 dark:hover:text-blue-400"
        >
          {product.title}
        </Link>

        <p className="mb-4 line-clamp-2 flex-1 text-sm text-gray-600 dark:text-gray-400">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-3 dark:border-gray-800">
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            {cartQuantity > 0 ? `Add (${cartQuantity})` : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
