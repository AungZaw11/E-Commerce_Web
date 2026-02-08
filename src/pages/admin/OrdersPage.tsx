import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { DataTable } from '../../components/admin/DataTable';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Select';
import { mockOrders } from '../../data/mockData';
import { Order } from '../../types';
export function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState(mockOrders);
  const columns = [
  {
    header: 'Order ID',
    accessor: 'id',
    className: 'font-medium'
  },
  {
    header: 'Date',
    accessor: (order: Order) => new Date(order.date).toLocaleDateString()
  },
  {
    header: 'Customer',
    accessor: (order: Order) => `User #${order.userId}`
  },
  {
    header: 'Total',
    accessor: (order: Order) => `$${order.total}`
  },
  {
    header: 'Status',
    accessor: (order: Order) => <StatusBadge status={order.status} />
  }];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Orders</h1>

      <DataTable
        data={orders}
        columns={columns}
        searchable
        actions={(order) =>
        <button
          className="p-1 text-slate-400 hover:text-amber-500 transition-colors"
          onClick={() => setSelectedOrder(order)}>

            <Eye className="h-4 w-4" />
          </button>
        } />


      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details - ${selectedOrder?.id}`}
        maxWidth="lg">

        {selectedOrder &&
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-slate-500 mb-1">
                  Shipping Address
                </h3>
                <p className="text-sm text-slate-900">
                  {selectedOrder.shippingAddress.street}
                  <br />
                  {selectedOrder.shippingAddress.city},{' '}
                  {selectedOrder.shippingAddress.state}{' '}
                  {selectedOrder.shippingAddress.zip}
                  <br />
                  {selectedOrder.shippingAddress.country}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-slate-500 mb-1">
                  Update Status
                </h3>
                <Select
                options={[
                {
                  value: 'pending',
                  label: 'Pending'
                },
                {
                  value: 'processing',
                  label: 'Processing'
                },
                {
                  value: 'shipped',
                  label: 'Shipped'
                },
                {
                  value: 'delivered',
                  label: 'Delivered'
                },
                {
                  value: 'cancelled',
                  label: 'Cancelled'
                }]
                }
                defaultValue={selectedOrder.status} />

              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-500 mb-3">
                Order Items
              </h3>
              <div className="border rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">
                        Item
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-medium text-slate-500 uppercase">
                        Qty
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-medium text-slate-500 uppercase">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {selectedOrder.items.map((item, i) =>
                  <tr key={i}>
                        <td className="px-4 py-2 text-sm text-slate-900">
                          {item.name}
                        </td>
                        <td className="px-4 py-2 text-sm text-slate-900 text-right">
                          {item.quantity}
                        </td>
                        <td className="px-4 py-2 text-sm text-slate-900 text-right">
                          ${item.price * item.quantity}
                        </td>
                      </tr>
                  )}
                  </tbody>
                  <tfoot className="bg-slate-50">
                    <tr>
                      <td
                      colSpan={2}
                      className="px-4 py-2 text-sm font-bold text-slate-900 text-right">

                        Total
                      </td>
                      <td className="px-4 py-2 text-sm font-bold text-slate-900 text-right">
                        ${selectedOrder.total}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button
              onClick={() => setSelectedOrder(null)}
              variant="secondary">

                Close
              </Button>
            </div>
          </div>
        }
      </Modal>
    </div>);

}