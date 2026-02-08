import React from 'react';
import { Badge } from '../ui/Badge';
interface StatusBadgeProps {
  status: string;
}
export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
      case 'active':
      case 'completed':
        return 'success';
      case 'processing':
      case 'pending':
        return 'warning';
      case 'cancelled':
      case 'blocked':
      case 'out of stock':
        return 'danger';
      case 'shipped':
        return 'default';
      default:
        return 'neutral';
    }
  };
  return (
    <Badge variant={getStatusVariant(status)} className="capitalize">
      {status}
    </Badge>);

}