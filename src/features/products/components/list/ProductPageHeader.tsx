import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';

interface ProductPageHeaderProps {
  query: string;
  category: string;
  isUpdating: boolean;
  fullPageBackPath: string;
}

const ProductPageHeader = (props: ProductPageHeaderProps) => {
  const { query, category, isUpdating, fullPageBackPath } = props;

  const subtitle = query
    ? `Search results for "${query}"`
    : category
      ? `Browsing ${formatCategoryLabel(category)}`
      : 'Discover and browse our full product catalog';

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Products
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {isUpdating && (
          <span
            role="status"
            aria-live="polite"
            className="text-xs font-medium text-blue-600 dark:text-blue-400"
          >
            Updating results...
          </span>
        )}

        <Link
          to="/products/new"
          state={{ from: fullPageBackPath }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Product
        </Link>
      </div>
    </div>
  );
};

export default ProductPageHeader;
