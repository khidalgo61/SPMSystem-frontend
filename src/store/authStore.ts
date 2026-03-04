import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { AuthState, User, LoginRequest } from '../types';
import { authService } from '../services';

interface AuthStore extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        isAuthenticated: false,
        user: null,
        token: null,

        // Actions
        login: async (credentials: LoginRequest) => {
          try {
            const response = await authService.login(credentials);
            set({
              isAuthenticated: true,
              token: response.token,
              user: {
                id: response.user_id,
                email: response.email,
                role: response.role as 'admin' | 'user' | 'operator',
                full_name: response.email, // We'll update this when we fetch full user data
                active: true,
                created_at: '',
                updated_at: '',
              },
            });
          } catch (error) {
            set({ isAuthenticated: false, user: null, token: null });
            throw error;
          }
        },

        logout: async () => {
          try {
            await authService.logout();
          } finally {
            set({ isAuthenticated: false, user: null, token: null });
            authService.clearAuth();
          }
        },

        setUser: (user: User | null) => {
          set({ user });
        },

        clearAuth: () => {
          set({ isAuthenticated: false, user: null, token: null });
          authService.clearAuth();
        },
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          isAuthenticated: state.isAuthenticated,
          user: state.user,
          token: state.token,
        }),
      }
    ),
    { name: 'AuthStore' }
  )
);
