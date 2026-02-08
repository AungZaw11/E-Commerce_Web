import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  LogOut,
  Settings } from
'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleLogout = () => {
    logout();
    navigate('/auth');
  };
  return (
    <nav className="sticky top-0 z-40 w-full bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Desktop Nav */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-slate-900">
                Tech<span className="text-amber-500">Store</span>
              </span>
            </Link>
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              <Link
                to="/"
                className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium">

                Home
              </Link>
              <Link
                to="/?category=phones"
                className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium">

                Phones
              </Link>
              <Link
                to="/?category=laptops"
                className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium">

                Laptops
              </Link>
              <Link
                to="/?category=gadgets"
                className="text-slate-600 hover:text-slate-900 px-3 py-2 text-sm font-medium">

                Gadgets
              </Link>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 items-center justify-center px-8">
            <div className="w-full max-w-lg relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-amber-500 focus:border-amber-500 sm:text-sm transition-colors"
                placeholder="Search products..." />

            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-slate-600 hover:text-amber-500 transition-colors">

              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 &&
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-amber-500 rounded-full">
                  {totalItems}
                </span>
              }
            </Link>

            {isAuthenticated ?
            <div className="relative group">
                <button className="flex items-center space-x-2 text-slate-600 hover:text-slate-900">
                  <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden">
                    {user?.avatar ?
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-full w-full object-cover" /> :


                  <User className="h-full w-full p-1" />
                  }
                  </div>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 hidden group-hover:block">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-sm font-medium text-slate-900">
                      {user?.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {user?.email}
                    </p>
                  </div>
                  <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">

                    My Profile
                  </Link>
                  {user?.role === 'admin' &&
                <Link
                  to="/admin"
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">

                      Admin Dashboard
                    </Link>
                }
                  <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-slate-50">

                    Sign out
                  </button>
                </div>
              </div> :

            <Link to="/auth">
                <Button variant="primary" size="sm">
                  Sign In
                </Button>
              </Link>
            }

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-600 hover:text-slate-900">

                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen &&
      <div className="md:hidden bg-white border-t border-slate-100">
          <div className="pt-2 pb-3 space-y-1 px-4">
            <Link
            to="/"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md">

              Home
            </Link>
            <Link
            to="/?category=phones"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md">

              Phones
            </Link>
            <Link
            to="/?category=laptops"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md">

              Laptops
            </Link>
            <Link
            to="/?category=gadgets"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md">

              Gadgets
            </Link>
            {isAuthenticated &&
          <>
                <div className="border-t border-slate-100 my-2"></div>
                <Link
              to="/profile"
              className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md">

                  My Profile
                </Link>
              </>
          }
          </div>
        </div>
      }
    </nav>);

}