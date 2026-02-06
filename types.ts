export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: CategoryId;
  image: string;
  description: string;
}

export type CategoryId = 'glasses' | 'watches' | 'car_accessories' | 'misc';

export interface Category {
  id: CategoryId;
  name: string;
  image: string;
}

export interface OrderDetails {
  fullName: string;
  city: string;
  phone: string;
  productId: string;
}

export interface Order extends OrderDetails {
  id: string;
  date: string;
  status: 'pending' | 'confirmed' | 'shipped';
  total: number;
  productName: string;
}

export interface AppSettings {
  facebookPixelId: string;
  googleSheetUrl: string;
}