export interface IProduct {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    thumbnail: string;
    images: string[];
}

export interface IProductResponse {
    products: IProduct[];
    total: number;
    skip: number;
    limit: number;
}

export interface IProductParams {
    limit?: number;
    page?: number;
    search?: string;
    category?: string;
    sortBy?: string;
    orderBy?: string;
}