interface ProductDetailsSkeletonProps {
  variant?: 'page' | 'drawer';
}

const ProductDetailsSkeleton = (props: ProductDetailsSkeletonProps) => {
  const { variant = 'page' } = props;

  const isDrawer = variant === 'drawer';

  return (
    <div
      className="animate-pulse space-y-6"
      aria-label="Loading product details"
      aria-busy="true"
    >
      {!isDrawer && <div className="h-4 w-64 rounded bg-gray-200 dark:bg-gray-800" />}

      <div
        className={
          isDrawer
            ? 'space-y-5'
            : 'grid grid-cols-1 gap-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 lg:grid-cols-2'
        }
      >
        <div className="space-y-3">
          <div
            className={
              isDrawer
                ? 'aspect-[4/3] rounded-xl bg-gray-200 dark:bg-gray-800'
                : 'aspect-square rounded-xl bg-gray-200 dark:bg-gray-800'
            }
          />
          <div className="flex gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-14 w-14 rounded-lg bg-gray-200 dark:bg-gray-800"
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-7 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-6 w-32 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-800" />
          </div>
          <div
            className={
              isDrawer
                ? 'h-11 w-full rounded-lg bg-gray-200 dark:bg-gray-800'
                : 'h-11 w-44 rounded-lg bg-gray-200 dark:bg-gray-800'
            }
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;
