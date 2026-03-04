import apiClient from './api';
import type { ApiResponse, LoginRequest, LoginResponse } from '../types';

export const authService = {
  /**
   * Login user
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<ApiResponse<LoginResponse>>(
      '/auth/login',
      credentials
    );

    if (response.data.success && response.data.data) {
      // Store token in localStorage
      localStorage.setItem('auth_token', response.data.data.token);
      return response.data.data;
    }

    throw new Error(response.data.error || 'Login failed');
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      // Always remove token, even if request fails
      localStorage.removeItem('auth_token');
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  },

  /**
   * Get stored token
   */
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  },

  /**
   * Clear authentication data
   */
  clearAuth(): void {
    localStorage.removeItem('auth_token');
  },
};
