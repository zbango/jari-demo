import type { Config } from 'tailwindcss';

/**
 * Shared Tailwind preset for the entire monorepo
 * Contains all brand theming, colors, gradients, and design tokens
 */
export default {
  theme: {
    extend: {
      fontSize: {
        title: '1.75rem',
        subtitle: '1.2rem',
      },
      colors: {
        // Brand colors using CSS variables (supports alpha channel with rgba syntax)
        brand: {
          primary: 'rgba(var(--color-brand-primary), <alpha-value>)',
          secondary: 'rgba(var(--color-brand-secondary), <alpha-value>)',
          accent: 'rgba(var(--color-brand-accent), <alpha-value>)',
        },
        // Surface colors
        surface: {
          dark: 'rgba(var(--color-surface-dark), <alpha-value>)',
          card: 'rgba(var(--color-surface-card), <alpha-value>)',
        },
        // Disabled color
        disabled: 'rgba(var(--color-disabled), <alpha-value>)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, var(--gradient-stop-1) 0%, var(--gradient-stop-2) 30%, var(--gradient-stop-3) 60%, var(--gradient-stop-4) 100%)',
        'brand-primary-accent': 'var(--gradient-primary-accent)',
      },
      boxShadow: {
        card: '0 20px 60px rgba(var(--shadow-dark), 0.5), 0 0 0 1px rgba(var(--color-brand-primary), 0.2)',
        'card-hover':
          '0 24px 70px rgba(var(--shadow-dark), 0.6), 0 0 0 1px rgba(var(--color-brand-primary), 0.3)',
      },
      keyframes: {
        'logo-glow': {
          '0%': {
            filter:
              'drop-shadow(0 4px 12px rgba(var(--color-brand-primary), 0.3))',
          },
          '100%': {
            filter:
              'drop-shadow(0 6px 20px rgba(var(--color-brand-primary), 0.6))',
          },
        },
      },
      animation: {
        'logo-glow': 'logo-glow 3s ease-in-out infinite alternate',
      },
      textShadow: {
        glow: '0 0 20px rgba(var(--color-brand-primary), 0.3)',
        'glow-lg': '0 0 30px rgba(var(--color-brand-primary), 0.5)',
      },
    },
  },
  plugins: [
    function ({ addUtilities }: any) {
      addUtilities({
        '.text-gradient': {
          'background-image': 'var(--gradient-primary-accent)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          color: 'transparent',
        },
        '.text-shadow-glow': {
          'text-shadow': '0 0 20px rgba(var(--color-brand-primary), 0.3)',
        },
        '.text-shadow-glow-lg': {
          'text-shadow': '0 0 30px rgba(var(--color-brand-primary), 0.5)',
        },
      });
    },
  ],
} satisfies Partial<Config>;
