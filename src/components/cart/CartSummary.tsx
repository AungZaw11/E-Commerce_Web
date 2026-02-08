import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
interface CartSummaryProps {
  isCheckout?: boolean;
}
export function CartSummary({ isCheckout = false }: CartSummaryProps) {
  const { totalPrice, totalItems } = useCart();
  const shipping = totalPrice > 500 ? 0 : 15;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;
  return (
    <Card className="bg-slate-50 border-slate-200">
      <h2 className="text-lg font-medium text-slate-900 mb-4">Order Summary</h2>
      <dl className="space-y-4">
        <div className="flex items-center justify-between">
          <dt className="text-sm text-slate-600">
            Subtotal ({totalItems} items)
          </dt>
          <dd className="text-sm font-medium text-slate-900">
            ${totalPrice.toFixed(2)}
          </dd>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <dt className="text-sm text-slate-600">Shipping estimate</dt>
          <dd className="text-sm font-medium text-slate-900">
            {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
          </dd>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <dt className="text-sm text-slate-600">Tax estimate</dt>
          <dd className="text-sm font-medium text-slate-900">
            ${tax.toFixed(2)}
          </dd>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <dt className="text-base font-bold text-slate-900">Order total</dt>
          <dd className="text-base font-bold text-slate-900">
            ${total.toFixed(2)}
          </dd>
        </div>
      </dl>

      {!isCheckout &&
      <div className="mt-6">
          <Link to="/checkout">
            <Button fullWidth size="lg" variant="secondary">
              Checkout
            </Button>
          </Link>
        </div>
      }
    </Card>);

}