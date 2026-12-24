import { apiClient } from '@/lib/axios';
import type {
  ICreateProductPayload,
  IDeleteProductResponse,
  IProduct,
  IProductParams,
  IProductResponse,
  IUpdateProductPayload,
} from '@/features/products/types/product.types';

export const productApi = {
  getProducts: async (params: IProductParams): Promise<IProductResponse> => {
    const { search, category, page = 1, limit = 12, sortBy, order } = params;
    const trimmedSearch = search?.trim();

    let endpoint = '/products';
    if (trimmedSearch) {
      endpoint = '/products/search';
    } else if (category) {
      endpoint = `/products/category/${encodeURIComponent(category)}`;
    }

    const skip = Math.max(0, (page - 1) * limit);

    const queryParams: Record<string, string | number> = {
      limit,
      skip,
    };

    if (trimmedSearch) {
      queryParams.q = trimmedSearch;
    }

    if (sortBy && order) {
      queryParams.sortBy = sortBy;
      queryParams.order = order;
    }

    const response = await apiClient.get<IProductResponse>(endpoint, {
      params: queryParams,
    });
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

  createProduct: async (data: ICreateProductPayload): Promise<IProduct> => {
    const response = await apiClient.post<IProduct>('/products/add', data);
    return response.data;
  },

  updateProduct: async (
    id: number,
    data: IUpdateProductPayload
  ): Promise<IProduct> => {
    const response = await apiClient.patch<IProduct>(`/products/${id}`, data);
    return response.data;
  },

  deleteProduct: async (id: number): Promise<IDeleteProductResponse> => {
    const response = await apiClient.delete<IDeleteProductResponse>(
      `/products/${id}`
    );
    return response.data;
  },
};
