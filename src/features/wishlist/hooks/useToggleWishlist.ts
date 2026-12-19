import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import type { IProduct } from '@/features/products/types/product.types';
import { useWishlistStore } from '@/features/wishlist/store/wishlist.store';

export const useToggleWishlist = () => {
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const navigate = useNavigate();

  return useCallback(
    (product: IProduct) => {
      const wasInWishlist = useWishlistStore
        .getState()
        .items.some((item) => item.id === product.id);

      toggleItem(product);

      if (wasInWishlist) {
        toast.info(`Removed "${product.title}" from wishlist`);
        return false;
      }

      toast.success(`Added "${product.title}" to wishlist`, {
        action: {
          label: 'View Wishlist',
          onClick: () => navigate('/wishlist'),
        },
      });
      return true;
    },
    [navigate, toggleItem]
  );
}
