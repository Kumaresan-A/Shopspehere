import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Package,
  ShoppingCart,
  Star,
} from 'lucide-react';

import { useAddToCart } from '@/features/cart/hooks/useAddToCart';
import { useProduct } from '@/features/products/hooks/useProduct';
import { useProducts } from '@/features/products/hooks/useProducts';
import {
  formatCategoryLabel,
  resolveProductsBackPath,
} from '@/features/products/utils/productQueryParams';
import { ProductErrorState } from '@/features/products/components/ProductStates';
import ProductList from '@/features/products/components/list/ProductList';
import ProductDetailsSkeleton from './ProductDetailsSkeleton';

interface ProductDetailsCompProps {
  productId: number;
  variant?: 'page' | 'drawer';
  onSelectRelatedProduct?: (productId: number) => void;
  onCategoryNavigate?: () => void;
}

const DRAWER_RELATED_GRID_CLASS_NAME = 'grid grid-cols-1 gap-4 sm:grid-cols-2';

const ProductDetailsComp = (props: ProductDetailsCompProps) => {
  const {
    productId,
    variant = 'page',
    onSelectRelatedProduct,
    onCategoryNavigate,
  } = props;

  const location = useLocation();
  const { data: product, isPending, isError, error, refetch } = useProduct(productId);
  const addToCart = useAddToCart();
  const { data: relatedData } = useProducts(
    { category: product?.category, limit: 5, page: 1 },
    Boolean(product?.category)
  );

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
  };

  const isDrawer = variant === 'drawer';
  const backToProducts = resolveProductsBackPath(location.state);

  if (isPending) {
    return <ProductDetailsSkeleton variant={variant} />;
  }

  if (isError || !product) {
    return <ProductErrorState message={error?.message} onRetry={() => refetch()} />;
  }

  const galleryImages = Array.from(
    new Set([product.thumbnail, ...(product.images ?? [])].filter(Boolean))
  );
  const activeImage =
    selectedImage && galleryImages.includes(selectedImage)
      ? selectedImage
      : galleryImages[0];

  const relatedProducts = (relatedData?.products ?? [])
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <div className={isDrawer ? 'space-y-6' : 'space-y-8'}>
      {!isDrawer && (
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"
        >
          <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <Link
            to={backToProducts}
            state={{ restoreScroll: true }}
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            Products
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="truncate font-medium text-gray-900 dark:text-gray-100">
            {product.title}
          </span>
        </nav>
      )}

      <div
        className={
          isDrawer
            ? 'space-y-5'
            : 'grid grid-cols-1 gap-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 lg:grid-cols-2'
        }
      >
        <div className="space-y-3">
          <div
            className={`flex items-center justify-center overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 ${
              isDrawer ? 'aspect-[4/3] max-h-64 p-4' : 'aspect-square p-6'
            }`}
          >
            <img
              src={activeImage}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {galleryImages.map((imgUrl, index) => {
                const isSelected = imgUrl === activeImage;
                return (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    aria-label={`View image ${index + 1} of ${product.title}`}
                    className={`overflow-hidden rounded-lg border-2 bg-gray-100 p-1 transition-colors dark:bg-gray-800 ${
                      isDrawer ? 'h-14 w-14' : 'h-16 w-16'
                    } ${
                      isSelected
                        ? 'border-blue-600 dark:border-blue-400'
                        : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              onClick={onCategoryNavigate}
              className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
            >
              {formatCategoryLabel(product.category)}
            </Link>
            {product.brand && (
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Brand: {product.brand}
              </span>
            )}
          </div>

          <h1
            className={
              isDrawer
                ? 'text-xl font-bold tracking-tight text-gray-900 dark:text-white'
                : 'text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl'
            }
          >
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>

            <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
              <Package className="h-4 w-4" aria-hidden="true" />
              {product.availabilityStatus ??
                (product.stock > 0 ? `${product.stock} in stock` : 'Out of stock')}
              {product.stock > 0 && product.availabilityStatus ? ` (${product.stock})` : ''}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span
              className={
                isDrawer
                  ? 'text-2xl font-bold text-gray-900 dark:text-white'
                  : 'text-3xl font-bold text-gray-900 dark:text-white'
              }
            >
              ${product.price.toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-950/60 dark:text-green-300">
                Save {Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">
            {product.description}
          </p>

          <div className={isDrawer ? 'mt-6' : 'mt-8 flex flex-wrap items-center gap-3'}>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${
                isDrawer ? 'w-full' : ''
              }`}
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </button>

            {!isDrawer && (
              <Link
                to={backToProducts}
                state={{ restoreScroll: true }}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Products
              </Link>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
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
              to={`/products?category=${encodeURIComponent(product.category)}`}
              onClick={onCategoryNavigate}
              className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View all in {formatCategoryLabel(product.category)}
            </Link>
          </div>
          <ProductList
            products={relatedProducts}
            onSelectProduct={isDrawer ? onSelectRelatedProduct : undefined}
            gridClassName={isDrawer ? DRAWER_RELATED_GRID_CLASS_NAME : undefined}
          />
        </section>
      )}
    </div>
  );
};

export default ProductDetailsComp;
