import React from 'react';
import { Card } from '../ui/Card';
import { BoxIcon } from 'lucide-react';
interface StatCardProps {
  title: string;
  value: string | number;
  icon: BoxIcon;
  trend?: {
    value: number;
    label: string;
    isPositive: boolean;
  };
}
export function StatCard({ title, value, icon: Icon, trend }: StatCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
        </div>
        <div className="p-2 bg-amber-50 rounded-lg">
          <Icon className="h-6 w-6 text-amber-600" />
        </div>
      </div>
      {trend &&
      <div className="mt-4 flex items-center text-sm">
          <span
          className={`font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>

            {trend.isPositive ? '+' : ''}
            {trend.value}%
          </span>
          <span className="ml-2 text-slate-500">{trend.label}</span>
        </div>
      }
    </Card>);

}