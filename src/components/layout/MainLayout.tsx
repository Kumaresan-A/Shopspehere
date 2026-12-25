import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import ErrorBoundary from '@/components/common/ErrorBoundary';
import {
  selectIsSidebarOpen,
  selectTheme,
  useUIStore,
} from '@/store/ui.store';
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = () => {
  const location = useLocation();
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm font-semibold focus:text-white focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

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

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 p-4 focus:outline-none md:p-6"
        >
          <ErrorBoundary
            resetKeys={[location.pathname, location.search]}
            title="Unable to render this page"
            description="An error occurred while displaying this page. You can retry or navigate to another section."
          >
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
