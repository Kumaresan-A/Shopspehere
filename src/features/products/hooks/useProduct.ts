import { useQuery } from '@tanstack/react-query';

import { productApi } from '../api/product.api';
import { productKeys } from '../api/productKeys';

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productApi.getProductById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
};
