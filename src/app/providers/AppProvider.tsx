import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';

import { selectTheme, useUIStore } from '@/store/ui.store';
import { QueryProvider } from './QueryProvider';

interface AppProviderProps {
  children: ReactNode;
}

const AppProvider = (props: AppProviderProps) => {
  const { children } = props;

  const theme = useUIStore(selectTheme);

  return (
    <QueryProvider>
      <BrowserRouter>
        {children}
        <Toaster theme={theme} richColors position="top-right" />
      </BrowserRouter>
    </QueryProvider>
  );
};

export default AppProvider;
