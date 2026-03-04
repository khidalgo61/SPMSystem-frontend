import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersService } from '../services';
import type { CreateOrderRequest, OrdersListParams, UploadDesignRequest } from '../types';

// Query keys
const ORDERS_KEYS = {
  all: ['orders'] as const,
  lists: () => [...ORDERS_KEYS.all, 'list'] as const,
  list: (filters: OrdersListParams) => [...ORDERS_KEYS.lists(), filters] as const,
  details: () => [...ORDERS_KEYS.all, 'detail'] as const,
  detail: (id: number) => [...ORDERS_KEYS.details(), id] as const,
};

/**
 * Hook to fetch list of orders
 */
export function useOrders(params?: OrdersListParams) {
  return useQuery({
    queryKey: ORDERS_KEYS.list(params || {}),
    queryFn: () => ordersService.getOrders(params),

  });
}

/**
 * Hook to fetch single order
 */
export function useOrder(id: number) {
  return useQuery({
    queryKey: ORDERS_KEYS.detail(id),
    queryFn: () => ordersService.getOrderById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create new order
 */
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderData: CreateOrderRequest) =>
      ordersService.createOrder(orderData),
    onSuccess: () => {
      // Invalidate orders list to refetch
      queryClient.invalidateQueries({ queryKey: ORDERS_KEYS.lists() });
    },
  });
}

/**
 * Hook to upload design image
 */
export function useUploadDesign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UploadDesignRequest) =>
      ordersService.uploadDesign(data),
    onSuccess: (_, variables) => {
      // Invalidate specific order to refetch with new image
      queryClient.invalidateQueries({
        queryKey: ORDERS_KEYS.detail(variables.order_id)
      });
      queryClient.invalidateQueries({ queryKey: ORDERS_KEYS.lists() });
    },
  });
}

/**
 * Hook to check API health
 */
export function usePing() {
  return useQuery({
    queryKey: ['ping'],
    queryFn: () => ordersService.ping(),
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}
