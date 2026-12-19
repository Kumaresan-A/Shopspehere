import { Link } from 'react-router-dom';
import { Heart, Menu, Moon, ShoppingCart, Sun, User, X } from 'lucide-react';

import {
  selectCartItemCount,
  useCartStore,
} from '@/features/cart/store/cart.store';
import {
  selectWishlistCount,
  useWishlistStore,
} from '@/features/wishlist/store/wishlist.store';
import {
  selectIsSidebarOpen,
  selectTheme,
  useUIStore,
} from '@/store/ui.store';

const formatBadgeCount = (count: number): string => {
  return count > 99 ? '99+' : String(count);
}

const Header = () => {
  const cartCount = useCartStore(selectCartItemCount);
  const wishlistCount = useWishlistStore(selectWishlistCount);
  const theme = useUIStore(selectTheme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const isSidebarOpen = useUIStore(selectIsSidebarOpen);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-700 dark:bg-gray-900 md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 md:hidden"
          aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isSidebarOpen}
          onClick={toggleSidebar}
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <Link
          to="/"
          className="text-xl font-bold text-blue-600 dark:text-blue-400"
        >
          ShopSphere
        </Link>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          aria-label={
            theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
          }
          onClick={toggleTheme}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <Link
          to="/wishlist"
          aria-label={`Wishlist (${wishlistCount} ${wishlistCount === 1 ? 'item' : 'items'})`}
          className="relative rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <Heart size={20} aria-hidden="true" />
          {wishlistCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold leading-none text-white">
              {formatBadgeCount(wishlistCount)}
            </span>
          )}
        </Link>

        <Link
          to="/cart"
          aria-label={`Shopping cart (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
          className="relative rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <ShoppingCart size={20} aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-semibold leading-none text-white">
              {formatBadgeCount(cartCount)}
            </span>
          )}
        </Link>

        <button
          type="button"
          className="rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          aria-label="Profile"
        >
          <User size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
