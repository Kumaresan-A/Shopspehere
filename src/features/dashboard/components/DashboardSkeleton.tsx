const KPI_PLACEHOLDERS = [1, 2, 3, 4];
const CHART_PLACEHOLDERS = [1, 2];

const DashboardSkeleton = () => {
  return (
    <div
      className="space-y-6"
      role="status"
      aria-label="Loading dashboard analytics"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_PLACEHOLDERS.map((item) => (
          <div
            key={item}
            className="h-32 animate-pulse rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="mt-4 h-7 w-20 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="mt-4 h-3 w-36 rounded bg-gray-100 dark:bg-gray-800/70" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CHART_PLACEHOLDERS.map((item) => (
          <div
            key={item}
            className="h-36 animate-pulse rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="h-3 w-28 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="mt-4 h-7 w-24 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="mt-4 h-3 w-44 rounded bg-gray-100 dark:bg-gray-800/70" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {CHART_PLACEHOLDERS.map((item) => (
          <div
            key={item}
            className="h-80 animate-pulse rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="h-4 w-48 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="mt-2 h-3 w-64 rounded bg-gray-100 dark:bg-gray-800/70" />
            <div className="mt-6 h-56 rounded-lg bg-gray-100 dark:bg-gray-800/60" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardSkeleton;
