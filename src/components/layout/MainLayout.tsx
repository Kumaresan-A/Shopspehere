import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import { useUIStore } from "../../store/ui.store";
import Header from "./Header";
import Sidebar from "./Sidebar";

const MainLayout = () => {
  const theme = useUIStore((state) => state.theme);
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const setIsSidebarOpen = useUIStore((state) => state.setIsSidebarOpen);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      <div className="relative flex">
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-10 bg-black/40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <Sidebar />

        <main className="min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
