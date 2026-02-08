import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  LogOut,
  Settings } from
'lucide-react';
import { useAuth } from '../../context/AuthContext';
interface AdminLayoutProps {
  children: React.ReactNode;
}
export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const navigation = [
  {
    name: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard
  },
  {
    name: 'Products',
    href: '/admin/products',
    icon: Package
  },
  {
    name: 'Orders',
    href: '/admin/orders',
    icon: ShoppingBag
  },
  {
    name: 'Users',
    href: '/admin/users',
    icon: Users
  }];

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col fixed inset-y-0 bg-slate-900 text-white">
        <div className="flex items-center h-16 flex-shrink-0 px-4 bg-slate-950">
          <span className="text-xl font-bold">
            Tech<span className="text-amber-500">Admin</span>
          </span>
        </div>
        <div className="flex-1 flex flex-col overflow-y-auto">
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors
                    ${isActive ? 'bg-amber-500 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
                  `}>

                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />

                  {item.name}
                </Link>);

            })}
          </nav>
          <div className="p-4 border-t border-slate-800">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center">
                <span className="text-xs font-bold">
                  {user?.name?.charAt(0)}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <p className="text-xs text-slate-400">Admin</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-2 py-2 text-sm font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-white transition-colors">

              <LogOut className="mr-3 h-5 w-5 text-slate-400" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:pl-64 flex-1 flex flex-col">
        <main className="flex-1 py-6 px-4 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>);

}