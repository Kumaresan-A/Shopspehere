import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';

import ProductDetailsComp from '@/features/products/components/details/ProductDetailsComp';
import { resolveProductsBackPath } from '@/features/products/utils/productQueryParams';

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const numericId = Number(id);
  const backToProducts = resolveProductsBackPath(location.state);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [numericId]);

  if (!id || !Number.isInteger(numericId) || numericId <= 0) {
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
          state={{ restoreScroll: true }}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return <ProductDetailsComp key={numericId} productId={numericId} />;
};

export default ProductDetailsPage;
