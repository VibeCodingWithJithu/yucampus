import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../cn';
import { Spinner } from './spinner';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-primary text-white shadow-button hover:bg-primary-hover hover:-translate-y-px active:translate-y-0 active:scale-[0.98]',
  secondary:
    'border border-border bg-surface text-ink shadow-[0_1px_2px_rgb(18_23_51/0.05)] hover:border-primary/30 hover:bg-primary-soft/40 active:scale-[0.98]',
  ghost: 'text-primary hover:bg-primary-soft active:scale-[0.98]',
  danger: 'bg-red-strong text-white shadow-[0_4px_12px_rgb(179_38_30/0.22)] hover:bg-red hover:-translate-y-px active:translate-y-0 active:scale-[0.98]',
};

// Both sizes meet the 44px touch target.
const SIZES: Record<Size, string> = {
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-[15px]',
};

/** Classes for anything that should look like a button, e.g. a link. */
export function buttonClasses({ variant = 'primary', size = 'md' }: { variant?: Variant; size?: Size } = {}) {
  return cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-control font-semibold no-underline select-none',
    'transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-soft',
    'disabled:pointer-events-none disabled:opacity-55 disabled:shadow-none',
    VARIANTS[variant],
    SIZES[size],
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Shows a spinner and blocks clicks while something is being saved. */
  loading?: boolean;
}

export function Button({ variant, size, className, type = 'button', loading, disabled, children, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClasses({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner className="size-4" /> : null}
      {children}
    </button>
  );
}
