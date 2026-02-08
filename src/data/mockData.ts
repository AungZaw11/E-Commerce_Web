import { Product, User, Order } from '../types';

export const mockProducts: Product[] = [
{
  id: '1',
  name: 'X-Phone Pro Max',
  description:
  'The ultimate smartphone experience with a pro-grade camera system and all-day battery life. Features a stunning OLED display and the fastest chip ever in a smartphone.',
  price: 1299,
  category: 'phones',
  images: [
  'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800'],

  specs: {
    Display: '6.7" Super Retina XDR',
    Processor: 'A16 Bionic',
    Storage: '256GB',
    Camera: '48MP Main'
  },
  stock: 45,
  featured: true
},
{
  id: '2',
  name: 'UltraBook Air M2',
  description:
  'Impossibly thin and incredibly fast. The new UltraBook Air is redesigned around the next-generation M2 chip.',
  price: 1199,
  category: 'laptops',
  images: [
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=800'],

  specs: {
    Display: '13.6" Liquid Retina',
    Processor: 'M2 Chip',
    Memory: '16GB Unified',
    Storage: '512GB SSD'
  },
  stock: 12,
  featured: true
},
{
  id: '3',
  name: 'Sonic Noise Cancelling Headphones',
  description:
  'Industry-leading noise cancellation with premium sound quality. Comfortable over-ear design for long listening sessions.',
  price: 349,
  category: 'gadgets',
  images: [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=800'],

  specs: {
    Type: 'Over-ear',
    Battery: '30 hours',
    Connectivity: 'Bluetooth 5.2',
    Weight: '250g'
  },
  stock: 8,
  featured: false
},
{
  id: '4',
  name: 'Smart Watch Series 8',
  description:
  'Your essential companion for a healthy life. Advanced sensors for health monitoring and fitness tracking.',
  price: 399,
  category: 'gadgets',
  images: [
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800'],

  specs: {
    Display: 'Always-On Retina',
    Water: 'Swimproof (WR50)',
    Health: 'ECG & Blood Oxygen',
    Battery: '18 hours'
  },
  stock: 25,
  featured: true
},
{
  id: '5',
  name: 'Pro Tablet 12.9"',
  description:
  'The ultimate iPad experience with the most advanced technology. M2 chip, XDR display, and wireless connectivity.',
  price: 1099,
  category: 'gadgets',
  images: [
  'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800'],

  specs: {
    Display: '12.9" Liquid Retina XDR',
    Chip: 'M2',
    Camera: '12MP Wide',
    Storage: '128GB'
  },
  stock: 15,
  featured: false
},
{
  id: '6',
  name: 'Mechanical Keyboard',
  description:
  'Premium mechanical keyboard with custom switches and RGB backlighting. Built for speed and precision.',
  price: 149,
  category: 'accessories',
  images: [
  'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800'],

  specs: {
    Switch: 'Cherry MX Red',
    Layout: '65%',
    Connectivity: 'USB-C',
    Material: 'Aluminum'
  },
  stock: 50,
  featured: false
}];


export const mockUsers: User[] = [
{
  id: '1',
  name: 'Alex Admin',
  email: 'admin@techstore.com',
  role: 'admin',
  status: 'active',
  avatar:
  'https://ui-avatars.com/api/?name=Alex+Admin&background=0F172A&color=fff'
},
{
  id: '2',
  name: 'Sarah Customer',
  email: 'sarah@example.com',
  role: 'user',
  status: 'active',
  avatar:
  'https://ui-avatars.com/api/?name=Sarah+Customer&background=F59E0B&color=fff'
},
{
  id: '3',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'user',
  status: 'blocked',
  avatar:
  'https://ui-avatars.com/api/?name=John+Doe&background=64748B&color=fff'
}];


export const mockOrders: Order[] = [
{
  id: 'ORD-001',
  userId: '2',
  items: [
  { ...mockProducts[0], quantity: 1 },
  { ...mockProducts[5], quantity: 1 }],

  total: 1448,
  status: 'delivered',
  date: '2023-10-15T10:30:00Z',
  shippingAddress: {
    street: '123 Tech Blvd',
    city: 'San Francisco',
    state: 'CA',
    zip: '94105',
    country: 'USA'
  }
},
{
  id: 'ORD-002',
  userId: '2',
  items: [{ ...mockProducts[2], quantity: 2 }],
  total: 698,
  status: 'processing',
  date: '2023-10-20T14:15:00Z',
  shippingAddress: {
    street: '123 Tech Blvd',
    city: 'San Francisco',
    state: 'CA',
    zip: '94105',
    country: 'USA'
  }
},
{
  id: 'ORD-003',
  userId: '3',
  items: [{ ...mockProducts[1], quantity: 1 }],
  total: 1199,
  status: 'shipped',
  date: '2023-10-18T09:00:00Z',
  shippingAddress: {
    street: '456 Innovation Way',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    country: 'USA'
  }
}];