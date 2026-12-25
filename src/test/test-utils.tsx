import type { ReactElement, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter } from 'react-router-dom';

interface WrapperOptions extends Omit<RenderOptions, 'wrapper'> {
    initialEntries?: string[];
}

export const createTestQueryClient = () => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
            mutations: {
                retry: false,
            },
        },
    });
}

export const renderWithProviders = (ui: ReactElement, options: WrapperOptions = {}) => {
    const { initialEntries = ['/'], ...renderOptions } = options;
    const queryClient = createTestQueryClient();

    const Wrapper = ({ children }: { children: ReactNode}) => (
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
        </QueryClientProvider>
    )

    return {
        queryClient,
        ...render(ui, { wrapper: Wrapper, ...renderOptions })
    }
}