import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartItem } from '../../components/cart/CartItem';
import { CartSummary } from '../../components/cart/CartSummary';
import { Button } from '../../components/ui/Button';
export function CartPage() {
  const { items, totalItems } = useCart();
  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-100 mb-6">
          <ShoppingBag className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Your cart is empty
        </h2>
        <p className="text-slate-500 mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/">
          <Button variant="primary">Start Shopping</Button>
        </Link>
      </div>);

  }
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">
        Shopping Cart ({totalItems})
      </h1>

      <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6">
              {items.map((item) =>
              <CartItem key={item.id} item={item} />
              )}
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/"
              className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900">

              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 mt-8 lg:mt-0">
          <CartSummary />
        </div>
      </div>
    </div>);

}