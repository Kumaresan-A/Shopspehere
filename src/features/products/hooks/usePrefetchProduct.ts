import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';

const PREFETCH_STALE_TIME_MS = 1000 * 60 * 5;

export const usePrefetchProduct = () => {
  const queryClient = useQueryClient();

  return useCallback(
    (productId: number) => {
      if (!Number.isInteger(productId) || productId <= 0) {
        return;
      }

      void queryClient
        .query({
          queryKey: productKeys.detail(productId),
          queryFn: ({ signal }) => productApi.getProductById(productId, signal),
          staleTime: PREFETCH_STALE_TIME_MS,
        })
        .catch(() => {});
    },
    [queryClient]
  );
};
