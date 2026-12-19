import type { HTMLAttributes } from 'react';
import { cn } from '../cn';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('min-w-0 rounded-card border border-border bg-surface p-5 [overflow-wrap:anywhere] sm:p-6', className)} {...props} />;
}
