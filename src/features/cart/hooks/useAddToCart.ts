import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import type { IProduct } from '../../products/types/product.types';
import { useCartStore } from '../store/cart.store';

export function useAddToCart() {
  const addItem = useCartStore((state) => state.addItem);
  const navigate = useNavigate();

  return (product: IProduct) => {
    addItem(product);
    toast.success(`Added "${product.title}" to cart`, {
      action: {
        label: 'View Cart',
        onClick: () => navigate('/cart'),
      },
    });
  };
}
