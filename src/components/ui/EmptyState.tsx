import type { ReactNode } from 'react';
import { PackageOpen } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
}

const EmptyState = (props: EmptyStateProps) => {
  const { title, description, icon, action, compact = false } = props;

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white text-center dark:border-gray-700 dark:bg-gray-900 ${
        compact ? 'px-4 py-10' : 'px-6 py-16'
      }`}
    >
      <div className="mb-3 text-gray-400" aria-hidden="true">
        {icon ?? <PackageOpen className="h-12 w-12" />}
      </div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <p className="mt-1 max-w-md text-sm text-gray-600 dark:text-gray-400">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
