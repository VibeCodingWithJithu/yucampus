import type { HTMLAttributes } from 'react';
import { cn } from '../cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Lifts on hover, for cards that open something. */
  interactive?: boolean;
}

/** The white surface every section sits on. User text inside wraps instead of pushing the page sideways. */
export function Card({ className, interactive, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-card border border-border/80 bg-surface p-5 shadow-card [overflow-wrap:anywhere] sm:p-6',
        interactive && 'transition-[box-shadow,transform,border-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lift',
        className,
      )}
      {...props}
    />
  );
}
