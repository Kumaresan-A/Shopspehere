import { useQuery } from '@tanstack/react-query';

import { productApi } from '../api/product.api';
import { productKeys } from '../api/productKeys';
import type { IProductParams } from '../types/product.types';

export const useProducts = (params: IProductParams, enabled = true) => {
  const normalizedParams: IProductParams = {
    ...params,
    search: params.search?.trim() || undefined,
    category: params.search?.trim() ? undefined : params.category || undefined,
  };

  return useQuery({
    queryKey: productKeys.list(normalizedParams),
    queryFn: () => productApi.getProducts(normalizedParams),
    placeholderData: (previousData) => previousData,
    enabled,
  });
};
