/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ToppingOption {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // Base price for Size S
  originalPrice?: number; // For discount display
  image: string;
  category: 'coffee' | 'tea' | 'iceblended' | 'pastry' | 'packaged' | 'rice' | 'noodle' | 'bread' | 'milktea' | 'chicken';
  categoryLabel: string;
  rating: number;
  popular: boolean;
  toppings: ToppingOption[];
  shopName?: string;
  shopLogo?: string;
}

export interface CartItem {
  id: string; // Unique ID for this specific cart item (including selected options)
  product: Product;
  size: 'S' | 'M' | 'L';
  sugar: '0%' | '30%' | '70%' | '100%';
  ice: '0%' | '50%' | '100%';
  toppings: ToppingOption[];
  quantity: number;
  totalPrice: number;
  note: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';

export interface OrderStatusTimeline {
  status: OrderStatus;
  time: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  recipientName: string;
  recipientPhone: string;
  recipientAddress: string;
  deliveryType: 'delivery' | 'pickup';
  paymentMethod: 'cash' | 'momo' | 'zalopay' | 'shopeepay' | 'card';
  status: OrderStatus;
  timeline: OrderStatusTimeline[];
  affiliateCode?: string;
  date: string;
}

export interface AffiliateStats {
  referralCode: string;
  totalClicks: number;
  totalOrders: number;
  totalEarnings: number; // in VND
  pendingEarnings: number; // in VND
  conversionRate: number; // percentage
  clicksHistory: { date: string; count: number }[];
  ordersHistory: { date: string; count: number; commission: number }[];
}

export interface PromoCode {
  code: string;
  description: string;
  discountValue: number;
  discountType: 'percentage' | 'fixed';
  minOrderValue: number;
}
