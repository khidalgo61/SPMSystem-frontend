import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from './components';
import { activeTheme } from './themes';
import type { ThemeConfig } from './themes';
import './index.css';
import App from './App';

function applyTheme(theme: ThemeConfig) {
  const root = document.documentElement;
  const p = theme.colors.primary;
  root.style.setProperty('--color-primary-50', p[50]);
  root.style.setProperty('--color-primary-100', p[100]);
  root.style.setProperty('--color-primary-200', p[200]);
  root.style.setProperty('--color-primary-300', p[300]);
  root.style.setProperty('--color-primary-400', p[400]);
  root.style.setProperty('--color-primary-500', p[500]);
  root.style.setProperty('--color-primary-600', p[600]);
  root.style.setProperty('--color-primary-700', p[700]);
  root.style.setProperty('--color-primary-800', p[800]);
  root.style.setProperty('--color-primary-900', p[900]);
  root.style.setProperty('--color-primary-950', p[950]);
}

applyTheme(activeTheme);

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: unknown) => {
        const status = (error as { response?: { status: number } })?.response?.status;
        if (status && status >= 400 && status < 500) return false;
        return failureCount < 1;
      },
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>
);
