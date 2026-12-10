import type { IProductParams } from '../types/product.types';

export const productKeys = {
    all: ['products'] as const,
    lists: () => [productKeys.all, 'list'] as const,
    list: (filters: IProductParams) => [...productKeys.lists(), filters] as const,
    details: () => [productKeys.all, 'detail'] as const,
    detail: (id: number) => [...productKeys.details(), id] as const,
    categories: () => [productKeys.all, 'categories'] as const,
};
