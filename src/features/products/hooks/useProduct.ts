import { useQuery } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: ({ signal }) => productApi.getProductById(id, signal),
    enabled: Number.isInteger(id) && id > 0,
  });
};
