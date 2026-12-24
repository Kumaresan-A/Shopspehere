import { useMemo } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import ProductDetailsSkeleton from '@/features/products/components/details/ProductDetailsSkeleton';
import ProductForm from '@/features/products/components/form/ProductForm';
import { ProductErrorState } from '@/features/products/components/ProductStates';
import { useProduct } from '@/features/products/hooks/useProduct';
import { useUpdateProduct } from '@/features/products/hooks/useUpdateProduct';
import {
  mapFormValuesToPayload,
  mapProductToFormValues,
  type ProductFormValues,
} from '@/features/products/schemas/productForm.schema';
import { resolveProductsBackPath } from '@/features/products/utils/productQueryParams';

const EditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const updateProduct = useUpdateProduct();

  const numericId = Number(id);
  const isValidId = Boolean(id) && Number.isInteger(numericId) && numericId > 0;

  const {
    data: product,
    isPending,
    isError,
    error,
    refetch,
  } = useProduct(isValidId ? numericId : -1);

  const handleSubmit = (values: ProductFormValues) => {
    if (!product || updateProduct.isPending) return;

    const data = mapFormValuesToPayload(values);
    updateProduct.mutate(
      { id: product.id, data },
      {
        onSuccess: () => {
          navigate(`/products/${product.id}`, {
            state: location.state,
          });
        },
      }
    );
  };

  const handleCancel = () => {
    if (isValidId) {
      navigate(`/products/${numericId}`, { state: location.state });
      return;
    }
    navigate(backToProducts);
  };

  const defaultValues = useMemo(
    () => mapProductToFormValues(product),
    [product]
  );

  const backToProducts = resolveProductsBackPath(location.state);

  if (!isValidId) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Product not found
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          The product ID in the URL is invalid.
        </p>
        <Link
          to={backToProducts}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  if (isPending) {
    return <ProductDetailsSkeleton variant="page" />;
  }

  if (isError || !product) {
    return (
      <ProductErrorState message={error?.message} onRetry={() => refetch()} />
    );
  }

  return (
    <section className="space-y-6">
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
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          Products
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <Link
          to={`/products/${product.id}`}
          state={location.state}
          className="max-w-48 truncate hover:text-blue-600 dark:hover:text-blue-400"
        >
          {product.title}
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span className="font-medium text-gray-900 dark:text-gray-100">
          Edit
        </span>
      </nav>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Edit Product
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Update details for &ldquo;{product.title}&rdquo;.
        </p>
      </div>

      <ProductForm
        key={product.id}
        mode="edit"
        defaultValues={defaultValues}
        isSubmitting={updateProduct.isPending}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </section>
  );
};

export default EditProductPage;
