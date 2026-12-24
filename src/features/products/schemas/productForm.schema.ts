import { z } from 'zod';

import type {
  ICreateProductPayload,
  IProduct,
} from '@/features/products/types/product.types';

export const productFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(120, 'Title must be at most 120 characters'),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description must be at most 1000 characters'),
  category: z.string().trim().min(1, 'Please select a category'),
  brand: z
    .string()
    .trim()
    .max(80, 'Brand must be at most 80 characters')
    .optional(),
  price: z
    .number('Price must be a valid number')
    .gt(0, 'Price must be greater than 0')
    .max(1000000, 'Price seems too high'),
  discountPercentage: z
    .number('Discount must be a valid number')
    .min(0, 'Discount cannot be negative')
    .max(99, 'Discount cannot exceed 99%'),
  stock: z
    .number('Stock must be a valid number')
    .int('Stock must be a whole number')
    .min(0, 'Stock cannot be negative')
    .max(100000, 'Stock seems too high'),
  thumbnail: z
    .string()
    .trim()
    .min(1, 'Thumbnail URL is required')
    .url('Please enter a valid URL (e.g. https://...)'),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

export const DEFAULT_PRODUCT_THUMBNAIL =
  'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp';

export const mapProductToFormValues = (product?: IProduct): ProductFormValues => {
  if (!product) {
    return {
      title: '',
      description: '',
      category: '',
      brand: '',
      price: 0,
      discountPercentage: 0,
      stock: 10,
      thumbnail: DEFAULT_PRODUCT_THUMBNAIL,
    };
  }

  return {
    title: product.title,
    description: product.description,
    category: product.category,
    brand: product.brand ?? '',
    price: product.price,
    discountPercentage: product.discountPercentage,
    stock: product.stock,
    thumbnail: product.thumbnail,
  };
};

export const mapFormValuesToPayload = (
  values: ProductFormValues
): ICreateProductPayload => {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category.trim(),
    brand: values.brand?.trim() || undefined,
    price: Number(values.price.toFixed(2)),
    discountPercentage: Number(values.discountPercentage.toFixed(2)),
    stock: Math.trunc(values.stock),
    thumbnail: values.thumbnail.trim(),
    images: [values.thumbnail.trim()],
  };
};
