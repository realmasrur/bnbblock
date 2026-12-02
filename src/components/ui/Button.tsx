import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive';

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-ink hover:bg-brand-hover hover:shadow-brand active:bg-brand-active',
  secondary: 'bg-white text-ink border border-line hover:border-gray-300 hover:bg-surface hover:shadow-soft active:bg-gray-100',
  ghost: 'text-muted hover:bg-gray-100 hover:text-ink active:bg-gray-200',
  destructive: 'bg-bad text-white hover:bg-red-700 active:bg-red-800',
};

export const buttonClass = (variant: Variant = 'primary', extra = '') =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-btn px-5 text-sm font-semibold whitespace-nowrap transition-all duration-300 ease-smooth hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:hover:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100 ${variants[variant]} ${extra}`;

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  icon?: ReactNode;
}

export function Button({ variant, loading, icon, children, className = '', disabled, type = 'button', ...rest }: Props) {
  return (
    <button type={type} className={buttonClass(variant, className)} disabled={disabled || loading} aria-busy={loading} {...rest}>
      {loading ? <LoaderCircle size={18} className="animate-spin" aria-hidden /> : icon}
      {children}
    </button>
  );
}
