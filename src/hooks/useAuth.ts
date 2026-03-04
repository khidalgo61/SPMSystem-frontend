import { useAuthStore } from '../store/authStore';
import type { LoginRequest } from '../types';

/**
 * Hook to access auth state and actions
 */
export function useAuth() {
  const {
    isAuthenticated,
    user,
    token,
    login,
    logout,
    clearAuth,
  } = useAuthStore();

  const handleLogin = async (credentials: LoginRequest) => {
    try {
      await login(credentials);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Login failed',
      };
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Logout failed',
      };
    }
  };

  return {
    isAuthenticated,
    user,
    token,
    login: handleLogin,
    logout: handleLogout,
    clearAuth,
  };
}
