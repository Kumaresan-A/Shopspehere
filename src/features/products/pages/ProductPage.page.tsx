import { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import ProductList from '@/features/products/components/ProductList';
import ProductPagination from '@/features/products/components/ProductPagination';
import ProductSkeleton from '@/features/products/components/ProductSkeleton';
import { ProductEmptyState, ProductErrorState } from '@/features/products/components/ProductStates';
import ProductToolbar from '@/features/products/components/ProductToolbar';
import { useCategories } from '@/features/products/hooks/useCategories';
import { useInfiniteProducts } from '@/features/products/hooks/useInfiniteProducts';
import { useProducts } from '@/features/products/hooks/useProducts';
import type { ProductSortOption, ProductViewMode } from '@/features/products/types/product.types';
import {
  buildProductApiParams,
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  formatCategoryLabel,
  getStoredProductView,
  parseProductSearchParams,
  setStoredProductView,
} from '@/features/products/utils/productQueryParams';

const ProductPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlState = useMemo(() => parseProductSearchParams(searchParams), [searchParams]);

  const [searchInput, setSearchInput] = useState(urlState.q);
  const [prevUrlQ, setPrevUrlQ] = useState(urlState.q);

  if (urlState.q !== prevUrlQ) {
    setPrevUrlQ(urlState.q);
    setSearchInput(urlState.q);
  }

  const debouncedSearch = useDebouncedValue(searchInput.trim(), 300);

  useEffect(() => {
    if (debouncedSearch === urlState.q) return;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (debouncedSearch) {
          next.set('q', debouncedSearch);
          next.delete('category');
        } else {
          next.delete('q');
        }
        next.delete('page');
        return next;
      },
      { replace: true }
    );
  }, [debouncedSearch, urlState.q, setSearchParams]);

  const [view, setView] = useState<ProductViewMode>(getStoredProductView);
  const isInfinite = view === 'infinite';

  const apiParams = useMemo(() => buildProductApiParams(urlState), [urlState]);
  const infiniteApiParams = useMemo(() => {
    const { page: _page, ...rest } = apiParams;
    void _page;
    return rest;
  }, [apiParams]);

  const paginatedQuery = useProducts(apiParams, !isInfinite);
  const infiniteQuery = useInfiniteProducts(infiniteApiParams, isInfinite);
  const { data: categories = [], isPending: isCategoriesLoading } = useCategories();

  const loadMoreRef = useRef<HTMLDivElement>(null);

  const { hasNextPage, isFetchingNextPage, fetchNextPage } = infiniteQuery;

  useEffect(() => {
    if (!isInfinite || !hasNextPage || isFetchingNextPage) return;

    const target = loadMoreRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isInfinite, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const products = useMemo(() => {
    if (isInfinite) {
      return infiniteQuery.data?.pages.flatMap((page) => page.products) ?? [];
    }
    return paginatedQuery.data?.products ?? [];
  }, [isInfinite, infiniteQuery.data, paginatedQuery.data]);

  const totalProducts = isInfinite
    ? (infiniteQuery.data?.pages[0]?.total ?? 0)
    : (paginatedQuery.data?.total ?? 0);

  const isPending = isInfinite ? infiniteQuery.isPending : paginatedQuery.isPending;
  const isFetching = isInfinite ? infiniteQuery.isFetching : paginatedQuery.isFetching;
  const isError = isInfinite ? infiniteQuery.isError : paginatedQuery.isError;
  const error = isInfinite ? infiniteQuery.error : paginatedQuery.error;
  const refetch = isInfinite ? infiniteQuery.refetch : paginatedQuery.refetch;

  const handleCategoryChange = (category: string) => {
    setSearchInput('');
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('q');
      if (category) {
        next.set('category', category);
      } else {
        next.delete('category');
      }
      next.delete('page');
      return next;
    });
  };

  const handleSortChange = (sort: ProductSortOption) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (sort === 'default') {
        next.delete('sort');
      } else {
        next.set('sort', sort);
      }
      next.delete('page');
      return next;
    });
  };

  const handleLimitChange = (limit: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (limit === DEFAULT_LIMIT) {
        next.delete('limit');
      } else {
        next.set('limit', String(limit));
      }
      next.delete('page');
      return next;
    });
  };

  const handlePageChange = (page: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (page <= DEFAULT_PAGE) {
        next.delete('page');
      } else {
        next.set('page', String(page));
      }
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewChange = (nextView: ProductViewMode) => {
    setView(nextView);
    setStoredProductView(nextView);
    if (nextView === 'infinite') {
      setSearchParams(
        (prev) => {
          if (!prev.has('page')) return prev;
          const next = new URLSearchParams(prev);
          next.delete('page');
          return next;
        },
        { replace: true }
      );
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const hasFilters = Boolean(urlState.q || urlState.category || urlState.sort !== 'default');

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Products
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {urlState.q
              ? `Search results for "${urlState.q}"`
              : urlState.category
                ? `Browsing ${formatCategoryLabel(urlState.category)}`
                : 'Discover and browse our full product catalog'}
          </p>
        </div>

        {isFetching && !isPending && (
          <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Updating results...
          </span>
        )}
      </div>

      <ProductToolbar
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        category={urlState.category}
        onCategoryChange={handleCategoryChange}
        categories={categories}
        isCategoriesLoading={isCategoriesLoading}
        sort={urlState.sort}
        onSortChange={handleSortChange}
        view={view}
        onViewChange={handleViewChange}
      />

      {isPending ? (
        <ProductSkeleton count={urlState.limit} />
      ) : isError ? (
        <ProductErrorState message={error?.message} onRetry={() => refetch()} />
      ) : products.length === 0 ? (
        <ProductEmptyState hasFilters={hasFilters} onResetFilters={handleResetFilters} />
      ) : (
        <div
          className={
            isFetching && !isFetchingNextPage
              ? 'space-y-6 opacity-75 transition-opacity'
              : 'space-y-6'
          }
        >
          <ProductList products={products} />

          {isInfinite ? (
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
                  onClick={() => fetchNextPage()}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  Load more products
                </button>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Showing all{' '}
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {products.length}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {totalProducts}
                  </span>{' '}
                  results
                </p>
              )}
            </div>
          ) : (
            paginatedQuery.data && (
              <ProductPagination
                page={urlState.page}
                limit={urlState.limit}
                total={paginatedQuery.data.total}
                skip={paginatedQuery.data.skip}
                currentCount={paginatedQuery.data.products.length}
                onPageChange={handlePageChange}
                onLimitChange={handleLimitChange}
                isFetching={isFetching}
              />
            )
          )}
        </div>
      )}
    </section>
  );
};

export default ProductPage;
