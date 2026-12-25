import { memo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type MetricAccent = 'blue' | 'emerald' | 'amber' | 'rose';

interface MetricCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: ReactNode;
  accent?: MetricAccent;
  to?: string;
}

const ACCENT_CLASSES: Record<MetricAccent, string> = {
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400',
  emerald:
    'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400',
};

const MetricCard = memo((props: MetricCardProps) => {
  const { label, value, subtext, icon, accent = 'blue', to } = props;

  const content = (
    <div className="flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {label}
          </p>
          <p className="mt-2 truncate text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {value}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${ACCENT_CLASSES[accent]}`}
          aria-hidden="true"
        >
          {icon}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
        <span className="truncate">{subtext}</span>
        {to && (
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        {content}
      </Link>
    );
  }

  return content;
});

MetricCard.displayName = 'MetricCard';

export default MetricCard;
