import React, { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { mockProducts } from '../../data/mockData';
import { Product } from '../../types';
export function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState(mockProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };
  const columns = [
  {
    header: 'Product',
    accessor: (product: Product) =>
    <div className="flex items-center">
          <img
        src={product.images[0]}
        alt=""
        className="h-10 w-10 rounded-md object-cover mr-3" />

          <div>
            <div className="font-medium text-slate-900">{product.name}</div>
            <div className="text-slate-500 text-xs">{product.category}</div>
          </div>
        </div>

  },
  {
    header: 'Price',
    accessor: (product: Product) => `$${product.price}`
  },
  {
    header: 'Stock',
    accessor: (product: Product) =>
    <span
      className={
      product.stock < 10 ? 'text-red-600 font-medium' : 'text-slate-600'
      }>

          {product.stock}
        </span>

  }];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Products</h1>
        <Button onClick={() => setIsModalOpen(true)} variant="secondary">
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      <DataTable
        data={products}
        columns={columns}
        searchable
        actions={(product) =>
        <div className="flex justify-end space-x-2">
            <button
            className="p-1 text-slate-400 hover:text-amber-500 transition-colors"
            onClick={() => {
              setEditingProduct(product);
              setIsModalOpen(true);
            }}>

              <Edit className="h-4 w-4" />
            </button>
            <button
            className="p-1 text-slate-400 hover:text-red-500 transition-colors"
            onClick={() => handleDelete(product.id)}>

              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        } />


      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}>

        <form className="space-y-4">
          <Input label="Product Name" defaultValue={editingProduct?.name} />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Price"
              type="number"
              defaultValue={editingProduct?.price} />

            <Input
              label="Stock"
              type="number"
              defaultValue={editingProduct?.stock} />

          </div>
          <Select
            label="Category"
            options={[
            {
              value: 'phones',
              label: 'Phones'
            },
            {
              value: 'laptops',
              label: 'Laptops'
            },
            {
              value: 'gadgets',
              label: 'Gadgets'
            },
            {
              value: 'accessories',
              label: 'Accessories'
            }]
            }
            defaultValue={editingProduct?.category} />

          <div className="pt-4 flex justify-end space-x-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsModalOpen(false)}>

              Cancel
            </Button>
            <Button type="submit" variant="secondary">
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>);

}