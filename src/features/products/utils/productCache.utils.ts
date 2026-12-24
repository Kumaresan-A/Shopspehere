import type { InfiniteData, QueryClient } from '@tanstack/react-query';

import { productKeys } from '@/features/products/api/productKeys';
import type {
  IProduct,
  IProductParams,
  IProductResponse,
  IUpdateProductPayload,
} from '@/features/products/types/product.types';

export {
  buildNormalizedProduct,
  cancelProductQueries,
  restoreProductCaches,
  snapshotProductCaches,
  type ProductCacheSnapshot,
} from '@/features/products/utils/productCacheSnapshot.utils';

const matchesListFilters = (
  filters: IProductParams | Omit<IProductParams, 'page'> | undefined,
  product: IProduct
): boolean => {
  if (!filters) return true;

  if (filters.category && filters.category !== product.category) {
    return false;
  }

  if (filters.search) {
    const query = filters.search.trim().toLowerCase();
    const haystack =
      `${product.title} ${product.description} ${product.brand ?? ''}`.toLowerCase();
    if (!haystack.includes(query)) {
      return false;
    }
  }

  return true;
};

const updateProductInListCaches = (
  queryClient: QueryClient,
  targetId: number,
  updater: (item: IProduct) => IProduct
): void => {
  queryClient.setQueriesData<IProductResponse>(
    { queryKey: productKeys.lists() },
    (existing) => {
      if (!existing) return existing;
      if (!existing.products.some((item) => item.id === targetId)) {
        return existing;
      }

      return {
        ...existing,
        products: existing.products.map((item) =>
          item.id === targetId ? updater(item) : item
        ),
      };
    }
  );

  queryClient.setQueriesData<InfiniteData<IProductResponse>>(
    { queryKey: productKeys.infiniteLists() },
    (existing) => {
      if (!existing) return existing;
      const hasTarget = existing.pages.some((page) =>
        page.products.some((item) => item.id === targetId)
      );
      if (!hasTarget) return existing;

      return {
        ...existing,
        pages: existing.pages.map((page) => ({
          ...page,
          products: page.products.map((item) =>
            item.id === targetId ? updater(item) : item
          ),
        })),
      };
    }
  );
};

export const prependProductToCaches = (
  queryClient: QueryClient,
  product: IProduct
): void => {
  const listEntries = queryClient.getQueriesData<IProductResponse>({
    queryKey: productKeys.lists(),
  });

  listEntries.forEach(([queryKey, existing]) => {
    if (!existing) return;
    const filters = queryKey[2] as IProductParams | undefined;
    if (!matchesListFilters(filters, product)) return;

    const alreadyPresent = existing.products.some((item) => item.id === product.id);
    const shouldPrepend = existing.skip === 0 && !alreadyPresent;

    queryClient.setQueryData<IProductResponse>(queryKey, {
      ...existing,
      total: existing.total + 1,
      products: shouldPrepend ? [product, ...existing.products] : existing.products,
    });
  });

  const infiniteEntries = queryClient.getQueriesData<InfiniteData<IProductResponse>>({
    queryKey: productKeys.infiniteLists(),
  });

  infiniteEntries.forEach(([queryKey, existing]) => {
    if (!existing || existing.pages.length === 0) return;
    const filters = queryKey[2] as Omit<IProductParams, 'page'> | undefined;
    if (!matchesListFilters(filters, product)) return;

    const alreadyPresent = existing.pages.some((page) =>
      page.products.some((item) => item.id === product.id)
    );

    queryClient.setQueryData<InfiniteData<IProductResponse>>(queryKey, {
      ...existing,
      pages: existing.pages.map((page, index) => ({
        ...page,
        total: page.total + 1,
        products:
          index === 0 && !alreadyPresent
            ? [product, ...page.products]
            : page.products,
      })),
    });
  });
};

export const replaceProductInCaches = (
  queryClient: QueryClient,
  targetId: number,
  nextProduct: IProduct
): void => {
  if (targetId !== nextProduct.id) {
    queryClient.removeQueries({
      queryKey: productKeys.detail(targetId),
      exact: true,
    });
  }
  queryClient.setQueryData<IProduct>(
    productKeys.detail(nextProduct.id),
    nextProduct
  );

  updateProductInListCaches(queryClient, targetId, () => nextProduct);
};

export const patchProductInCaches = (
  queryClient: QueryClient,
  id: number,
  patch: IUpdateProductPayload | Partial<IProduct>
): void => {
  const applyPatch = (item: IProduct): IProduct => {
    const nextStock = patch.stock ?? item.stock;
    const nextThumbnail = patch.thumbnail ?? item.thumbnail;
    const nextImages =
      patch.images && patch.images.length > 0
        ? patch.images
        : patch.thumbnail && patch.thumbnail !== item.thumbnail
          ? [patch.thumbnail, ...item.images.filter((img) => img !== patch.thumbnail)]
          : item.images;

    return {
      ...item,
      ...patch,
      thumbnail: nextThumbnail,
      images: nextImages,
      availabilityStatus:
        patch.stock !== undefined
          ? nextStock > 0
            ? 'In Stock'
            : 'Out of Stock'
          : item.availabilityStatus,
    };
  };

  queryClient.setQueryData<IProduct>(productKeys.detail(id), (existing) =>
    existing ? applyPatch(existing) : existing
  );
  updateProductInListCaches(queryClient, id, applyPatch);
};

export const removeProductFromCaches = (
  queryClient: QueryClient,
  id: number
): void => {
  queryClient.setQueriesData<IProductResponse>(
    { queryKey: productKeys.lists() },
    (existing) => {
      if (!existing) return existing;
      const nextProducts = existing.products.filter((item) => item.id !== id);
      const removedCount = existing.products.length - nextProducts.length;
      if (removedCount === 0) return existing;

      return {
        ...existing,
        total: Math.max(0, existing.total - removedCount),
        products: nextProducts,
      };
    }
  );

  queryClient.setQueriesData<InfiniteData<IProductResponse>>(
    { queryKey: productKeys.infiniteLists() },
    (existing) => {
      if (!existing) return existing;
      const hasTarget = existing.pages.some((page) =>
        page.products.some((item) => item.id === id)
      );
      if (!hasTarget) return existing;

      return {
        ...existing,
        pages: existing.pages.map((page) => ({
          ...page,
          total: Math.max(0, page.total - 1),
          products: page.products.filter((item) => item.id !== id),
        })),
      };
    }
  );
};
