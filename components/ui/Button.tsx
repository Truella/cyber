import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-blue-700 text-white shadow-[0_3px_0_#1e40af] hover:bg-blue-600',
  secondary: 'bg-white text-slate-900 border border-slate-300 shadow-[0_2px_0_rgb(15_30_51/0.08)] hover:bg-slate-50',
  ghost: 'text-blue-800 hover:bg-blue-50',
  danger: 'bg-red-700 text-white shadow-[0_3px_0_#7f1d1d] hover:bg-red-600',
};

export function Button({
  variant = 'primary',
  loading = false,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
}) {
  return (
    <button
      className={`press flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${VARIANTS[variant]} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
