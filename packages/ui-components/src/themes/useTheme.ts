import { useState, useEffect } from 'react';
import { ThemeName } from './theme-config';
import { getTheme, setTheme as setThemeUtil } from './theme-utils';

export interface UseThemeReturn {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

/**
 * React hook for theme management
 * @returns Object with current theme and setTheme function
 */
export function useTheme(): UseThemeReturn {
  const [theme, setThemeState] = useState<ThemeName>(() => getTheme());

  useEffect(() => {
    // Listen for storage changes (when theme changes in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'app-theme' && e.newValue) {
        setThemeState(e.newValue as ThemeName);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const setTheme = (newTheme: ThemeName) => {
    setThemeUtil(newTheme);
    setThemeState(newTheme);
  };

  return { theme, setTheme };
}
