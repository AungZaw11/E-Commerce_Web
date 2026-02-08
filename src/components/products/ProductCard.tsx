import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useCart } from '../../context/CartContext';
interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  return (
    <Card
      noPadding
      className="group h-full flex flex-col hover:shadow-md transition-shadow duration-300">

      <Link
        to={`/products/${product.id}`}
        className="relative aspect-square overflow-hidden bg-slate-100">

        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />

        {product.stock < 10 && product.stock > 0 &&
        <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
            Low Stock
          </span>
        }
        {product.stock === 0 &&
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Out of Stock
          </span>
        }
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 mb-1">
            <Link
              to={`/products/${product.id}`}
              className="hover:text-amber-600 transition-colors">

              {product.name}
            </Link>
          </h3>
          <p className="text-sm text-slate-500 line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
          <span className="text-xl font-bold text-slate-900">
            ${product.price}
          </span>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="rounded-full">

            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </Card>);

}