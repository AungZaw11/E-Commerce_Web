import React from 'react';
import { DollarSign, ShoppingBag, Users, AlertTriangle } from 'lucide-react';
import { StatCard } from '../../components/admin/StatCard';
import { mockOrders, mockProducts, mockUsers } from '../../data/mockData';
import { Card } from '../../components/ui/Card';
import { StatusBadge } from '../../components/admin/StatusBadge';
export function DashboardPage() {
  const totalSales = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = mockOrders.length;
  const totalUsers = mockUsers.length;
  const lowStock = mockProducts.filter((p) => p.stock < 10).length;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Sales"
          value={`$${totalSales.toLocaleString()}`}
          icon={DollarSign}
          trend={{
            value: 12,
            label: 'vs last month',
            isPositive: true
          }} />

        <StatCard
          title="Total Orders"
          value={totalOrders}
          icon={ShoppingBag}
          trend={{
            value: 8,
            label: 'vs last month',
            isPositive: true
          }} />

        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          trend={{
            value: 2,
            label: 'vs last month',
            isPositive: false
          }} />

        <StatCard
          title="Low Stock Items"
          value={lowStock}
          icon={AlertTriangle} />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs font-medium text-slate-500 uppercase">
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockOrders.map((order) =>
                <tr key={order.id}>
                    <td className="py-3 text-sm font-medium text-slate-900">
                      {order.id}
                    </td>
                    <td className="py-3 text-sm text-slate-500">
                      User #{order.userId}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-3 text-sm font-medium text-slate-900 text-right">
                      ${order.total}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Low Stock Alert
            </h2>
          </div>
          <div className="space-y-4">
            {mockProducts.
            filter((p) => p.stock < 15).
            map((product) =>
            <div
              key={product.id}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">

                  <div className="flex items-center">
                    <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-10 w-10 rounded-md object-cover mr-3" />

                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {product.category}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                  className={`text-sm font-bold ${product.stock < 5 ? 'text-red-600' : 'text-amber-600'}`}>

                      {product.stock} left
                    </p>
                  </div>
                </div>
            )}
          </div>
        </Card>
      </div>
    </div>);

}