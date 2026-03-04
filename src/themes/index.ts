import defaultTheme from './default';
import acmeClientTheme from './acme-client';

export interface ThemeConfig {
  id: string;
  appName: string;
  iconLetter: string;
  colors: {
    primary: {
      50: string;
      100: string;
      200: string;
      300: string;
      400: string;
      500: string;
      600: string;
      700: string;
      800: string;
      900: string;
      950: string;
    };
  };
  supportEmail: string;
  demoEmail: string;
  copyright: string;
}

const themes: Record<string, ThemeConfig> = {
  default: defaultTheme,
  'acme-client': acmeClientTheme,
};

const clientKey = import.meta.env.VITE_CLIENT_THEME ?? 'default';
export const activeTheme = themes[clientKey] ?? defaultTheme;
