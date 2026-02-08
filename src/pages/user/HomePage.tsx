import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Clock } from 'lucide-react';
import { ProductGrid } from '../../components/products/ProductGrid';
import { mockProducts } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
export function HomePage() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const filteredProducts = category ?
  mockProducts.filter((p) => p.category === category) :
  mockProducts;
  const featuredProducts = mockProducts.filter((p) => p.featured);
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      {!category &&
      <section className="relative rounded-2xl overflow-hidden bg-slate-900 text-white">
          <div className="absolute inset-0">
            <img
            src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=2000"
            alt="Hero background"
            className="w-full h-full object-cover opacity-20" />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
          </div>
          <div className="relative z-10 max-w-2xl px-8 py-24 sm:px-12 lg:px-16">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              Next Gen Tech <br />
              <span className="text-amber-500">For Professionals</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg">
              Upgrade your workflow with our curated selection of premium
              gadgets, high-performance laptops, and essential accessories.
            </p>
            <div className="flex gap-4">
              <Link to="/?category=laptops">
                <Button size="lg" variant="secondary">
                  Shop Laptops
                </Button>
              </Link>
              <Link to="/?category=gadgets">
                <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white hover:bg-white/10 hover:text-white">

                  Explore Gadgets
                </Button>
              </Link>
            </div>
          </div>
        </section>
      }

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
        {
          icon: Truck,
          title: 'Free Shipping',
          desc: 'On all orders over $500'
        },
        {
          icon: Shield,
          title: 'Secure Payment',
          desc: '100% secure transactions'
        },
        {
          icon: Clock,
          title: 'Fast Delivery',
          desc: '2-3 business days'
        }].
        map((feature, i) =>
        <div
          key={i}
          className="flex items-start p-6 bg-white rounded-xl border border-slate-100 shadow-sm">

            <div className="p-3 bg-amber-50 rounded-lg mr-4">
              <feature.icon className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{feature.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{feature.desc}</p>
            </div>
          </div>
        )}
      </section>

      {/* Categories */}
      {!category &&
      <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Shop by Category
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
          {
            name: 'Phones',
            img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800',
            slug: 'phones'
          },
          {
            name: 'Laptops',
            img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=800',
            slug: 'laptops'
          },
          {
            name: 'Gadgets',
            img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
            slug: 'gadgets'
          },
          {
            name: 'Accessories',
            img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800',
            slug: 'accessories'
          }].
          map((cat) =>
          <Link
            key={cat.name}
            to={`/?category=${cat.slug}`}
            className="group relative rounded-xl overflow-hidden aspect-[4/3]">

                <img
              src={cat.img}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xl font-bold text-white">
                      {cat.name}
                    </span>
                    <ArrowRight className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all" />
                  </div>
                </div>
              </Link>
          )}
          </div>
        </section>
      }

      {/* Product Grid */}
      <section>
        <ProductGrid
          products={filteredProducts}
          title={
          category ?
          `${category.charAt(0).toUpperCase() + category.slice(1)}` :
          'Featured Products'
          } />

      </section>
    </div>);

}