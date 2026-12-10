import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Heart,
} from "lucide-react";

const navigations = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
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
    }
]

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r bg-white">
         <nav className="space-y-2">
            {navigations.map((navigation) => (
                <NavLink 
                    key={navigation.path} 
                    to={navigation.path} 
                    end={navigation.path === "/"} 
                    className={({ isActive }) => isActive ? `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                        isActive
                            ? "bg-blue-50 font-semibold text-blue-600"
                            : "text-gray-600 hover:bg-gray-100"
                    }` : ""}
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