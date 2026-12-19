import { Link } from 'react-router-dom';

import ProductList from '@/features/products/components/list/ProductList';
import type { IProduct } from '@/features/products/types/product.types';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';

interface RelatedProductsSectionProps {
  category: string;
  products: IProduct[];
  isDrawer?: boolean;
  onSelectRelatedProduct?: (productId: number) => void;
  onCategoryNavigate?: () => void;
}

const DRAWER_RELATED_GRID_CLASS_NAME = 'grid grid-cols-1 gap-4 sm:grid-cols-2';

const RelatedProductsSection = (props: RelatedProductsSectionProps) => {
  const {
    category,
    products,
    isDrawer = false,
    onSelectRelatedProduct,
    onCategoryNavigate,
  } = props;

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4 border-t border-gray-200 pt-6 dark:border-gray-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          className={
            isDrawer
              ? 'text-lg font-bold text-gray-900 dark:text-white'
              : 'text-xl font-bold text-gray-900 dark:text-white'
          }
        >
          Related Products
        </h2>
        <Link
          to={`/products?category=${encodeURIComponent(category)}`}
          onClick={onCategoryNavigate}
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          View all in {formatCategoryLabel(category)}
        </Link>
      </div>

      <ProductList
        products={products}
        onSelectProduct={isDrawer ? onSelectRelatedProduct : undefined}
        gridClassName={isDrawer ? DRAWER_RELATED_GRID_CLASS_NAME : undefined}
      />
    </section>
  );
};

export default RelatedProductsSection;
