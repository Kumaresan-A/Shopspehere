import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import EmptyState from '@/components/ui/EmptyState';

describe('EmptyState', () => {
    it('renders title and description', () => {
        render(<EmptyState title="No items" description="There are no items in your cart" />)

        expect(screen.getByRole('heading', { name: 'No items' })).toBeInTheDocument();
        expect(screen.getByText('There are no items in your cart')).toBeInTheDocument();
    });

    it('triggers the action button when clicked', async () => {
        const user = userEvent.setup();
        const onReset = vi.fn();

        render(
            <EmptyState
                title="No items"
                description="There are no items in your cart"
                action={
                    <button type='button' onClick={onReset}>Reset Filters</button>
                }
            />
        );

        await user.click(screen.getByRole('button', { name: 'Reset Filters' }));
        expect(onReset).toHaveBeenCalledTimes(1);
    });
});