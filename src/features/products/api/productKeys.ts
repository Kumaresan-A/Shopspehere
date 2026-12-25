import type { IProductParams } from '@/features/products/types/product.types';

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: IProductParams) => [...productKeys.lists(), filters] as const,
  infiniteLists: () => [...productKeys.all, 'infinite'] as const,
  infiniteList: (filters: Omit<IProductParams, 'page'>) =>
    [...productKeys.infiniteLists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: number) => [...productKeys.details(), id] as const,
  categories: () => [...productKeys.all, 'categories'] as const,
  analytics: () => [...productKeys.all, 'analytics'] as const,
};
