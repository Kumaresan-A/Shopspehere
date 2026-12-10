import { useMutation, useQueryClient } from '@tanstack/react-query';

import { productApi } from '../api/product.api';
import { productKeys } from '../api/productKeys';

import type { IProduct } from '../types/product.types';

interface IUpdateProduct {
    id: number;
    data: Partial<IProduct>;
}

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: IUpdateProduct) => productApi.updateProduct(id, data),

        onMutate: async ({ id, data }) => {
            await queryClient.cancelQueries({ queryKey: productKeys.detail(id) });

            const previousProduct = queryClient.getQueryData<IProduct>(productKeys.detail(id));

            queryClient.setQueryData<IProduct>(productKeys.detail(id), (old) => {
                if (!old) return old;
                return { ...old, ...data };
            });

            return { previousProduct, id}
        },

        onError: (_error, _variables, context) => {
            if (context?.previousProduct) {
                queryClient.setQueryData(productKeys.detail(context.id), context.previousProduct);
            }
        },

        onSettled: (_data, _error, variable) => {
            queryClient.invalidateQueries({ queryKey: productKeys.detail(variable.id) });
            queryClient.invalidateQueries({ queryKey: productKeys.lists() });
        }
    })
}