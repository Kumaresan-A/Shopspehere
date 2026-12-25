import { useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  DollarSign,
  Package,
  Plus,
  RefreshCw,
  Star,
} from 'lucide-react';

import ErrorBoundary from '@/components/common/ErrorBoundary';
import ErrorState from '@/components/ui/ErrorState';
import { formatCurrency } from '@/features/cart/utils/cart.utils';
import CategoryDistributionChart from '@/features/dashboard/components/CategoryDistributionChart';
import DashboardSkeleton from '@/features/dashboard/components/DashboardSkeleton';
import MetricCard from '@/features/dashboard/components/MetricCard';
import PriceDistributionChart from '@/features/dashboard/components/PriceDistributionChart';
import ProductHighlightsList from '@/features/dashboard/components/ProductHighlightsList';
import StoreActivityPanel from '@/features/dashboard/components/StoreActivityPanel';
import { useDashboardAnalytics } from '@/features/dashboard/hooks/useDashboardAnalytics';
import {
  computeDashboardMetrics,
  LOW_STOCK_THRESHOLD,
} from '@/features/dashboard/utils/dashboardMetrics.utils';

const DashboardPage = () => {
  const { data, isPending, isFetching, isError, error, refetch } =
    useDashboardAnalytics();

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const metrics = useMemo(
    () => computeDashboardMetrics(data?.products ?? [], data?.total),
    [data]
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Real-time catalog analytics, inventory health, and store activity
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {isFetching && !isPending ? 'Refreshing...' : 'Refresh'}
          </button>

          <Link
            to="/products/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Product
          </Link>
        </div>
      </div>

      {isPending ? (
        <DashboardSkeleton />
      ) : isError ? (
        <ErrorState
          title="Failed to load dashboard analytics"
          message={
            error?.message ||
            'Unable to fetch catalog metrics right now. Please try again.'
          }
          onRetry={handleRefresh}
        />
      ) : (
        <div
          className={
            isFetching ? 'space-y-6 opacity-80 transition-opacity' : 'space-y-6'
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Total Products"
              value={metrics.totalProducts.toLocaleString()}
              subtext={`Across ${metrics.categoryCount} categories`}
              icon={<Package className="h-5 w-5" />}
              accent="blue"
              to="/products"
            />

            <MetricCard
              label="Average Price"
              value={formatCurrency(metrics.averagePrice)}
              subtext="Catalog mean unit price"
              icon={<DollarSign className="h-5 w-5" />}
              accent="emerald"
              to="/products?sort=price-asc"
            />

            <MetricCard
              label="Average Rating"
              value={`${metrics.averageRating.toFixed(2)} / 5`}
              subtext="Customer satisfaction score"
              icon={<Star className="h-5 w-5" />}
              accent="amber"
              to="/products?sort=rating-desc"
            />

            <MetricCard
              label="Inventory Alerts"
              value={String(metrics.lowStockCount + metrics.outOfStockCount)}
              subtext={`${metrics.outOfStockCount} out of stock · ${metrics.lowStockCount} <= ${LOW_STOCK_THRESHOLD} units`}
              icon={<AlertTriangle className="h-5 w-5" />}
              accent="rose"
              to="/products"
            />
          </div>

          <StoreActivityPanel />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ErrorBoundary
              title="Category chart unavailable"
              description="Unable to render category distribution chart."
            >
              <CategoryDistributionChart data={metrics.topCategories} />
            </ErrorBoundary>

            <ErrorBoundary
              title="Price chart unavailable"
              description="Unable to render price distribution chart."
            >
              <PriceDistributionChart data={metrics.priceDistribution} />
            </ErrorBoundary>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ProductHighlightsList
              title="Top Rated Products"
              subtitle="Highest customer-rated items in the catalog"
              products={metrics.topRatedProducts}
              variant="rating"
              emptyMessage="No rated products available."
            />

            <ProductHighlightsList
              title="Low Stock Watchlist"
              subtitle={`Products with ${LOW_STOCK_THRESHOLD} or fewer units remaining`}
              products={metrics.lowStockProducts}
              variant="stock"
              emptyMessage="All catalog products are well stocked."
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default DashboardPage;
