import { memo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { CategoryDistributionPoint } from '@/features/dashboard/utils/dashboardMetrics.utils';
import { selectTheme, useUIStore } from '@/store/ui.store';

interface CategoryDistributionChartProps {
  data: CategoryDistributionPoint[];
}

const CategoryDistributionChart = memo(
  (props: CategoryDistributionChartProps) => {
    const { data } = props;

    const theme = useUIStore(selectTheme);

    const isDark = theme === 'dark';
    const axisColor = isDark ? '#9ca3af' : '#4b5563';
    const gridColor = isDark ? '#1f2937' : '#e5e7eb';
    const barColor = isDark ? '#60a5fa' : '#2563eb';
    const tooltipBg = isDark ? '#111827' : '#ffffff';
    const tooltipBorder = isDark ? '#374151' : '#e5e7eb';
    const tooltipText = isDark ? '#f3f4f6' : '#111827';

    return (
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Top Categories by Product Count
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Distribution of the largest product categories in the catalog
          </p>
        </div>

        <div
          className="h-72 w-full min-w-0"
          role="img"
          aria-label="Bar chart showing top categories by product count"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={gridColor}
                horizontal={false}
              />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fill: axisColor, fontSize: 12 }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="category"
                width={110}
                tick={{ fill: axisColor, fontSize: 12 }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <Tooltip
                cursor={{
                  fill: isDark
                    ? 'rgba(59, 130, 246, 0.12)'
                    : 'rgba(37, 99, 235, 0.08)',
                }}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '0.75rem',
                  color: tooltipText,
                  fontSize: '0.75rem',
                }}
                itemStyle={{ color: tooltipText }}
                labelStyle={{ color: tooltipText, fontWeight: 600 }}
              />
              <Bar
                dataKey="count"
                name="Products"
                fill={barColor}
                radius={[0, 6, 6, 0]}
                maxBarSize={24}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }
);

CategoryDistributionChart.displayName = 'CategoryDistributionChart';

export default CategoryDistributionChart;
