import { Product, Order, AppSettings, OrderDetails } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data';

const KEYS = {
  PRODUCTS: 'morocco_express_products',
  ORDERS: 'morocco_express_orders',
  SETTINGS: 'morocco_express_settings'
};

// Initialize Data
const initData = () => {
  if (!localStorage.getItem(KEYS.PRODUCTS)) {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem(KEYS.SETTINGS)) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify({
      facebookPixelId: '',
      googleSheetUrl: ''
    }));
  }
  if (!localStorage.getItem(KEYS.ORDERS)) {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
  }
};

// Products
export const getProducts = (): Product[] => {
  initData();
  const data = localStorage.getItem(KEYS.PRODUCTS);
  return data ? JSON.parse(data) : [];
};

export const saveProduct = (product: Product) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === product.id);
  
  if (index >= 0) {
    products[index] = product;
  } else {
    products.push(product);
  }
  
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
};

export const deleteProduct = (id: string) => {
  const products = getProducts().filter(p => p.id !== id);
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
};

// Orders
export const getOrders = (): Order[] => {
  initData();
  const data = localStorage.getItem(KEYS.ORDERS);
  return data ? JSON.parse(data) : [];
};

export const addOrder = (details: OrderDetails, product: Product) => {
  const orders = getOrders();
  const newOrder: Order = {
    ...details,
    id: Date.now().toString(),
    date: new Date().toISOString(),
    status: 'pending',
    total: product.price,
    productName: product.name
  };
  
  orders.unshift(newOrder); // Add to top
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  
  // Here you would typically also trigger the Google Sheets sync
  syncToGoogleSheets(newOrder);
  
  return newOrder;
};

// Settings
export const getSettings = (): AppSettings => {
  initData();
  const data = localStorage.getItem(KEYS.SETTINGS);
  return data ? JSON.parse(data) : { facebookPixelId: '', googleSheetUrl: '' };
};

export const saveSettings = (settings: AppSettings) => {
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
};

// Mock Google Sheets Sync
const syncToGoogleSheets = async (order: Order) => {
  const settings = getSettings();
  if (!settings.googleSheetUrl) return;

  console.log('Syncing to Google Sheet:', settings.googleSheetUrl, order);
  // In a real app, you'd use fetch() here to post to a Google Apps Script Web App
};