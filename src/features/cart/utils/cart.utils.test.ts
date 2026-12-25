import { describe, expect, it } from 'vitest';

import { formatCurrency, getCartItemCount, getCartSubtotal, normalizeQuantity } from './cart.utils';

describe('cart.utils', () => {
    describe('normalizeQuantity', () => {
        it('returns 0 for non-finite or non-positive values', () => {
            expect(normalizeQuantity(0, 10)).toBe(0);
            expect(normalizeQuantity(-3, 10)).toBe(0);
            expect(normalizeQuantity(Number.NaN, 10)).toBe(0);
        });

        it('floors decimals and caps at maxStock', () => {
            expect(normalizeQuantity(2.9, 10)).toBe(2);
            expect(normalizeQuantity(15, 5)).toBe(5);
        });
    });

    describe('totals and formatting', () => {
        it('calculates subtotal and total item count', () => {
          const items = [
            { id: 1, title: 'Phone', price: 500, thumbnail: '', quantity: 2 },
            { id: 2, title: 'Case', price: 25, thumbnail: '', quantity: 3 },
          ];
          expect(getCartSubtotal(items)).toBe(1075);
          expect(getCartItemCount(items)).toBe(5);
          expect(formatCurrency(1075)).toBe('$1,075.00');
        });
      });
})