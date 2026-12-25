import { memo } from 'react';

import type { IProduct } from '@/features/products/types/product.types';
import ProductCard from './ProductCard';

interface ProductListProps {
  products: IProduct[];
  onSelectProduct?: (productId: number) => void;
  selectedProductId?: number | null;
  gridClassName?: string;
}

const DEFAULT_GRID_CLASS_NAME =
  'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

const ProductList = memo((props: ProductListProps) => {
  const {
    products,
    onSelectProduct,
    selectedProductId = null,
    gridClassName = DEFAULT_GRID_CLASS_NAME,
  } = props;

  return (
    <div className={gridClassName}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelectProduct={onSelectProduct}
          isSelected={selectedProductId === product.id}
        />
      ))}
    </div>
  );
});

ProductList.displayName = 'ProductList';

export default ProductList;
