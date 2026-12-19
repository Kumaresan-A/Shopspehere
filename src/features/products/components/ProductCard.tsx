import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { toast } from 'sonner';

import { useCartStore } from '../../cart/store/cart.store';
import type { IProduct } from '../types/product.types';
import {
  formatCategoryLabel,
  PRODUCTS_BASE_PATH,
  type ProductNavigationState,
  resolveProductsBackPath,
} from '../utils/productQueryParams';

interface ProductCardProps {
  product: IProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const location = useLocation();
  const addToCart = useCartStore((state) => state.addItem);

  const from =
    location.pathname === PRODUCTS_BASE_PATH
      ? `${location.pathname}${location.search}`
      : resolveProductsBackPath(location.state);
  const linkState: ProductNavigationState | undefined =
    from !== PRODUCTS_BASE_PATH ? { from } : undefined;

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`Added "${product.title}" to cart`);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <Link
        to={`/products/${product.id}`}
        state={linkState}
        className="relative block aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
        {product.discountPercentage > 0 && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </Link>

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
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
