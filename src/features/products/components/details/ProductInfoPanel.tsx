import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Package,
  Pencil,
  ShoppingCart,
  Star,
  Trash2,
} from 'lucide-react';

import type { IProduct } from '@/features/products/types/product.types';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';

interface ProductInfoPanelProps {
  product: IProduct;
  isDrawer?: boolean;
  backToProducts: string;
  cartQuantity: number;
  isWishlisted: boolean;
  isDeleting?: boolean;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
  onDeleteClick?: () => void;
  onCategoryNavigate?: () => void;
}

const ProductInfoPanel = (props: ProductInfoPanelProps) => {
  const {
    product,
    isDrawer = false,
    backToProducts,
    cartQuantity,
    isWishlisted,
    isDeleting = false,
    onAddToCart,
    onToggleWishlist,
    onDeleteClick,
    onCategoryNavigate,
  } = props;

  return (
    <div className="flex flex-col">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Link
          to={`/products?category=${encodeURIComponent(product.category)}`}
          onClick={onCategoryNavigate}
          className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
        >
          {formatCategoryLabel(product.category)}
        </Link>
        {product.brand && (
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Brand: {product.brand}
          </span>
        )}
      </div>

      <h1
        className={
          isDrawer
            ? 'text-xl font-bold tracking-tight text-gray-900 dark:text-white'
            : 'text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl'
        }
      >
        {product.title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
        <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
          <Star className="h-4 w-4 fill-current" aria-hidden="true" />
          {product.rating.toFixed(1)}
        </span>

        <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
          <Package className="h-4 w-4" aria-hidden="true" />
          {product.availabilityStatus ??
            (product.stock > 0 ? `${product.stock} in stock` : 'Out of stock')}
          {product.stock > 0 && product.availabilityStatus
            ? ` (${product.stock})`
            : ''}
        </span>
      </div>

      <div className="mt-4 flex items-baseline gap-3">
        <span
          className={
            isDrawer
              ? 'text-2xl font-bold text-gray-900 dark:text-white'
              : 'text-3xl font-bold text-gray-900 dark:text-white'
          }
        >
          ${product.price.toFixed(2)}
        </span>
        {product.discountPercentage > 0 && (
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-950/60 dark:text-green-300">
            Save {Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">
        {product.description}
      </p>

      <div
        className={
          isDrawer
            ? 'mt-6 flex flex-col gap-2.5 sm:flex-row'
            : 'mt-8 flex flex-wrap items-center gap-3'
        }
      >
        <button
          type="button"
          onClick={onAddToCart}
          disabled={product.stock === 0}
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${
            isDrawer ? 'flex-1' : ''
          }`}
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {cartQuantity > 0
            ? `Add to Cart (${cartQuantity} in cart)`
            : 'Add to Cart'}
        </button>

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-pressed={isWishlisted}
          className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
            isWishlisted
              ? 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-400'
              : 'border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
          {isWishlisted ? 'Saved' : 'Wishlist'}
        </button>

        {!isDrawer && (
          <Link
            to={backToProducts}
            state={{ restoreScroll: true }}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Products
          </Link>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-gray-100 pt-4 dark:border-gray-800">
        <Link
          to={`/products/${product.id}/edit`}
          state={{ from: backToProducts }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3.5 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit Product
        </Link>

        {onDeleteClick && (
          <button
            type="button"
            onClick={onDeleteClick}
            disabled={isDeleting}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-400 dark:hover:bg-red-950"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            {isDeleting ? 'Deleting...' : 'Delete Product'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductInfoPanel;
