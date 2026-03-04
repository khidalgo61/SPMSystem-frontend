import apiClient from './api';
import type {
  ApiResponse,
  Order,
  CreateOrderRequest,
  OrdersListParams,
  UploadDesignRequest,
  UploadDesignResponse,
} from '../types';

export const ordersService = {
  /**
   * Get list of orders
   */
  async getOrders(params?: OrdersListParams): Promise<Order[]> {
    const response = await apiClient.get<ApiResponse<Order[]>>('/orders', {
      params,
    });

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to fetch orders');
  },

  /**
   * Get single order by ID
   */
  async getOrderById(id: number): Promise<Order> {
    const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to fetch order');
  },

  /**
   * Create new order
   */
  async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    const response = await apiClient.post<ApiResponse<Order>>(
      '/orders',
      orderData
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to create order');
  },

  /**
   * Upload design image for order
   */
  async uploadDesign({
    order_id,
    design_image,
  }: UploadDesignRequest): Promise<UploadDesignResponse> {
    const formData = new FormData();
    formData.append('order_id', order_id.toString());
    formData.append('design_image', design_image);

    const response = await apiClient.post<ApiResponse<UploadDesignResponse>>(
      '/orders/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.error || 'Failed to upload design');
  },

  /**
   * Health check / Ping
   */
  async ping(): Promise<{ status: string; message: string; timestamp: string }> {
    const response = await apiClient.get<
      ApiResponse<{ status: string; message: string; timestamp: string }>
    >('/ping');

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error('Ping failed');
  },
};
