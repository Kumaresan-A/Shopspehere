import { memo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { PriceBucketPoint } from '@/features/dashboard/utils/dashboardMetrics.utils';
import { selectTheme, useUIStore } from '@/store/ui.store';

interface PriceDistributionChartProps {
  data: PriceBucketPoint[];
}

const LIGHT_BUCKET_COLORS = ['#10b981', '#2563eb', '#8b5cf6', '#f59e0b'];
const DARK_BUCKET_COLORS = ['#34d399', '#60a5fa', '#a78bfa', '#fbbf24'];

const PriceDistributionChart = memo((props: PriceDistributionChartProps) => {
  const { data } = props;

  const theme = useUIStore(selectTheme);

  const isDark = theme === 'dark';
  const colors = isDark ? DARK_BUCKET_COLORS : LIGHT_BUCKET_COLORS;
  const axisColor = isDark ? '#9ca3af' : '#4b5563';
  const gridColor = isDark ? '#1f2937' : '#e5e7eb';
  const tooltipBg = isDark ? '#111827' : '#ffffff';
  const tooltipBorder = isDark ? '#374151' : '#e5e7eb';
  const tooltipText = isDark ? '#f3f4f6' : '#111827';

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Catalog Price Distribution
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Number of products across pricing tiers
        </p>
      </div>

      <div
        className="h-72 w-full min-w-0"
        role="img"
        aria-label="Bar chart showing catalog price distribution across pricing tiers"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={gridColor}
              vertical={false}
            />
            <XAxis
              dataKey="bucket"
              tick={{ fill: axisColor, fontSize: 12 }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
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
              radius={[6, 6, 0, 0]}
              maxBarSize={56}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.bucket}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

PriceDistributionChart.displayName = 'PriceDistributionChart';

export default PriceDistributionChart;
