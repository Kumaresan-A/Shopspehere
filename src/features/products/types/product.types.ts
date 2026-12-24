export interface IProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
  availabilityStatus?: string;
}

export interface IProductResponse {
  products: IProduct[];
  total: number;
  skip: number;
  limit: number;
}

export type ProductSortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'title-asc';

export type ProductViewMode = 'paginated' | 'infinite';

export type ProductDetailDisplayMode = 'page' | 'drawer';

export interface IProductParams {
  limit?: number;
  page?: number;
  search?: string;
  category?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export interface ICreateProductPayload {
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images?: string[];
}

export type IUpdateProductPayload = Partial<ICreateProductPayload>;

export interface IDeleteProductResponse extends IProduct {
  isDeleted: boolean;
  deletedOn: string;
}
