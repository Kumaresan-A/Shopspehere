import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';

const WishlistEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-500 dark:bg-rose-950/60 dark:text-rose-400">
        <Heart className="h-7 w-7" aria-hidden="true" />
      </div>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        Your wishlist is empty
      </h2>
      <p className="mt-2 max-w-md text-sm text-gray-600 dark:text-gray-400">
        Save products you love to keep track of them and move them to your cart
        whenever you are ready.
      </p>

      <Link
        to="/products"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Explore Products
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
};

export default WishlistEmptyState;
