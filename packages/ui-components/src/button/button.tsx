import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gradient' | 'neutral';
  fullWidth?: boolean;
  isLoading?: boolean;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      fullWidth = false,
      isLoading = false,
      disabled,
      className = '',
      size = 'md',
      icon,
      ...props
    },
    ref,
  ) => {
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-6 py-3.5 text-lg',
    };

    const baseClasses = [
      'flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:cursor-not-allowed',
      sizeClasses[size],
    ]
      .filter(Boolean)
      .join(' ');

    const variantClasses = {
      primary:
        'bg-brand-primary hover:bg-brand-primary/90 active:bg-brand-primary/80 text-gray-900 focus:ring-brand-primary/50 focus:ring-offset-surface-dark shadow-lg shadow-brand-primary/20 disabled:opacity-50',
      secondary:
        'bg-brand-secondary hover:bg-brand-secondary/90 active:bg-brand-secondary/80 text-white focus:ring-brand-secondary/50 focus:ring-offset-surface-dark disabled:opacity-50',
      ghost:
        'bg-transparent hover:bg-surface-card/50 active:bg-surface-card/70 text-gray-300 hover:text-white focus:ring-brand-accent/50 focus:ring-offset-surface-dark border border-brand-primary/20 hover:border-brand-primary/40 disabled:opacity-50',
      gradient:
        'bg-brand-primary-accent disabled:bg-disabled text-gray-900 disabled:text-white disabled:opacity-60 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus:ring-brand-primary/50 focus:ring-offset-surface-dark border-none',
      neutral:
        'bg-slate-700 hover:bg-slate-600 active:bg-slate-800 text-white focus:ring-slate-500/50 focus:ring-offset-surface-dark shadow-lg shadow-slate-500/20 disabled:opacity-50 disabled:bg-slate-800',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    const combinedClassName = [
      baseClasses,
      variantClasses[variant],
      widthClass,
      className,
    ]
      .filter(Boolean)
      .join(' ')
      .trim();

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={combinedClassName}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Cargando...</span>
          </span>
        ) : (
          <span className="flex items-center">
            {icon && <span className="mr-2">{icon}</span>}
            {children}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
