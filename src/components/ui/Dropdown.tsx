import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

interface DropdownTriggerRenderProps {
  isOpen: boolean;
  toggle: () => void;
  menuId: string;
}

interface DropdownMenuRenderProps {
  close: () => void;
}

interface DropdownProps {
  renderTrigger: (props: DropdownTriggerRenderProps) => ReactNode;
  renderMenu: (props: DropdownMenuRenderProps) => ReactNode;
  menuLabel: string;
  align?: 'left' | 'right';
  menuClassName?: string;
  containerClassName?: string;
}

const MENU_ITEM_SELECTOR =
  '[role="menuitem"]:not([disabled]), [role="menuitemradio"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])';

const getMenuItems = (menu: HTMLElement | null): HTMLElement[] => {
  if (!menu) return [];
  return Array.from(menu.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR));
};

const Dropdown = (props: DropdownProps) => {
  const {
    renderTrigger,
    renderMenu,
    menuLabel,
    align = 'right',
    menuClassName = 'w-56',
    containerClassName = '',
  } = props;

  const menuId = useId();

  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerWrapperRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const focusTrigger = useCallback(() => {
    const triggerButton = triggerWrapperRef.current?.querySelector<HTMLElement>(
      'button, [tabindex]:not([tabindex="-1"])'
    );
    triggerButton?.focus();
  }, []);

  const handleMenuKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      const items = getMenuItems(menuRef.current);
      if (items.length === 0) return;

      const currentIndex = items.findIndex(
        (item) => item === document.activeElement
      );

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
        items[nextIndex].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        const prevIndex =
          currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        items[prevIndex].focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        items[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        close();
        focusTrigger();
      }
    },
    [close, focusTrigger]
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        focusTrigger();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, focusTrigger]);

  const alignmentClass = align === 'left' ? 'left-0' : 'right-0';

  return (
    <div ref={containerRef} className={`relative ${containerClassName}`}>
      <div ref={triggerWrapperRef}>
        {renderTrigger({ isOpen, toggle, menuId })}
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={menuLabel}
          onKeyDown={handleMenuKeyDown}
          className={`absolute z-30 mt-2 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-gray-700 dark:bg-gray-900 ${alignmentClass} ${menuClassName}`}
        >
          {renderMenu({ close })}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
