import { useQuery } from '@tanstack/react-query';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';

export const useCategories = () => {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: ({ signal }) => productApi.getCategories(signal),
    staleTime: 1000 * 60 * 30,
  });
};
