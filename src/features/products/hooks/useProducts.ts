import { useQuery } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';
import type { IProductParams } from '@/features/products/types/product.types';

export const useProducts = (params: IProductParams, enabled = true) => {
  const normalizedParams: IProductParams = {
    ...params,
    search: params.search?.trim() || undefined,
    category: params.search?.trim() ? undefined : params.category || undefined,
  };

  return useQuery({
    queryKey: productKeys.list(normalizedParams),
    queryFn: ({ signal }) => productApi.getProducts(normalizedParams, signal),
    placeholderData: (previousData) => previousData,
    enabled,
  });
};
