import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { useCartStore } from '@/features/cart/store/cart.store';
import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';
import type { IDeleteProductResponse } from '@/features/products/types/product.types';
import {
  cancelProductQueries,
  removeProductFromCaches,
  restoreProductCaches,
  snapshotProductCaches,
  type ProductCacheSnapshot,
} from '@/features/products/utils/productCache.utils';
import { useWishlistStore } from '@/features/wishlist/store/wishlist.store';

export interface IDeleteProductVariables {
  id: number;
  title?: string;
}

interface DeleteProductContext {
  snapshot: ProductCacheSnapshot;
  toastId: string | number;
}

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<
    IDeleteProductResponse,
    Error,
    IDeleteProductVariables,
    DeleteProductContext
  >({
    mutationFn: ({ id }) => productApi.deleteProduct(id),

    onMutate: async ({ id, title }) => {
      const toastId = toast.loading(
        title ? `Deleting "${title}"...` : 'Deleting product...'
      );
      await cancelProductQueries(queryClient, id);

      const snapshot = snapshotProductCaches(queryClient, id);
      removeProductFromCaches(queryClient, id);

      return { snapshot, toastId };
    },

    onSuccess: (deletedProduct, { id, title }, context) => {
      queryClient.removeQueries({
        queryKey: productKeys.detail(id),
        exact: true,
      });
      useCartStore.getState().removeItem(id);
      useWishlistStore.getState().removeItem(id);

      const label = title ?? deletedProduct.title;
      toast.success(label ? `Deleted "${label}"` : 'Product deleted', {
        id: context.toastId,
      });
    },

    onError: (error, { title }, context) => {
      restoreProductCaches(queryClient, context?.snapshot);
      toast.error(
        error.message ||
          (title ? `Failed to delete "${title}"` : 'Failed to delete product'),
        {
          id: context?.toastId,
        }
      );
    },
  });
};
