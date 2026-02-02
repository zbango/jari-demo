export type ThemeName = 'zeus' | 'apollo';

export interface ThemeConfig {
  id: string;
  name: ThemeName;
  displayName: string;
  description: string;
}

export const themes: Record<ThemeName, ThemeConfig> = {
  zeus: {
    id: 'zeus',
    name: 'zeus',
    displayName: 'Zeus',
    description: 'Gold and dark theme',
  },
  apollo: {
    id: 'apollo',
    name: 'apollo',
    displayName: 'Apollo',
    description: 'Blue and purple theme',
  },
};

export const DEFAULT_THEME: ThemeName = 'zeus';
