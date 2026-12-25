import {
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
} from 'react';
import { X } from 'lucide-react';

import { useFocusTrap } from '@/hooks/useFocusTrap';

type ModalSize = 'sm' | 'md' | 'lg';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  titleId?: string;
  descriptionId?: string;
  size?: ModalSize;
  closeDisabled?: boolean;
  showCloseButton?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-xl',
};

const Modal = (props: ModalProps) => {
  const {
    isOpen,
    onClose,
    title,
    description,
    titleId: providedTitleId,
    descriptionId: providedDescriptionId,
    size = 'md',
    closeDisabled = false,
    showCloseButton = true,
    initialFocusRef,
    children,
  } = props;

  const generatedTitleId = useId();
  const generatedDescriptionId = useId();

  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    isActive: isOpen,
    containerRef: dialogRef,
    initialFocusRef,
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !closeDisabled) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeDisabled, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const titleId = providedTitleId ?? (title ? generatedTitleId : undefined);
  const descriptionId =
    providedDescriptionId ?? (description ? generatedDescriptionId : undefined);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        aria-hidden="true"
        onClick={() => {
          if (!closeDisabled) {
            onClose();
          }
        }}
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`relative z-10 w-full rounded-xl border border-gray-200 bg-white p-6 shadow-xl focus:outline-none dark:border-gray-800 dark:bg-gray-900 ${SIZE_CLASSES[size]}`}
      >
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            disabled={closeDisabled}
            aria-label="Close dialog"
            className="absolute right-4 top-4 rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-gray-800 dark:hover:text-gray-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {(title || description) && (
          <div className="mb-4 pr-6">
            {title && (
              <h2
                id={titleId}
                className="text-base font-semibold text-gray-900 dark:text-white"
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                id={descriptionId}
                className="mt-1.5 text-sm text-gray-600 dark:text-gray-400"
              >
                {description}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </div>
  );
};

export default Modal;
