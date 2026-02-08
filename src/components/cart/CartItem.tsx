import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';
interface CartItemProps {
  item: CartItemType;
}
export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  return (
    <div className="flex py-6 border-b border-slate-100 last:border-0">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-slate-200">
        <img
          src={item.images[0]}
          alt={item.name}
          className="h-full w-full object-cover object-center" />

      </div>

      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium text-slate-900">
            <h3>{item.name}</h3>
            <p className="ml-4">${item.price * item.quantity}</p>
          </div>
          <p className="mt-1 text-sm text-slate-500">{item.category}</p>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-slate-200 rounded-lg">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-1 hover:bg-slate-100 rounded-l-lg text-slate-600"
              aria-label="Decrease quantity">

              <Minus className="h-4 w-4" />
            </button>
            <span className="px-2 font-medium text-slate-900 min-w-[1.5rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-1 hover:bg-slate-100 rounded-r-lg text-slate-600"
              aria-label="Increase quantity">

              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            className="font-medium text-red-600 hover:text-red-500 flex items-center">

            <Trash2 className="h-4 w-4 mr-1" />
            Remove
          </button>
        </div>
      </div>
    </div>);

}