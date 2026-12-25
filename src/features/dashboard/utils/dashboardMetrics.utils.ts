import type { IProduct } from '@/features/products/types/product.types';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';

export interface CategoryDistributionPoint {
  slug: string;
  category: string;
  count: number;
  averagePrice: number;
}

export interface PriceBucketPoint {
  bucket: string;
  count: number;
}

export interface DashboardMetrics {
  totalProducts: number;
  categoryCount: number;
  averagePrice: number;
  averageRating: number;
  lowStockCount: number;
  outOfStockCount: number;
  topCategories: CategoryDistributionPoint[];
  priceDistribution: PriceBucketPoint[];
  topRatedProducts: IProduct[];
  lowStockProducts: IProduct[];
}

export const LOW_STOCK_THRESHOLD = 10;

const PRICE_BUCKETS: Array<{ label: string; min: number; max: number }> = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $199', min: 50, max: 200 },
  { label: '$200 - $499', min: 200, max: 500 },
  { label: '$500+', min: 500, max: Number.POSITIVE_INFINITY },
];

export const computeDashboardMetrics = (
  products: IProduct[],
  totalCount?: number
): DashboardMetrics => {
  const count = products.length;
  const totalProducts = totalCount ?? count;

  if (count === 0) {
    return {
      totalProducts,
      categoryCount: 0,
      averagePrice: 0,
      averageRating: 0,
      lowStockCount: 0,
      outOfStockCount: 0,
      topCategories: [],
      priceDistribution: PRICE_BUCKETS.map((b) => ({
        bucket: b.label,
        count: 0,
      })),
      topRatedProducts: [],
      lowStockProducts: [],
    };
  }

  let priceSum = 0;
  let ratingSum = 0;
  let lowStockCount = 0;
  let outOfStockCount = 0;

  const categoryMap = new Map<string, { count: number; priceSum: number }>();
  const priceCounts = PRICE_BUCKETS.map(() => 0);

  for (const product of products) {
    priceSum += product.price;
    ratingSum += product.rating;

    if (product.stock <= 0) {
      outOfStockCount += 1;
    } else if (product.stock <= LOW_STOCK_THRESHOLD) {
      lowStockCount += 1;
    }

    const existing = categoryMap.get(product.category);
    if (existing) {
      existing.count += 1;
      existing.priceSum += product.price;
    } else {
      categoryMap.set(product.category, { count: 1, priceSum: product.price });
    }

    const bucketIndex = PRICE_BUCKETS.findIndex(
      (b) => product.price >= b.min && product.price < b.max
    );
    if (bucketIndex >= 0) {
      priceCounts[bucketIndex] += 1;
    }
  }

  const topCategories: CategoryDistributionPoint[] = Array.from(
    categoryMap.entries()
  )
    .map(([slug, stats]) => ({
      slug,
      category: formatCategoryLabel(slug),
      count: stats.count,
      averagePrice: Number((stats.priceSum / stats.count).toFixed(2)),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const priceDistribution: PriceBucketPoint[] = PRICE_BUCKETS.map(
    (bucket, index) => ({
      bucket: bucket.label,
      count: priceCounts[index],
    })
  );

  const topRatedProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  const lowStockProducts = products
    .filter((product) => product.stock <= LOW_STOCK_THRESHOLD)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5);

  return {
    totalProducts,
    categoryCount: categoryMap.size,
    averagePrice: priceSum / count,
    averageRating: ratingSum / count,
    lowStockCount,
    outOfStockCount,
    topCategories,
    priceDistribution,
    topRatedProducts,
    lowStockProducts,
  };
};
