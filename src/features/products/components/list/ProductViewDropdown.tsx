import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Infinity as InfinityIcon,
  LayoutGrid,
} from 'lucide-react';

import type {
  ProductDetailDisplayMode,
  ProductViewMode,
} from '@/features/products/types/product.types';
import {
  DETAIL_MODE_OPTIONS,
  VIEW_OPTIONS,
} from '@/features/products/utils/productQueryParams';

interface ProductViewDropdownProps {
  view: ProductViewMode;
  onChange: (view: ProductViewMode) => void;
  detailMode: ProductDetailDisplayMode;
  onDetailModeChange: (mode: ProductDetailDisplayMode) => void;
}

const ProductViewDropdown = (props: ProductViewDropdownProps) => {
  const { view, onChange, detailMode, onDetailModeChange } = props;

  const containerRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const handleSelectView = (nextView: ProductViewMode) => {
    onChange(nextView);
    setIsOpen(false);
  };

  const handleSelectDetailMode = (nextMode: ProductDetailDisplayMode) => {
    onDetailModeChange(nextMode);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Change product view and details display options"
        className="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 dark:hover:bg-gray-800 lg:w-auto"
      >
        <span className="inline-flex items-center gap-1.5">
          {view === 'infinite' ? (
            <InfinityIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" aria-hidden="true" />
          ) : (
            <LayoutGrid className="h-4 w-4 text-gray-500 dark:text-gray-400" aria-hidden="true" />
          )}
          View
        </span>
        <ChevronDown
          className={`h-4 w-4 text-gray-500 transition-transform dark:text-gray-400 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="View options"
          className="absolute right-0 z-20 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-gray-700 dark:bg-gray-900"
        >
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Catalog view
          </div>
          {VIEW_OPTIONS.map((option) => {
            const isSelected = option.value === view;
            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => handleSelectView(option.value)}
                className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">{option.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {option.description}
                  </div>
                </div>
                {isSelected && (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                )}
              </button>
            );
          })}

          <div
            role="separator"
            className="my-1.5 border-t border-gray-200 dark:border-gray-800"
          />

          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Product details
          </div>
          {DETAIL_MODE_OPTIONS.map((option) => {
            const isSelected = option.value === detailMode;
            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => handleSelectDetailMode(option.value)}
                className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">{option.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {option.description}
                  </div>
                </div>
                {isSelected && (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductViewDropdown;
