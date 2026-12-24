import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, X } from 'lucide-react';

import { saveProductScrollY } from '@/features/products/hooks/useProductScrollRestoration';
import {
  PRODUCTS_BASE_PATH,
  type ProductNavigationState,
} from '@/features/products/utils/productQueryParams';
import ProductDetailsComp from './ProductDetailsComp';

interface ProductDetailsDrawerProps {
  isOpen: boolean;
  productId: number | null;
  onClose: () => void;
  onSelectProduct: (productId: number) => void;
  fullPageBackPath: string;
}

const DESKTOP_SPLIT_MEDIA_QUERY = '(min-width: 1280px)';
const DRAWER_TRANSITION_MS = 300;

const ProductDetailsDrawer = (props: ProductDetailsDrawerProps) => {
  const { isOpen, productId, onClose, onSelectProduct, fullPageBackPath } = props;

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [renderedProductId, setRenderedProductId] = useState<number | null>(
    isOpen ? productId : null
  );
  const [isEntered, setIsEntered] = useState(false);

  if (isOpen && productId !== null && productId !== renderedProductId) {
    setRenderedProductId(productId);
  }

  useEffect(() => {
    if (isOpen && productId !== null) {
      let innerFrameId: number | null = null;
      const outerFrameId = window.requestAnimationFrame(() => {
        innerFrameId = window.requestAnimationFrame(() => {
          setIsEntered(true);
        });
      });

      return () => {
        window.cancelAnimationFrame(outerFrameId);
        if (innerFrameId !== null) {
          window.cancelAnimationFrame(innerFrameId);
        }
      };
    }

    if (renderedProductId === null) return;

    const timerId = window.setTimeout(() => {
      setRenderedProductId(null);
      setIsEntered(false);
    }, DRAWER_TRANSITION_MS);

    return () => window.clearTimeout(timerId);
  }, [isOpen, productId, renderedProductId]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia(DESKTOP_SPLIT_MEDIA_QUERY);
    const previousOverflow = document.body.style.overflow;

    const syncBodyScrollLock = () => {
      document.body.style.overflow = mediaQuery.matches ? previousOverflow : 'hidden';
    };

    syncBodyScrollLock();
    mediaQuery.addEventListener('change', syncBodyScrollLock);

    return () => {
      mediaQuery.removeEventListener('change', syncBodyScrollLock);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (renderedProductId === null) return;
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [renderedProductId]);

  const showOpenState = isOpen && isEntered;
  const linkState: ProductNavigationState | undefined =
    fullPageBackPath !== PRODUCTS_BASE_PATH ? { from: fullPageBackPath } : undefined;

  if (renderedProductId === null) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close product details backdrop"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[1px] transition-opacity duration-300 ease-out motion-reduce:transition-none xl:hidden ${
          showOpenState ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        role="complementary"
        aria-label="Product details drawer"
        aria-hidden={!showOpenState}
        className={`fixed inset-0 z-50 flex flex-col bg-white transition-all duration-300 ease-out motion-reduce:transition-none dark:bg-gray-900 sm:inset-y-0 sm:left-auto sm:right-0 sm:w-full sm:max-w-lg sm:border-l sm:border-gray-200 sm:shadow-2xl dark:sm:border-gray-800 xl:sticky xl:inset-auto xl:top-20 xl:z-auto xl:h-[calc(100vh-6rem)] xl:max-w-none xl:shrink-0 xl:overflow-hidden xl:rounded-xl xl:border xl:shadow-sm ${
          showOpenState
            ? 'translate-x-0 opacity-100 xl:ml-6 xl:w-110 xl:border-gray-200 dark:xl:border-gray-800 2xl:w-[500px]'
            : 'pointer-events-none translate-x-full opacity-0 xl:ml-0 xl:w-0 xl:translate-x-4 xl:border-transparent'
        }`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 px-4 py-3 dark:border-gray-800 sm:px-5">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Product Details
          </h2>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/products/${renderedProductId}`}
              state={linkState}
              onClick={() => saveProductScrollY(fullPageBackPath, window.scrollY)}
              title="Open full product page"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Full page
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details drawer"
              className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div ref={scrollContainerRef} className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          <ProductDetailsComp
            key={renderedProductId}
            productId={renderedProductId}
            variant="drawer"
            onSelectRelatedProduct={onSelectProduct}
            onCategoryNavigate={onClose}
            onProductDeleted={onClose}
          />
        </div>
      </aside>
    </>
  );
};

export default ProductDetailsDrawer;
