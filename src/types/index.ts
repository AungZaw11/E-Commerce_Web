export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'phones' | 'gadgets' | 'accessories' | 'laptops';
  images: string[];
  specs: Record<string, string>;
  stock: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'blocked';
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalUsers: number;
  lowStockCount: number;
}