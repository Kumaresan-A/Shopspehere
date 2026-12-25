import { PackageOpen } from 'lucide-react';

import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';

interface ProductEmptyStateProps {
  hasFilters: boolean;
  onResetFilters: () => void;
}

export const ProductEmptyState = ({
  hasFilters,
  onResetFilters,
}: ProductEmptyStateProps) => {
  return (
    <EmptyState
      icon={<PackageOpen className="h-12 w-12" />}
      title="No products found"
      description={
        hasFilters
          ? 'No products matched your current search or filter criteria. Try adjusting or clearing them.'
          : 'There are currently no products available to display.'
      }
      action={
        hasFilters ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Clear filters
          </button>
        ) : undefined
      }
    />
  );
};

interface ProductErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export const ProductErrorState = ({
  message,
  onRetry,
}: ProductErrorStateProps) => {
  return (
    <ErrorState
      title="Failed to load products"
      message={
        message ||
        'Something went wrong while fetching products. Please try again.'
      }
      onRetry={onRetry}
    />
  );
};
