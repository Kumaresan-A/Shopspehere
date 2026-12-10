import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface IUIStore {
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
    toggleTheme: () => void;
    isSidebarOpen: boolean;
    setIsSidebarOpen: (isSidebarOpen: boolean) => void;
}

export const useUIStore = create<IUIStore>()(
    persist((set) => ({
        theme: 'light',
        setTheme: (theme: 'light' | 'dark') => set({ theme }),
        toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
        isSidebarOpen: false,
        setIsSidebarOpen: (isSidebarOpen: boolean) => set({ isSidebarOpen }),
    }), 
    { 
        name: 'ui', 
        partialize: (state) => ({ theme: state.theme }),
    }),
);