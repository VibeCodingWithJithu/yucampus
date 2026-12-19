import type { ReactNode } from 'react';
import { cn } from '../cn';

export type StatusTone = 'good' | 'attention' | 'problem' | 'neutral';

const TONES: Record<StatusTone, { pill: string; dot: string }> = {
  good: { pill: 'bg-teal-soft text-teal-strong ring-teal/15', dot: 'bg-teal' },
  attention: { pill: 'bg-amber-soft text-amber-strong ring-amber/15', dot: 'bg-amber-fill' },
  problem: { pill: 'bg-red-soft text-red-strong ring-red/15', dot: 'bg-red' },
  neutral: { pill: 'bg-primary-soft text-primary ring-primary/10', dot: 'bg-primary' },
};

/** A status is never colour alone: the text label (children) is required. */
export function StatusPill({ tone, children, className }: { tone: StatusTone; children: ReactNode; className?: string }) {
  const style = TONES[tone];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ring-1 ring-inset', style.pill, className)}>
      <span aria-hidden="true" className={cn('size-1.5 flex-none rounded-full', style.dot)} />
      {children}
    </span>
  );
}
