import {  useQuery } from '@tanstack/react-query';

import { productApi } from '../api/product.api';
import { productKeys } from '../api/productKeys';

import type { IProductParams } from '../types/product.types';

export const useProducts = (params: IProductParams) => {
    return useQuery({
        queryKey: productKeys.list(params),
        queryFn: () => productApi.getProducts(params),
        placeholderData: (previousData) => previousData,
    })
};