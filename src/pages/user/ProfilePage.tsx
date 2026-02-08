import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  Mail,
  CreditCard,
  ShoppingBag,
  Trash2,
  Save,
  AlertTriangle,
  Camera } from
'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { mockOrders } from '../../data/mockData';
export function ProfilePage() {
  const { user, updateUser, deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || ''
  });
  // Calculate stats
  const userOrders = mockOrders.filter((order) => order.userId === user?.id);
  const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = userOrders.length;
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formData);
    setIsEditing(false);
  };
  const handleDelete = () => {
    deleteAccount();
    setIsDeleteModalOpen(false);
    navigate('/');
  };
  if (!user) return null;
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
        {!isEditing &&
        <Button variant="outline" onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        }
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Profile Info */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-slate-900 to-slate-800" />

            <div className="relative px-6 pt-12 pb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 mb-8">
                <div className="relative">
                  <div className="h-24 w-24 rounded-full ring-4 ring-white bg-white overflow-hidden shadow-lg">
                    <img
                      src={
                      formData.avatar ||
                      `https://ui-avatars.com/api/?name=${user.name}&background=0F172A&color=fff`
                      }
                      alt={user.name}
                      className="h-full w-full object-cover" />

                  </div>
                  {isEditing &&
                  <button className="absolute bottom-0 right-0 p-1.5 bg-amber-500 text-white rounded-full shadow-md hover:bg-amber-600 transition-colors">
                      <Camera className="h-4 w-4" />
                    </button>
                  }
                </div>
                <div className="mb-2">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {user.name}
                  </h2>
                  <p className="text-slate-500">
                    {user.role === 'admin' ? 'Administrator' : 'Member'}
                  </p>
                </div>
              </div>

              {isEditing ?
              <form onSubmit={handleUpdate} className="space-y-6 max-w-lg">
                  <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value
                  })
                  }
                  icon={<UserIcon className="h-4 w-4" />} />

                  <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value
                  })
                  }
                  icon={<Mail className="h-4 w-4" />} />

                  <Input
                  label="Avatar URL"
                  value={formData.avatar}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    avatar: e.target.value
                  })
                  }
                  placeholder="https://..."
                  icon={<Camera className="h-4 w-4" />} />

                  <div className="flex gap-3 pt-2">
                    <Button type="submit" variant="secondary">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setIsEditing(false)}>

                      Cancel
                    </Button>
                  </div>
                </form> :

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="flex items-center text-slate-500 mb-2">
                      <Mail className="h-4 w-4 mr-2" />
                      <span className="text-sm font-medium">Email</span>
                    </div>
                    <p className="text-slate-900 font-medium">{user.email}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="flex items-center text-slate-500 mb-2">
                      <UserIcon className="h-4 w-4 mr-2" />
                      <span className="text-sm font-medium">Account Type</span>
                    </div>
                    <p className="text-slate-900 font-medium capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>
              }
            </div>
          </Card>

          {/* Recent Activity / Stats Detail */}
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-6">
              Spending Overview
            </h3>
            {userOrders.length > 0 ?
            <div className="space-y-6">
                {userOrders.map((order) =>
              <div
                key={order.id}
                className="flex items-center justify-between p-4 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">

                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                        <ShoppingBag className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">
                          Order #{order.id}
                        </p>
                        <p className="text-sm text-slate-500">
                          {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">
                        ${order.total.toLocaleString()}
                      </p>
                      <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize
                        ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : order.status === 'processing' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-800'}`}>

                        {order.status}
                      </span>
                    </div>
                  </div>
              )}
              </div> :

            <div className="text-center py-12">
                <ShoppingBag className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No orders yet</p>
                <Button
                variant="outline"
                className="mt-4"
                onClick={() => navigate('/')}>

                  Start Shopping
                </Button>
              </div>
            }
          </Card>
        </div>

        {/* Right Column: Stats & Danger Zone */}
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-4">
            <Card className="bg-slate-900 text-white border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-400 font-medium">Total Spent</span>
                <CreditCard className="h-5 w-5 text-amber-500" />
              </div>
              <div className="text-3xl font-bold text-white">
                ${totalSpent.toLocaleString()}
              </div>
              <p className="text-sm text-slate-400 mt-2">Lifetime value</p>
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-500 font-medium">Total Orders</span>
                <ShoppingBag className="h-5 w-5 text-amber-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {totalOrders}
              </div>
              <p className="text-sm text-slate-500 mt-2">Successful orders</p>
            </Card>
          </div>

          {/* Danger Zone */}
          <Card className="border-red-100">
            <h3 className="text-lg font-bold text-red-600 mb-2">Danger Zone</h3>
            <p className="text-sm text-slate-500 mb-6">
              Once you delete your account, there is no going back. Please be
              certain.
            </p>
            <Button
              variant="danger"
              fullWidth
              onClick={() => setIsDeleteModalOpen(true)}>

              <Trash2 className="h-4 w-4 mr-2" />
              Delete Account
            </Button>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Account">

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-lg">
            <AlertTriangle className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm font-medium">
              This action cannot be undone. All your data will be permanently
              removed.
            </p>
          </div>
          <p className="text-slate-600">
            Are you sure you want to delete your account? Type{' '}
            <strong>DELETE</strong> below to confirm.
          </p>
          {/* In a real app we'd enforce typing DELETE, but for this demo a simple confirmation is fine */}
          <div className="flex gap-3 pt-4">
            <Button variant="danger" fullWidth onClick={handleDelete}>
              Yes, Delete My Account
            </Button>
            <Button
              variant="ghost"
              fullWidth
              onClick={() => setIsDeleteModalOpen(false)}>

              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>);

}