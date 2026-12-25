import { memo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Star } from 'lucide-react';

import OptimizedImage from '@/components/ui/OptimizedImage';
import { formatCurrency } from '@/features/cart/utils/cart.utils';
import type { IProduct } from '@/features/products/types/product.types';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';

interface ProductHighlightsListProps {
  title: string;
  subtitle: string;
  products: IProduct[];
  variant: 'rating' | 'stock';
  emptyMessage: string;
}

const ProductHighlightsList = memo((props: ProductHighlightsListProps) => {
  const { title, subtitle, products, variant, emptyMessage } = props;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>
      </div>

      {products.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          {emptyMessage}
        </p>
      ) : (
        <ul className="divide-y divide-gray-100 dark:divide-gray-800">
          {products.map((product) => (
            <li key={product.id}>
              <Link
                to={`/products/${product.id}`}
                className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-gray-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-gray-800/40"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
                    <OptimizedImage
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                      {product.title}
                    </p>
                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {formatCategoryLabel(product.category)} ·{' '}
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                </div>

                {variant === 'rating' ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                    <Star
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                    {product.rating.toFixed(2)}
                  </span>
                ) : (
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      product.stock <= 0
                        ? 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    <AlertTriangle
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    {product.stock <= 0
                      ? 'Out of stock'
                      : `${product.stock} left`}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});

ProductHighlightsList.displayName = 'ProductHighlightsList';

export default ProductHighlightsList;
