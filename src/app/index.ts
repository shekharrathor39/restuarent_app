export interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
  addresses?: Address[];
}

export interface Address {
  id: number;
  label: string;
  street: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface FoodItem {
  id: number;
  name: string;
  image: string;
  price: number;
  rating: number;
  category: string;
  cuisine: string;
  description: string;
  prepTime: number;
  isAvailable: boolean;
  ingredients: string[];
}

export interface CartItem {
  food: FoodItem;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  couponCode?: string;
  discount: number;

}

export interface Order {
  id: string;
  userId: number;
  items: CartItem[];
  address: Address;
  paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking';
  status: OrderStatus;
  total: number;
  discount: number;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus =
  | 'placed'
  | 'accepted'
  | 'rejected'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered';

export interface Coupon {
  id: number;
  code: string;
  discount: number;
  type: 'percentage' | 'flat';
  minOrder: number;
  expiryDate: Date;
  isActive: boolean;
}

export interface Review {
  id: number;
  userId: number;
  foodId: number;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface Address {
  id: number;
  label: string;
  street: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}
