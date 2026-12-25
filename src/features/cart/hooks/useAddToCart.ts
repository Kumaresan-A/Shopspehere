import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import type { IProduct } from '@/features/products/types/product.types';
import { useCartStore } from '@/features/cart/store/cart.store';

export const useAddToCart = () => {
  const addItem = useCartStore((state) => state.addItem);
  const navigate = useNavigate();

  return useCallback(
    (product: IProduct, quantity = 1) => {
      if (product.stock <= 0) {
        toast.error(`"${product.title}" is currently out of stock`);
        return false;
      }

      const existing = useCartStore
        .getState()
        .items.find((item) => item.id === product.id);
      const currentQty = existing?.quantity ?? 0;

      if (currentQty >= product.stock) {
        toast.warning(`Only ${product.stock} in stock for "${product.title}"`, {
          action: {
            label: 'View Cart',
            onClick: () => navigate('/cart'),
          },
        });
        return false;
      }

      addItem(product, quantity);
      toast.success(`Added "${product.title}" to cart`, {
        action: {
          label: 'View Cart',
          onClick: () => navigate('/cart'),
        },
      });
      return true;
    },
    [addItem, navigate]
  );
}
