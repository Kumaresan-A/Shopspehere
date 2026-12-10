import { apiClient } from '../../../lib/axios';
import type { IProduct, IProductParams, IProductResponse } from '../types/product.types';

export const productApi = {
    getProducts: async (params: IProductParams): Promise<IProductResponse> => {
        const { search, category, ...rest } = params;

        let endpoint = '/products';
        if (search) {
            endpoint += `/search`;
        } else if (category) {
            endpoint += `/category/${encodeURIComponent(category)}`;
        }

        const queryParams = {
            ...rest,
            ...(search ? { q: search } : {}),
        }

        const response = await apiClient.get<IProductResponse>(endpoint, { params: queryParams});
        return response.data;
    },

    getProductById: async (id: number): Promise<IProduct> => {
        const response = await apiClient.get<IProduct>(`/products/${id}`);
        return response.data;
    },

    getCategories: async (): Promise<string[]> => {
        const response = await apiClient.get<string[]>('/products/category-list');
        return response.data;
    },

    updateProduct: async (id: number, data: Partial<IProduct>): Promise<IProduct> => {
        const response = await apiClient.patch<IProduct>(`/products/${id}`, data);
        return response.data;
    }
};