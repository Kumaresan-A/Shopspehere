
import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";

import { useCartStore } from "../../features/cart/store/cart.store";
import { useWishlistStore } from "../../features/cart/store/whishlist.store";

export default function Header() {
  const cartCount = useCartStore((state) =>
    state.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  const wishlistCount = useWishlistStore(
    (state) => state.items.length
  );

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <Link to="/" className="text-xl font-bold text-blue-600">
        ShopSphere
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/wishlist" className="flex items-center gap-2">
          <Heart size={20} />
          <span>{wishlistCount}</span>
        </Link>

        <Link to="/cart" className="flex items-center gap-2">
          <ShoppingCart size={20} />
          <span>{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}
