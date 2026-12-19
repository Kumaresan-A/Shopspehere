import {
  ProductEmptyState,
  ProductErrorState,
} from '@/features/products/components/ProductStates';
import type {
  IProduct,
  IProductResponse,
} from '@/features/products/types/product.types';
import ProductInfiniteScrollFooter from './ProductInfiniteScrollFooter';
import ProductList from './ProductList';
import ProductPagination from './ProductPagination';
import ProductSkeleton from './ProductSkeleton';

interface ProductCatalogContentProps {
  products: IProduct[];
  totalProducts: number;
  limit: number;
  page: number;
  paginatedData?: IProductResponse;
  isInfinite: boolean;
  isPending: boolean;
  isFetching: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  isError: boolean;
  errorMessage?: string;
  hasFilters: boolean;
  isDrawerOpen: boolean;
  selectedProductId: number | null;
  onSelectProduct?: (productId: number) => void;
  onRetry: () => void;
  onResetFilters: () => void;
  onLoadMore: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const SPLIT_VIEW_GRID_CLASS_NAME =
  'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3';

const ProductCatalogContent = (props: ProductCatalogContentProps) => {
  const {
    products,
    totalProducts,
    limit,
    page,
    paginatedData,
    isInfinite,
    isPending,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    isError,
    errorMessage,
    hasFilters,
    isDrawerOpen,
    selectedProductId,
    onSelectProduct,
    onRetry,
    onResetFilters,
    onLoadMore,
    onPageChange,
    onLimitChange,
  } = props;

  if (isPending) {
    return <ProductSkeleton count={limit} />;
  }

  if (isError) {
    return <ProductErrorState message={errorMessage} onRetry={onRetry} />;
  }

  if (products.length === 0) {
    return <ProductEmptyState hasFilters={hasFilters} onResetFilters={onResetFilters} />;
  }

  return (
    <div
      className={
        isFetching && !isFetchingNextPage
          ? 'space-y-6 opacity-75 transition-opacity'
          : 'space-y-6'
      }
    >
      <ProductList
        products={products}
        onSelectProduct={onSelectProduct}
        selectedProductId={isDrawerOpen ? selectedProductId : null}
        gridClassName={isDrawerOpen ? SPLIT_VIEW_GRID_CLASS_NAME : undefined}
      />

      {isInfinite ? (
        <ProductInfiniteScrollFooter
          loadedCount={products.length}
          totalProducts={totalProducts}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          onLoadMore={onLoadMore}
        />
      ) : (
        paginatedData && (
          <ProductPagination
            page={page}
            limit={limit}
            total={paginatedData.total}
            skip={paginatedData.skip}
            currentCount={paginatedData.products.length}
            onPageChange={onPageChange}
            onLimitChange={onLimitChange}
            isFetching={isFetching}
          />
        )
      )}
    </div>
  );
};

export default ProductCatalogContent;
