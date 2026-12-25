import { useInfiniteQuery } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';
import type { IProductParams } from '@/features/products/types/product.types';

export const useInfiniteProducts = (
  params: Omit<IProductParams, 'page'>,
  enabled = true
) => {
  const normalizedParams: Omit<IProductParams, 'page'> = {
    ...params,
    search: params.search?.trim() || undefined,
    category: params.search?.trim() ? undefined : params.category || undefined,
  };

  return useInfiniteQuery({
    queryKey: productKeys.infiniteList(normalizedParams),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      productApi.getProducts(
        {
          ...normalizedParams,
          page: pageParam,
        },
        signal
      ),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = lastPage.skip + lastPage.products.length;
      return loadedCount < lastPage.total ? allPages.length + 1 : undefined;
    },
    enabled,
  });
};
