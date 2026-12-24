import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { useAddToCart } from '@/features/cart/hooks/useAddToCart';
import {
  selectCartItemQuantity,
  useCartStore,
} from '@/features/cart/store/cart.store';
import { ProductErrorState } from '@/features/products/components/ProductStates';
import { useDeleteProduct } from '@/features/products/hooks/useDeleteProduct';
import { useProduct } from '@/features/products/hooks/useProduct';
import { useProducts } from '@/features/products/hooks/useProducts';
import { resolveProductsBackPath } from '@/features/products/utils/productQueryParams';
import { useToggleWishlist } from '@/features/wishlist/hooks/useToggleWishlist';
import {
  selectIsInWishlist,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';
import ProductDetailsSkeleton from './ProductDetailsSkeleton';
import ProductImageGallery from './ProductImageGallery';
import ProductInfoPanel from './ProductInfoPanel';
import RelatedProductsSection from './RelatedProductsSection';

interface ProductDetailsCompProps {
  productId: number;
  variant?: 'page' | 'drawer';
  onSelectRelatedProduct?: (productId: number) => void;
  onCategoryNavigate?: () => void;
  onProductDeleted?: () => void;
}

const ProductDetailsComp = (props: ProductDetailsCompProps) => {
  const {
    productId,
    variant = 'page',
    onSelectRelatedProduct,
    onCategoryNavigate,
    onProductDeleted,
  } = props;

  const location = useLocation();
  const navigate = useNavigate();
  const { data: product, isPending, isError, error, refetch } = useProduct(productId);
  const deleteProduct = useDeleteProduct();
  const addToCart = useAddToCart();
  const toggleWishlist = useToggleWishlist();
  const isWishlisted = useWishlistStore(selectIsInWishlist(productId));
  const cartQuantity = useCartStore(selectCartItemQuantity(productId));
  const { data: relatedData } = useProducts(
    { category: product?.category, limit: 5, page: 1 },
    Boolean(product?.category)
  );

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    toggleWishlist(product);
  };

  const handleOpenDeleteDialog = () => {
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (deleteProduct.isPending) return;
    setIsDeleteDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!product || deleteProduct.isPending) return;

    deleteProduct.mutate(
      { id: product.id, title: product.title },
      {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
          if (onProductDeleted) {
            onProductDeleted();
            return;
          }
          navigate(backToProducts, { replace: true });
        },
        onError: () => {
          setIsDeleteDialogOpen(false);
        },
      }
    );
  };

  const isDrawer = variant === 'drawer';
  const backToProducts = resolveProductsBackPath(location.state);

  if (isPending) {
    return <ProductDetailsSkeleton variant={variant} />;
  }

  if (isError || !product) {
    return <ProductErrorState message={error?.message} onRetry={() => refetch()} />;
  }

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
        <ProductImageGallery
          title={product.title}
          thumbnail={product.thumbnail}
          images={product.images}
          isDrawer={isDrawer}
        />

        <ProductInfoPanel
          product={product}
          isDrawer={isDrawer}
          backToProducts={backToProducts}
          cartQuantity={cartQuantity}
          isWishlisted={isWishlisted}
          isDeleting={deleteProduct.isPending}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onDeleteClick={handleOpenDeleteDialog}
          onCategoryNavigate={onCategoryNavigate}
        />
      </div>

      <RelatedProductsSection
        category={product.category}
        products={relatedProducts}
        isDrawer={isDrawer}
        onSelectRelatedProduct={onSelectRelatedProduct}
        onCategoryNavigate={onCategoryNavigate}
      />

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete product?"
        description={`Are you sure you want to delete "${product.title}"? This will also remove it from your cart and wishlist.`}
        confirmLabel={deleteProduct.isPending ? 'Deleting...' : 'Delete'}
        cancelLabel="Cancel"
        variant="danger"
        isLoading={deleteProduct.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={handleCloseDeleteDialog}
      />
    </div>
  );
};

export default ProductDetailsComp;
