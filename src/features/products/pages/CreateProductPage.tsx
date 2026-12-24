import { useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import ProductForm from '@/features/products/components/form/ProductForm';
import { useCreateProduct } from '@/features/products/hooks/useCreateProduct';
import {
  mapFormValuesToPayload,
  mapProductToFormValues,
  type ProductFormValues,
} from '@/features/products/schemas/productForm.schema';
import { resolveProductsBackPath } from '@/features/products/utils/productQueryParams';

const CreateProductPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const createProduct = useCreateProduct();

  const handleSubmit = (values: ProductFormValues) => {
    if (createProduct.isPending) return;

    const payload = mapFormValuesToPayload(values);
    createProduct.mutate(payload, {
      onSuccess: (createdProduct) => {
        navigate(`/products/${createdProduct.id}`, {
          state: { from: backToProducts },
        });
      },
    });
  };

  const handleCancel = () => {
    navigate(backToProducts);
  };

  const defaultValues = useMemo(() => mapProductToFormValues(), []);
  const backToProducts = resolveProductsBackPath(location.state);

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
        <span className="font-medium text-gray-900 dark:text-gray-100">
          Add Product
        </span>
      </nav>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Add New Product
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Create a new product entry in the ShopSphere catalog.
        </p>
      </div>

      <ProductForm
        mode="create"
        defaultValues={defaultValues}
        isSubmitting={createProduct.isPending}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </section>
  );
};

export default CreateProductPage;
