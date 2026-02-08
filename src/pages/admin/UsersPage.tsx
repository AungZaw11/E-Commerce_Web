import React from 'react';
import { MoreVertical, Shield, ShieldOff } from 'lucide-react';
import { DataTable } from '../../components/admin/DataTable';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { mockUsers } from '../../data/mockData';
import { User } from '../../types';
export function UsersPage() {
  const columns = [
  {
    header: 'User',
    accessor: (user: User) =>
    <div className="flex items-center">
          <img src={user.avatar} alt="" className="h-8 w-8 rounded-full mr-3" />
          <div>
            <div className="font-medium text-slate-900">{user.name}</div>
            <div className="text-slate-500 text-xs">{user.email}</div>
          </div>
        </div>

  },
  {
    header: 'Role',
    accessor: (user: User) =>
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-800'}`}>

          {user.role}
        </span>

  },
  {
    header: 'Status',
    accessor: (user: User) => <StatusBadge status={user.status} />
  }];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Users</h1>

      <DataTable
        data={mockUsers}
        columns={columns}
        searchable
        actions={(user) =>
        <div className="flex justify-end">
            <button className="p-1 text-slate-400 hover:text-slate-600">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        } />

    </div>);

}