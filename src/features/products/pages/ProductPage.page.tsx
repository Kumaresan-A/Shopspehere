import { useCallback, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';
import ProductDetailsDrawer from '@/features/products/components/details/ProductDetailsDrawer';
import ProductCatalogContent from '@/features/products/components/list/ProductCatalogContent';
import ProductPageHeader from '@/features/products/components/list/ProductPageHeader';
import ProductToolbar from '@/features/products/components/list/ProductToolbar';
import { useCategories } from '@/features/products/hooks/useCategories';
import { useInfiniteProducts } from '@/features/products/hooks/useInfiniteProducts';
import { useProductCatalogState } from '@/features/products/hooks/useProductCatalogState';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useProductScrollRestoration } from '@/features/products/hooks/useProductScrollRestoration';
import type { IProductParams } from '@/features/products/types/product.types';
import { DEFAULT_PAGE } from '@/features/products/utils/productQueryParams';

const ProductPage = () => {
  const location = useLocation();
  const queryClient = useQueryClient();
  const { data: categories = [], isPending: isCategoriesLoading } =
    useCategories();
  const {
    urlState,
    searchInput,
    setSearchInput,
    view,
    detailMode,
    selectedProductId,
    isInfinite,
    hasFilters,
    isDrawerOpen,
    apiParams,
    infiniteApiParams,
    handleSelectProduct,
    handleCloseDrawer,
    handleCategoryChange,
    handleSortChange,
    handleLimitChange,
    handlePageChange,
    handleViewChange,
    handleDetailModeChange,
    handleResetFilters,
  } = useProductCatalogState();

  const paginatedQuery = useProducts(apiParams, !isInfinite);
  const infiniteQuery = useInfiniteProducts(infiniteApiParams, isInfinite);
  const { fetchNextPage } = infiniteQuery;
  const paginatedRefetch = paginatedQuery.refetch;
  const infiniteRefetch = infiniteQuery.refetch;

  const handleLoadMore = useCallback(() => {
    fetchNextPage();
  }, [fetchNextPage]);

  const handleRetry = useCallback(() => {
    if (isInfinite) {
      void infiniteRefetch();
    } else {
      void paginatedRefetch();
    }
  }, [isInfinite, infiniteRefetch, paginatedRefetch]);

  const products = useMemo(() => {
    if (isInfinite) {
      return infiniteQuery.data?.pages.flatMap((page) => page.products) ?? [];
    }
    return paginatedQuery.data?.products ?? [];
  }, [isInfinite, infiniteQuery.data, paginatedQuery.data]);

  useEffect(() => {
    if (isInfinite || !paginatedQuery.data) return;

    const { skip, products: pageProducts, total } = paginatedQuery.data;
    const hasNextPaginatedPage = skip + pageProducts.length < total;
    if (!hasNextPaginatedPage) return;

    const nextPageParams: IProductParams = {
      ...apiParams,
      search: apiParams.search?.trim() || undefined,
      category: apiParams.search?.trim()
        ? undefined
        : apiParams.category || undefined,
      page: (apiParams.page ?? DEFAULT_PAGE) + 1,
    };

    void queryClient
      .query({
        queryKey: productKeys.list(nextPageParams),
        queryFn: ({ signal }) => productApi.getProducts(nextPageParams, signal),
      })
      .catch(() => {});
  }, [apiParams, isInfinite, paginatedQuery.data, queryClient]);

  const totalProducts = isInfinite
    ? (infiniteQuery.data?.pages[0]?.total ?? 0)
    : (paginatedQuery.data?.total ?? 0);
  const isPending = isInfinite
    ? infiniteQuery.isPending
    : paginatedQuery.isPending;
  const isFetching = isInfinite
    ? infiniteQuery.isFetching
    : paginatedQuery.isFetching;
  const isError = isInfinite ? infiniteQuery.isError : paginatedQuery.isError;
  const error = isInfinite ? infiniteQuery.error : paginatedQuery.error;
  const fullPageBackPath = `${location.pathname}${location.search}`;

  useProductScrollRestoration(
    fullPageBackPath,
    isInfinite,
    !isPending && products.length > 0
  );

  return (
    <section className="space-y-6">
      <ProductPageHeader
        query={urlState.q}
        category={urlState.category}
        isUpdating={isFetching && !isPending}
        fullPageBackPath={fullPageBackPath}
      />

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
            onSelectProduct={
              detailMode === 'drawer' ? handleSelectProduct : undefined
            }
            onRetry={handleRetry}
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
