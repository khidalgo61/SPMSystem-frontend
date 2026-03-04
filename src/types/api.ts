// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// User Types
export interface User {
  id: number;
  email: string;
  full_name: string;
  role: 'admin' | 'user' | 'operator';
  active: boolean;
  created_at: string;
  updated_at: string;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user_id: number;
  email: string;
  role: string;
  expires_at: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}

// Order Types
export type OrderStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  status: OrderStatus;
  description?: string;
  total_amount: number;
  design_image_url?: string;
  delivery_date?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  edges?: Record<string, unknown>;
}

export interface CreateOrderRequest {
  order_number: string;
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  description?: string;
  total_amount: number;
  delivery_date?: string;
  metadata?: Record<string, unknown>;
}

export interface OrdersListParams {
  status?: OrderStatus;
  limit?: number;
  offset?: number;
}

// Upload Types
export interface UploadDesignRequest {
  order_id: number;
  design_image: File;
}

export interface UploadDesignResponse {
  message: string;
  image_url: string;
  order: Order;
}
