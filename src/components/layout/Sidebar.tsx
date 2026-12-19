import { NavLink } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  LayoutDashboard,
  Package,
  ShoppingCart,
} from 'lucide-react';

import {
  selectCartItemCount,
  useCartStore,
} from '@/features/cart/store/cart.store';
import {
  selectWishlistCount,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';
import {
  selectIsSidebarCollapsed,
  selectIsSidebarOpen,
  useUIStore,
} from '@/store/ui.store';

const NAVIGATIONS = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    label: 'Products',
    icon: Package,
    path: '/products',
  },
  {
    label: 'Cart',
    icon: ShoppingCart,
    path: '/cart',
    badgeKey: 'cart' as const,
  },
  {
    label: 'Wishlist',
    icon: Heart,
    path: '/wishlist',
    badgeKey: 'wishlist' as const,
  },
];

const Sidebar = () => {
  const isSidebarOpen = useUIStore(selectIsSidebarOpen);
  const closeSidebar = useUIStore((state) => state.closeSidebar);
  const isSidebarCollapsed = useUIStore(selectIsSidebarCollapsed);
  const toggleSidebarCollapsed = useUIStore(
    (state) => state.toggleSidebarCollapsed
  );
  const cartCount = useCartStore(selectCartItemCount);
  const wishlistCount = useWishlistStore(selectWishlistCount);

  const handleCloseOnMobile = () => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      closeSidebar();
    }
  };

  const getBadgeCount = (badgeKey?: 'cart' | 'wishlist') => {
    if (badgeKey === 'cart') return cartCount;
    if (badgeKey === 'wishlist') return wishlistCount;
    return 0;
  };

  return (
    <aside
      className={`fixed bottom-0 left-0 top-16 z-20 flex flex-col border-r border-gray-200 bg-white transition-all duration-200 dark:border-gray-700 dark:bg-gray-900 md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:shrink-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } ${isSidebarCollapsed ? 'w-64 md:w-20' : 'w-64'}`}
    >
      <nav aria-label="Main navigation" className="flex-1 space-y-1 p-3">
        {NAVIGATIONS.map((navigation) => {
          const badgeCount = getBadgeCount(navigation.badgeKey);

          return (
            <NavLink
              key={navigation.path}
              to={navigation.path}
              end={navigation.path === '/'}
              title={isSidebarCollapsed ? navigation.label : undefined}
              onClick={handleCloseOnMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3.5 py-3 transition-colors ${
                  isSidebarCollapsed ? 'md:justify-center md:px-2' : ''
                } ${
                  isActive
                    ? 'bg-blue-50 font-semibold text-blue-600 dark:bg-blue-950 dark:text-blue-400'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                }`
              }
            >
              <navigation.icon size={20} className="shrink-0" aria-hidden="true" />
              <span
                className={`flex-1 truncate ${isSidebarCollapsed ? 'md:hidden' : ''}`}
              >
                {navigation.label}
              </span>
              {badgeCount > 0 && (
                <span
                  className={`rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-200 ${
                    isSidebarCollapsed ? 'md:hidden' : ''
                  }`}
                >
                  {badgeCount > 99 ? '99+' : badgeCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="hidden border-t border-gray-200 p-3 dark:border-gray-700 md:block">
        <button
          type="button"
          onClick={toggleSidebarCollapsed}
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 ${
            isSidebarCollapsed ? 'justify-center px-2' : 'justify-between'
          }`}
        >
          {!isSidebarCollapsed && <span>Collapse</span>}
          {isSidebarCollapsed ? (
            <ChevronRight size={18} aria-hidden="true" />
          ) : (
            <ChevronLeft size={18} aria-hidden="true" />
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
