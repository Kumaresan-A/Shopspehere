import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useDebouncedValue } from '../../../hooks/useDebouncedValue';
import ProductList from '../components/ProductList';
import ProductPagination from '../components/ProductPagination';
import ProductSkeleton from '../components/ProductSkeleton';
import { ProductEmptyState, ProductErrorState } from '../components/ProductStates';
import ProductToolbar from '../components/ProductToolbar';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import type { ProductSortOption } from '../types/product.types';
import {
  buildProductApiParams,
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  formatCategoryLabel,
  parseProductSearchParams,
} from '../utils/productQueryParams';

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

  const apiParams = useMemo(() => buildProductApiParams(urlState), [urlState]);

  const { data, isPending, isFetching, isError, error, refetch } = useProducts(apiParams);
  const { data: categories = [], isPending: isCategoriesLoading } = useCategories();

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
        limit={urlState.limit}
        onLimitChange={handleLimitChange}
      />

      {isPending ? (
        <ProductSkeleton count={urlState.limit} />
      ) : isError ? (
        <ProductErrorState message={error?.message} onRetry={() => refetch()} />
      ) : !data || data.products.length === 0 ? (
        <ProductEmptyState hasFilters={hasFilters} onResetFilters={handleResetFilters} />
      ) : (
        <div className={isFetching ? 'space-y-6 opacity-75 transition-opacity' : 'space-y-6'}>
          <ProductList products={data.products} />
          <ProductPagination
            page={urlState.page}
            limit={urlState.limit}
            total={data.total}
            skip={data.skip}
            currentCount={data.products.length}
            onPageChange={handlePageChange}
            isFetching={isFetching}
          />
        </div>
      )}
    </section>
  );
};

export default ProductPage;
