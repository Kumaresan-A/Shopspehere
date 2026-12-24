import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { productApi } from '@/features/products/api/product.api';
import { productKeys } from '@/features/products/api/productKeys';
import type {
  ICreateProductPayload,
  IProduct,
} from '@/features/products/types/product.types';
import {
  buildNormalizedProduct,
  cancelProductQueries,
  prependProductToCaches,
  replaceProductInCaches,
  restoreProductCaches,
  snapshotProductCaches,
  type ProductCacheSnapshot,
} from '@/features/products/utils/productCache.utils';

interface CreateProductContext {
  snapshot: ProductCacheSnapshot;
  tempId: number;
  toastId: string | number;
}

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<IProduct, Error, ICreateProductPayload, CreateProductContext>({
    mutationFn: async (payload) => {
      const serverProduct = await productApi.createProduct(payload);
      const candidateId = serverProduct.id ?? Date.now();
      const existingAtId = queryClient.getQueryData<IProduct>(
        productKeys.detail(candidateId)
      );
      const resolvedId = existingAtId
        ? candidateId + (Date.now() % 10000) + 1
        : candidateId;

      return buildNormalizedProduct(
        payload,
        { ...serverProduct, id: resolvedId },
        resolvedId
      );
    },

    onMutate: async (payload) => {
      const toastId = toast.loading(`Creating "${payload.title}"...`);
      await cancelProductQueries(queryClient);

      const snapshot = snapshotProductCaches(queryClient);
      const tempId = -Date.now();
      const optimisticProduct = buildNormalizedProduct(payload, undefined, tempId);

      prependProductToCaches(queryClient, optimisticProduct);

      return { snapshot, tempId, toastId };
    },

    onSuccess: (createdProduct, _payload, context) => {
      replaceProductInCaches(queryClient, context.tempId, createdProduct);
      toast.success(`Created "${createdProduct.title}"`, {
        id: context.toastId,
      });
    },

    onError: (error, payload, context) => {
      restoreProductCaches(queryClient, context?.snapshot);
      toast.error(error.message || `Failed to create "${payload.title}"`, {
        id: context?.toastId,
      });
    },
  });
};
