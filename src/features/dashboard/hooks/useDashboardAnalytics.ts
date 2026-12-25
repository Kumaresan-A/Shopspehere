import { useQuery } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';

const ANALYTICS_STALE_TIME_MS = 1000 * 60 * 10;

export const useDashboardAnalytics = () => {
  return useQuery({
    queryKey: productKeys.analytics(),
    queryFn: ({ signal }) => productApi.getCatalogSummary(signal),
    staleTime: ANALYTICS_STALE_TIME_MS,
  });
};
