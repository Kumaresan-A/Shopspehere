import { AlertCircle, PackageOpen, RefreshCw } from 'lucide-react';

interface ProductEmptyStateProps {
  hasFilters: boolean;
  onResetFilters: () => void;
}

export const ProductEmptyState = ({
  hasFilters,
  onResetFilters,
}: ProductEmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
      <PackageOpen className="mb-3 h-12 w-12 text-gray-400" aria-hidden="true" />
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        No products found
      </h2>
      <p className="mt-1 max-w-md text-sm text-gray-600 dark:text-gray-400">
        {hasFilters
          ? 'No products matched your current search or filter criteria. Try adjusting or clearing them.'
          : 'There are currently no products available to display.'}
      </p>
      {hasFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};

interface ProductErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export const ProductErrorState = ({ message, onRetry }: ProductErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50/50 px-6 py-14 text-center dark:border-red-900/60 dark:bg-red-950/20">
      <AlertCircle className="mb-3 h-10 w-10 text-red-500" aria-hidden="true" />
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Failed to load products
      </h2>
      <p className="mt-1 max-w-md text-sm text-gray-600 dark:text-gray-400">
        {message || 'Something went wrong while fetching products. Please try again.'}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    </div>
  );
};
