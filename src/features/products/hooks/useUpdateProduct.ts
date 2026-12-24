import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { productApi } from '@/features/products/api/product.api';
import type {
  IProduct,
  IUpdateProductPayload,
} from '@/features/products/types/product.types';
import {
  cancelProductQueries,
  patchProductInCaches,
  restoreProductCaches,
  snapshotProductCaches,
  type ProductCacheSnapshot,
} from '@/features/products/utils/productCache.utils';

export interface IUpdateProductVariables {
  id: number;
  data: IUpdateProductPayload;
}

interface UpdateProductContext {
  snapshot: ProductCacheSnapshot;
  toastId: string | number;
}

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<IProduct, Error, IUpdateProductVariables, UpdateProductContext>({
    mutationFn: ({ id, data }) => productApi.updateProduct(id, data),

    onMutate: async ({ id, data }) => {
      const toastId = toast.loading('Saving product changes...');
      await cancelProductQueries(queryClient, id);

      const snapshot = snapshotProductCaches(queryClient, id);
      patchProductInCaches(queryClient, id, data);

      return { snapshot, toastId };
    },

    onSuccess: (updatedProduct, { id, data }, context) => {
      patchProductInCaches(queryClient, id, {
        ...updatedProduct,
        ...data,
        id,
      });
      toast.success(`Updated "${data.title ?? updatedProduct.title}"`, {
        id: context.toastId,
      });
    },

    onError: (error, _variables, context) => {
      restoreProductCaches(queryClient, context?.snapshot);
      toast.error(error.message || 'Failed to update product', {
        id: context?.toastId,
      });
    },
  });
};
