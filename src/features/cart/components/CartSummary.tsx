import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Trash2 } from 'lucide-react';

import { formatCurrency } from '@/features/cart/utils/cart.utils';

interface CartSummaryProps {
  itemCount: number;
  uniqueCount: number;
  subtotal: number;
  onCheckout: () => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 100;
const FLAT_SHIPPING_FEE = 9.99;

const CartSummary = (props: CartSummaryProps) => {
  const { itemCount, uniqueCount, subtotal, onCheckout, onClearCart } = props;

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = qualifiesForFreeShipping ? 0 : FLAT_SHIPPING_FEE;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white">
        Order Summary
      </h2>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
          <dt>
            Items ({itemCount} {itemCount === 1 ? 'unit' : 'units'} across{' '}
            {uniqueCount} {uniqueCount === 1 ? 'product' : 'products'})
          </dt>
          <dd className="font-medium text-gray-900 dark:text-gray-100">
            {formatCurrency(subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
          <dt>Estimated Shipping</dt>
          <dd className="font-medium text-gray-900 dark:text-gray-100">
            {qualifiesForFreeShipping ? (
              <span className="text-green-600 dark:text-green-400">Free</span>
            ) : (
              formatCurrency(shippingCost)
            )}
          </dd>
        </div>

        {!qualifiesForFreeShipping && (
          <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
            Add {formatCurrency(remainingForFreeShipping)} more to unlock free
            shipping.
          </p>
        )}

        <div className="flex items-center justify-between border-t border-gray-200 pt-3 text-base font-bold text-gray-900 dark:border-gray-800 dark:text-white">
          <dt>Total</dt>
          <dd>{formatCurrency(total)}</dd>
        </div>
      </dl>

      <div className="mt-6 space-y-2.5">
        <button
          type="button"
          onClick={onCheckout}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <CreditCard className="h-4 w-4" aria-hidden="true" />
          Proceed to Checkout
        </button>

        <button
          type="button"
          onClick={onClearCart}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Clear Cart
        </button>

        <Link
          to="/products"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Continue Shopping
        </Link>
      </div>
    </aside>
  );
};

export default CartSummary;
