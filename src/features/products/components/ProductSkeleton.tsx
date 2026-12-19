interface ProductSkeletonProps {
  count?: number;
}

const ProductSkeleton = ({ count = 8 }: ProductSkeletonProps) => {
  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="Loading products"
      aria-busy="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex animate-pulse flex-col overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
        >
          <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-800" />
          <div className="flex flex-1 flex-col gap-2.5 p-4">
            <div className="flex justify-between">
              <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-3 w-10 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
            <div className="h-5 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-full rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-3.5 w-5/6 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
              <div className="h-6 w-16 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-9 w-20 rounded-lg bg-gray-200 dark:bg-gray-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;
