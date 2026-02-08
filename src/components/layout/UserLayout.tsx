import React from 'react';
import { Navbar } from './Navbar';
interface UserLayoutProps {
  children: React.ReactNode;
}
export function UserLayout({ children }: UserLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-slate-900">
                Tech<span className="text-amber-500">Store</span>
              </span>
              <p className="mt-4 text-slate-500 max-w-xs">
                Premium technology products for professionals and enthusiasts.
                Quality guaranteed.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">
                Shop
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-base text-slate-500 hover:text-slate-900">

                    New Arrivals
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-base text-slate-500 hover:text-slate-900">

                    Best Sellers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-base text-slate-500 hover:text-slate-900">

                    Deals
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">
                Support
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a
                    href="#"
                    className="text-base text-slate-500 hover:text-slate-900">

                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-base text-slate-500 hover:text-slate-900">

                    Shipping & Returns
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-base text-slate-500 hover:text-slate-900">

                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-200 pt-8">
            <p className="text-base text-slate-400 text-center">
              &copy; 2023 TechStore Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>);

}