import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Plus } from 'lucide-react';

import ProductDetailsDrawer from '@/features/products/components/details/ProductDetailsDrawer';
import ProductCatalogContent from '@/features/products/components/list/ProductCatalogContent';
import ProductToolbar from '@/features/products/components/list/ProductToolbar';
import { useCategories } from '@/features/products/hooks/useCategories';
import { useInfiniteProducts } from '@/features/products/hooks/useInfiniteProducts';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useProductScrollRestoration } from '@/features/products/hooks/useProductScrollRestoration';
import type {
  ProductDetailDisplayMode,
  ProductSortOption,
  ProductViewMode,
} from '@/features/products/types/product.types';
import {
  buildProductApiParams,
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  formatCategoryLabel,
  getStoredProductDetailMode,
  getStoredProductView,
  parseProductSearchParams,
  setStoredProductDetailMode,
  setStoredProductView,
} from '@/features/products/utils/productQueryParams';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

const ProductPage = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: categories = [], isPending: isCategoriesLoading } = useCategories();

  const urlState = useMemo(() => parseProductSearchParams(searchParams), [searchParams]);

  const [searchInput, setSearchInput] = useState(urlState.q);
  const [prevUrlQ, setPrevUrlQ] = useState(urlState.q);
  const [view, setView] = useState<ProductViewMode>(getStoredProductView);
  const [detailMode, setDetailMode] = useState<ProductDetailDisplayMode>(
    getStoredProductDetailMode
  );
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  if (urlState.q !== prevUrlQ) {
    setPrevUrlQ(urlState.q);
    setSearchInput(urlState.q);
  }

  const debouncedSearch = useDebouncedValue(searchInput.trim(), 300);
  const isInfinite = view === 'infinite';

  const apiParams = useMemo(() => buildProductApiParams(urlState), [urlState]);
  const infiniteApiParams = useMemo(() => {
    const { page: _page, ...rest } = apiParams;
    void _page;
    return rest;
  }, [apiParams]);

  const paginatedQuery = useProducts(apiParams, !isInfinite);
  const infiniteQuery = useInfiniteProducts(infiniteApiParams, isInfinite);
  const { fetchNextPage } = infiniteQuery;

  const handleLoadMore = useCallback(() => {
    fetchNextPage();
  }, [fetchNextPage]);

  const handleSelectProduct = useCallback((productId: number) => {
    setSelectedProductId(productId);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProductId(null);
  }, []);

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

  const handleDetailModeChange = (nextMode: ProductDetailDisplayMode) => {
    setDetailMode(nextMode);
    setStoredProductDetailMode(nextMode);
    if (nextMode === 'page') {
      setSelectedProductId(null);
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const products = useMemo(() => {
    if (isInfinite) {
      return infiniteQuery.data?.pages.flatMap((page) => page.products) ?? [];
    }
    return paginatedQuery.data?.products ?? [];
  }, [isInfinite, infiniteQuery.data, paginatedQuery.data]);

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

  const totalProducts = isInfinite
    ? (infiniteQuery.data?.pages[0]?.total ?? 0)
    : (paginatedQuery.data?.total ?? 0);
  const isPending = isInfinite ? infiniteQuery.isPending : paginatedQuery.isPending;
  const isFetching = isInfinite ? infiniteQuery.isFetching : paginatedQuery.isFetching;
  const isError = isInfinite ? infiniteQuery.isError : paginatedQuery.isError;
  const error = isInfinite ? infiniteQuery.error : paginatedQuery.error;
  const refetch = isInfinite ? infiniteQuery.refetch : paginatedQuery.refetch;
  const hasFilters = Boolean(urlState.q || urlState.category || urlState.sort !== 'default');
  const isDrawerOpen = detailMode === 'drawer' && selectedProductId !== null;
  const fullPageBackPath = `${location.pathname}${location.search}`;

  useProductScrollRestoration(fullPageBackPath, isInfinite, !isPending && products.length > 0);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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

        <div className="flex items-center gap-3">
          {isFetching && !isPending && (
            <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Updating results...
            </span>
          )}

          <Link
            to="/products/new"
            state={{ from: fullPageBackPath }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Product
          </Link>
        </div>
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
        detailMode={detailMode}
        onDetailModeChange={handleDetailModeChange}
      />

      <div className="xl:flex xl:items-start">
        <div className="min-w-0 flex-1">
          <ProductCatalogContent
            products={products}
            totalProducts={totalProducts}
            limit={urlState.limit}
            page={urlState.page}
            paginatedData={paginatedQuery.data}
            isInfinite={isInfinite}
            isPending={isPending}
            isFetching={isFetching}
            isFetchingNextPage={infiniteQuery.isFetchingNextPage}
            hasNextPage={infiniteQuery.hasNextPage}
            isError={isError}
            errorMessage={error?.message}
            hasFilters={hasFilters}
            isDrawerOpen={isDrawerOpen}
            selectedProductId={selectedProductId}
            onSelectProduct={detailMode === 'drawer' ? handleSelectProduct : undefined}
            onRetry={() => refetch()}
            onResetFilters={handleResetFilters}
            onLoadMore={handleLoadMore}
            onPageChange={handlePageChange}
            onLimitChange={handleLimitChange}
          />
        </div>

        <ProductDetailsDrawer
          isOpen={isDrawerOpen}
          productId={selectedProductId}
          onClose={handleCloseDrawer}
          onSelectProduct={handleSelectProduct}
          fullPageBackPath={fullPageBackPath}
        />
      </div>
    </section>
  );
};

export default ProductPage;
