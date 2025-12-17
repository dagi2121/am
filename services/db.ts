
import { Product, DirectMessage } from '../types';
import { MOCK_PRODUCTS, TRENDING_PRODUCTS } from '../constants';

const KEYS = {
  PRODUCTS: 'am_products_v1',
  USERS: 'am_users_v1',
  ORDERS: 'am_orders_v1',
  MESSAGES: 'am_messages_v1'
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const ProductsDB = {
  // Initialize DB with seed data if empty
  initialize: async () => {
    const stored = localStorage.getItem(KEYS.PRODUCTS);
    if (!stored) {
      // Combine mock and trending for initial seed
      const seedData = [...MOCK_PRODUCTS, ...TRENDING_PRODUCTS];
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(seedData));
      return seedData;
    }
    return JSON.parse(stored) as Product[];
  },

  getAll: async (): Promise<Product[]> => {
    await delay(300); // Simulate network latency
    const stored = localStorage.getItem(KEYS.PRODUCTS);
    if (!stored) return ProductsDB.initialize();
    return JSON.parse(stored);
  },

  add: async (product: Product): Promise<Product> => {
    await delay(300);
    const products = await ProductsDB.getAll();
    const newProducts = [product, ...products]; // Add to top
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(newProducts));
    return product;
  },

  update: async (updatedProduct: Product): Promise<Product> => {
    await delay(300);
    const products = await ProductsDB.getAll();
    const index = products.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      products[index] = updatedProduct;
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
    }
    return updatedProduct;
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const products = await ProductsDB.getAll();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(filtered));
  }
};

export const UserDB = {
  // Simple user storage for demo purposes
  saveUser: async (user: any) => {
    await delay(300);
    localStorage.setItem(KEYS.USERS, JSON.stringify(user));
  },
  getUser: async () => {
    await delay(200);
    const stored = localStorage.getItem(KEYS.USERS);
    return stored ? JSON.parse(stored) : null;
  },
  logout: async () => {
    await delay(200);
    localStorage.removeItem(KEYS.USERS);
  }
};

export const MessagesDB = {
  send: async (message: DirectMessage): Promise<void> => {
    await delay(400);
    const stored = localStorage.getItem(KEYS.MESSAGES);
    const messages = stored ? JSON.parse(stored) as DirectMessage[] : [];
    const updatedMessages = [message, ...messages];
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(updatedMessages));
  },

  getSellerMessages: async (sellerId: string): Promise<DirectMessage[]> => {
    await delay(300);
    const stored = localStorage.getItem(KEYS.MESSAGES);
    if (!stored) return [];
    const messages = JSON.parse(stored) as DirectMessage[];
    return messages.filter(m => m.sellerId === sellerId);
  }
};
