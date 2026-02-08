import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Truck, Shield } from 'lucide-react';
import { mockProducts } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { ImageGallery } from '../../components/products/ImageGallery';
import { useCart } from '../../context/CartContext';
export function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = mockProducts.find((p) => p.id === id);
  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-900">Product not found</h2>
        <Link to="/">
          <Button variant="primary" className="mt-4">
            Back to Home
          </Button>
        </Link>
      </div>);

  }
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left: Gallery */}
      <div>
        <ImageGallery images={product.images} alt={product.name} />
      </div>

      {/* Right: Info */}
      <div className="flex flex-col">
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">
              {product.category}
            </span>
            {product.stock < 10 &&
            <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full">
                Only {product.stock} left
              </span>
            }
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            {product.name}
          </h1>
          <p className="text-3xl font-bold text-slate-900 mb-6">
            ${product.price}
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            {product.description}
          </p>
        </div>

        <div className="space-y-6 border-t border-slate-200 pt-6">
          <Button
            size="lg"
            variant="secondary"
            fullWidth
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}>

            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </Button>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center text-slate-600">
              <Truck className="h-5 w-5 mr-2 text-slate-400" />
              Free shipping over $500
            </div>
            <div className="flex items-center text-slate-600">
              <Shield className="h-5 w-5 mr-2 text-slate-400" />2 year warranty
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Technical Specifications
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4">
            {Object.entries(product.specs).map(([key, value]) =>
            <div key={key} className="border-b border-slate-100 pb-2">
                <dt className="text-sm font-medium text-slate-500">{key}</dt>
                <dd className="text-sm font-medium text-slate-900 mt-1">
                  {value}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>);

}