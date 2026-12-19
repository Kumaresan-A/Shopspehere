import { Link } from "react-router-dom";
import { Heart, Menu, Moon, ShoppingCart, Sun, User, X } from "lucide-react";

import { selectCartItemCount, useCartStore } from "@/features/cart/store/cart.store";
import { selectWishlistCount, useWishlistStore } from "@/features/wishlist/store/wishlist.store";
import { useUIStore } from "@/store/ui.store";

export default function Header() {
  const cartCount = useCartStore(selectCartItemCount);
  const wishlistCount = useWishlistStore(selectWishlistCount);
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const setIsSidebarOpen = useUIStore((state) => state.setIsSidebarOpen);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-700 dark:bg-gray-900 md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 md:hidden"
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <Link to="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
          ShopSphere
        </Link>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button
          type="button"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          onClick={toggleTheme}
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <Link
          to="/wishlist"
          className="flex items-center gap-2 text-gray-700 dark:text-gray-200"
        >
          <Heart size={20} />
          <span>{wishlistCount}</span>
        </Link>

        <Link
          to="/cart"
          className="flex items-center gap-2 text-gray-700 dark:text-gray-200"
        >
          <ShoppingCart size={20} />
          <span>{cartCount}</span>
        </Link>

        <button
          type="button"
          className="rounded-full p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          aria-label="Profile"
        >
          <User size={20} />
        </button>
      </div>
    </header>
  );
}
