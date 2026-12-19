import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface ProductInfiniteScrollFooterProps {
  loadedCount: number;
  totalProducts: number;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
}

const ProductInfiniteScrollFooter = (props: ProductInfiniteScrollFooterProps) => {
  const {
    loadedCount,
    totalProducts,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
  } = props;

  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;

    const target = loadMoreRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, onLoadMore]);

  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <div ref={loadMoreRef} className="h-1 w-full" aria-hidden="true" />
      {isFetchingNextPage ? (
        <div className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Loading more products...
        </div>
      ) : hasNextPage ? (
        <button
          type="button"
          onClick={onLoadMore}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          Load more products
        </button>
      ) : (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing all{' '}
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {loadedCount}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {totalProducts}
          </span>{' '}
          results
        </p>
      )}
    </div>
  );
};

export default ProductInfiniteScrollFooter;
