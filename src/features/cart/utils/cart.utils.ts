import type { ICartItem } from '@/features/cart/store/cart.store';

export const MAX_UNBOUNDED_QUANTITY = 999;

export const normalizeQuantity = (quantity: number, maxStock?: number): number => {
  if (!Number.isFinite(quantity)) {
    return 0;
  }

  const floored = Math.floor(quantity);
  if (floored <= 0) {
    return 0;
  }

  const upperBound =
    typeof maxStock === 'number' && Number.isFinite(maxStock) && maxStock > 0
      ? Math.floor(maxStock)
      : MAX_UNBOUNDED_QUANTITY;

  return Math.min(floored, upperBound);
};

export const getCartItemSubtotal = (
  item: Pick<ICartItem, 'price' | 'quantity'>
): number => {
  return item.price * item.quantity;
};

export const getCartSubtotal = (items: ICartItem[]): number => {
  return items.reduce((total, item) => total + getCartItemSubtotal(item), 0);
};

export const getCartItemCount = (items: ICartItem[]): number => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};
