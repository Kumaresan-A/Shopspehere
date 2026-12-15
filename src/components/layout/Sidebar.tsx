import { NavLink } from "react-router-dom";
import {
  Heart,
  LayoutDashboard,
  Package,
  ShoppingCart,
} from "lucide-react";

import { useUIStore } from "../../store/ui.store";

const navigations = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    label: "Products",
    icon: Package,
    path: "/products",
  },
  {
    label: "Cart",
    icon: ShoppingCart,
    path: "/cart",
  },
  {
    label: "Wishlist",
    icon: Heart,
    path: "/wishlist",
  },
];

const Sidebar = () => {
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const setIsSidebarOpen = useUIStore((state) => state.setIsSidebarOpen);

  const closeOnMobile = () => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <aside
      className={`sticky top-16 z-20 h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 ${
        isSidebarOpen ? "block" : "hidden"
      } md:block`}
    >
      <nav className="space-y-1 p-3">
        {navigations.map((navigation) => (
          <NavLink
            key={navigation.path}
            to={navigation.path}
            end={navigation.path === "/"}
            onClick={closeOnMobile}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-50 font-semibold text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              }`
            }
          >
            <navigation.icon size={20} />
            <span>{navigation.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
