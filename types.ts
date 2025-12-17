
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  tags: string[];
  isPromoted?: boolean;
  sellerId?: string;
  stock?: number;
  condition?: string;
  location?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
  groundingMetadata?: any;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface DirectMessage {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  buyerName: string;
  buyerContact: string; // Email or Phone
  sellerId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CART = 'CART',
  SEARCH_RESULTS = 'SEARCH_RESULTS',
  COMPARISON = 'COMPARISON',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  SELLER_DASHBOARD = 'SELLER_DASHBOARD',
  AUTH_SELECTION = 'AUTH_SELECTION',
  BUYER_LOGIN = 'BUYER_LOGIN',
  BUYER_SIGNUP = 'BUYER_SIGNUP',
  USER_PROFILE = 'USER_PROFILE'
}
