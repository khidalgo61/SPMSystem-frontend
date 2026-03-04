import { activeTheme } from '../themes';
import type { ThemeConfig } from '../themes';

export function useTheme(): ThemeConfig {
  return activeTheme;
}
