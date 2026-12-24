import type { InfiniteData, QueryClient, QueryKey } from '@tanstack/react-query';

import { productKeys } from '@/features/products/api/productKeys';
import type {
  ICreateProductPayload,
  IProduct,
  IProductResponse,
} from '@/features/products/types/product.types';

export interface ProductCacheSnapshot {
  detail?: {
    id: number;
    data: IProduct | undefined;
  };
  lists: Array<[QueryKey, IProductResponse | undefined]>;
  infiniteLists: Array<[QueryKey, InfiniteData<IProductResponse> | undefined]>;
}

export const buildNormalizedProduct = (
  payload: ICreateProductPayload,
  serverResponse?: Partial<IProduct>,
  fallbackId = -Date.now()
): IProduct => {
  const stock = serverResponse?.stock ?? payload.stock;
  const thumbnail = serverResponse?.thumbnail || payload.thumbnail;
  const images =
    serverResponse?.images && serverResponse.images.length > 0
      ? serverResponse.images
      : payload.images && payload.images.length > 0
        ? payload.images
        : [thumbnail];

  return {
    id: serverResponse?.id ?? fallbackId,
    title: serverResponse?.title ?? payload.title,
    description: serverResponse?.description ?? payload.description,
    category: serverResponse?.category ?? payload.category,
    price: serverResponse?.price ?? payload.price,
    discountPercentage:
      serverResponse?.discountPercentage ?? payload.discountPercentage,
    rating: serverResponse?.rating ?? 0,
    stock,
    brand: serverResponse?.brand ?? payload.brand,
    thumbnail,
    images,
    availabilityStatus:
      serverResponse?.availabilityStatus ??
      (stock > 0 ? 'In Stock' : 'Out of Stock'),
  };
};

export const cancelProductQueries = async (
  queryClient: QueryClient,
  detailId?: number
): Promise<void> => {
  const tasks: Array<Promise<void>> = [
    queryClient.cancelQueries({ queryKey: productKeys.lists() }),
    queryClient.cancelQueries({ queryKey: productKeys.infiniteLists() }),
  ];

  if (detailId !== undefined) {
    tasks.push(
      queryClient.cancelQueries({ queryKey: productKeys.detail(detailId) })
    );
  }

  await Promise.all(tasks);
};

export const snapshotProductCaches = (
  queryClient: QueryClient,
  detailId?: number
): ProductCacheSnapshot => {
  return {
    detail:
      detailId !== undefined
        ? {
            id: detailId,
            data: queryClient.getQueryData<IProduct>(productKeys.detail(detailId)),
          }
        : undefined,
    lists: queryClient.getQueriesData<IProductResponse>({
      queryKey: productKeys.lists(),
    }),
    infiniteLists: queryClient.getQueriesData<InfiniteData<IProductResponse>>({
      queryKey: productKeys.infiniteLists(),
    }),
  };
};

export const restoreProductCaches = (
  queryClient: QueryClient,
  snapshot?: ProductCacheSnapshot
): void => {
  if (!snapshot) return;

  if (snapshot.detail) {
    queryClient.setQueryData<IProduct | undefined>(
      productKeys.detail(snapshot.detail.id),
      snapshot.detail.data
    );
  }

  snapshot.lists.forEach(([queryKey, data]) => {
    queryClient.setQueryData<IProductResponse | undefined>(queryKey, data);
  });

  snapshot.infiniteLists.forEach(([queryKey, data]) => {
    queryClient.setQueryData<InfiniteData<IProductResponse> | undefined>(
      queryKey,
      data
    );
  });
};
