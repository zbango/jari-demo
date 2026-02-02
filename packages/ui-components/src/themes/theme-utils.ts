import { ThemeName, DEFAULT_THEME, themes } from './theme-config';

const THEME_STORAGE_KEY = 'app-theme';

/**
 * Set the active theme and save to localStorage
 */
export function setTheme(themeName: ThemeName): void {
  if (!themes[themeName]) {
    console.warn(`Theme "${themeName}" not found, falling back to default`);
    themeName = DEFAULT_THEME;
  }

  // Set on document root
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', themeName);
  }

  // Save to localStorage
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(THEME_STORAGE_KEY, themeName);
  }
}

/**
 * Get the current active theme
 */
export function getTheme(): ThemeName {
  if (typeof document !== 'undefined') {
    const currentTheme = document.documentElement.getAttribute(
      'data-theme',
    ) as ThemeName;
    if (currentTheme && themes[currentTheme]) {
      return currentTheme;
    }
  }

  if (typeof localStorage !== 'undefined') {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeName;
    if (savedTheme && themes[savedTheme]) {
      return savedTheme;
    }
  }

  return DEFAULT_THEME;
}

/**
 * Initialize theme from localStorage or default
 */
export function initializeTheme(): ThemeName {
  const theme = getTheme();
  setTheme(theme);
  return theme;
}

/**
 * Remove theme and revert to default
 */
export function clearTheme(): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(THEME_STORAGE_KEY);
  }
  setTheme(DEFAULT_THEME);
}

/**
 * Get all available themes
 */
export function getAvailableThemes(): ThemeName[] {
  return Object.keys(themes) as ThemeName[];
}
