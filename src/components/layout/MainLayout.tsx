import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import {
  selectIsSidebarOpen,
  selectTheme,
  useUIStore,
} from '@/store/ui.store';
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = () => {
  const theme = useUIStore(selectTheme);
  const isSidebarOpen = useUIStore(selectIsSidebarOpen);
  const closeSidebar = useUIStore((state) => state.closeSidebar);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    if (!isSidebarOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSidebar();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeSidebar, isSidebarOpen]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      <div className="relative flex">
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-10 bg-black/40 md:hidden"
            onClick={closeSidebar}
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
