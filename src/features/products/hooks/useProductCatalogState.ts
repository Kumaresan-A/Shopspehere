import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import type {
  ProductDetailDisplayMode,
  ProductSortOption,
  ProductViewMode,
} from '@/features/products/types/product.types';
import {
  buildProductApiParams,
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  getStoredProductDetailMode,
  getStoredProductView,
  parseProductSearchParams,
  setStoredProductDetailMode,
  setStoredProductView,
} from '@/features/products/utils/productQueryParams';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

export const useProductCatalogState = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlState = useMemo(
    () => parseProductSearchParams(searchParams),
    [searchParams]
  );

  const [searchInput, setSearchInput] = useState(urlState.q);
  const [prevUrlQ, setPrevUrlQ] = useState(urlState.q);
  const [view, setView] = useState<ProductViewMode>(getStoredProductView);
  const [detailMode, setDetailMode] = useState<ProductDetailDisplayMode>(
    getStoredProductDetailMode
  );
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );

  if (urlState.q !== prevUrlQ) {
    setPrevUrlQ(urlState.q);
    setSearchInput(urlState.q);
  }

  const debouncedSearch = useDebouncedValue(searchInput.trim(), 300);

  const handleSelectProduct = useCallback((productId: number) => {
    setSelectedProductId(productId);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProductId(null);
  }, []);

  const handleCategoryChange = useCallback(
    (category: string) => {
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
    },
    [setSearchParams]
  );

  const handleSortChange = useCallback(
    (sort: ProductSortOption) => {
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
    },
    [setSearchParams]
  );

  const handleLimitChange = useCallback(
    (limit: number) => {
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
    },
    [setSearchParams]
  );

  const handlePageChange = useCallback(
    (page: number) => {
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
    },
    [setSearchParams]
  );

  const handleViewChange = useCallback(
    (nextView: ProductViewMode) => {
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
    },
    [setSearchParams]
  );

  const handleDetailModeChange = useCallback(
    (nextMode: ProductDetailDisplayMode) => {
      setDetailMode(nextMode);
      setStoredProductDetailMode(nextMode);
      if (nextMode === 'page') {
        setSelectedProductId(null);
      }
    },
    []
  );

  const handleResetFilters = useCallback(() => {
    setSearchInput('');
    setSearchParams({});
  }, [setSearchParams]);

  const apiParams = useMemo(() => buildProductApiParams(urlState), [urlState]);
  const infiniteApiParams = useMemo(() => {
    const { page: _page, ...rest } = apiParams;
    void _page;
    return rest;
  }, [apiParams]);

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

  const isInfinite = view === 'infinite';
  const hasFilters = Boolean(
    urlState.q || urlState.category || urlState.sort !== 'default'
  );
  const isDrawerOpen = detailMode === 'drawer' && selectedProductId !== null;

  return {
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
  };
};
