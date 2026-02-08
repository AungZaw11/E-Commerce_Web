import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: (item: T) => React.ReactNode;
  searchable?: boolean;
  onSearch?: (query: string) => void;
}
export function DataTable<
  T extends {
    id: string;
  }>(
{ data, columns, actions, searchable, onSearch }: DataTableProps<T>) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      {searchable &&
      <div className="p-4 border-b border-slate-200">
          <input
          type="text"
          placeholder="Search..."
          className="w-full max-w-sm px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
          onChange={(e) => onSearch?.(e.target.value)} />

        </div>
      }
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column, index) =>
              <th
                key={index}
                scope="col"
                className={`px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider ${column.className || ''}`}>

                  {column.header}
                </th>
              )}
              {actions &&
              <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              }
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {data.map((item) =>
            <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                {columns.map((column, index) =>
              <td
                key={index}
                className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">

                    {typeof column.accessor === 'function' ?
                column.accessor(item) :
                item[column.accessor] as React.ReactNode}
                  </td>
              )}
                {actions &&
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {actions(item)}
                  </td>
              }
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="bg-white px-4 py-3 border-t border-slate-200 flex items-center justify-between sm:px-6">
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-700">
              Showing <span className="font-medium">1</span> to{' '}
              <span className="font-medium">{data.length}</span> of{' '}
              <span className="font-medium">{data.length}</span> results
            </p>
          </div>
          <div>
            <nav
              className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
              aria-label="Pagination">

              <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50">
                <span className="sr-only">Previous</span>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50">
                <span className="sr-only">Next</span>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>);

}