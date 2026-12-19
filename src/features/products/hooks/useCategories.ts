import { useQuery } from '@tanstack/react-query';

import { productApi } from '../api/product.api';
import { productKeys } from '../api/productKeys';

export const useCategories = () => {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: () => productApi.getCategories(),
    staleTime: 1000 * 60 * 30,
  });
};
