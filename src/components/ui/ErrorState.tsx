import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
  compact?: boolean;
}

const DEFAULT_TITLE = 'Something went wrong';
const DEFAULT_MESSAGE =
  'We could not load this data right now. Please try again.';

const ErrorState = (props: ErrorStateProps) => {
  const {
    title = DEFAULT_TITLE,
    message = DEFAULT_MESSAGE,
    retryLabel = 'Try again',
    onRetry,
    compact = false,
  } = props;

  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50/50 text-center dark:border-red-900/60 dark:bg-red-950/20 ${
        compact ? 'px-4 py-8' : 'px-6 py-14'
      }`}
    >
      <AlertCircle className="mb-3 h-10 w-10 text-red-500" aria-hidden="true" />
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <p className="mt-1 max-w-md text-sm text-gray-600 dark:text-gray-400">
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          {retryLabel}
        </button>
      )}
    </div>
  );
};

export default ErrorState;
