import type { ReactNode } from 'react';
import { cn } from '../cn';

type Tone = 'success' | 'error' | 'info';

const TONES: Record<Tone, { box: string; icon: string; path: string }> = {
  success: { box: 'border-teal/20 bg-teal-soft text-teal-strong', icon: 'text-teal', path: 'M20 6L9 17l-5-5' },
  error: { box: 'border-red/20 bg-red-soft text-red-strong', icon: 'text-red', path: 'M12 8v5M12 16.5v.5M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z' },
  info: { box: 'border-primary/15 bg-primary-soft text-primary', icon: 'text-primary', path: 'M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z' },
};

/** A short message in a tinted box. Errors are announced immediately; the rest politely. */
export function Notice({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  const style = TONES[tone];
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('flex animate-slide-down items-start gap-2.5 rounded-control border px-3.5 py-2.5 text-sm font-medium', style.box, className)}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn('mt-px size-4 flex-none', style.icon)}>
        <path d={style.path} />
      </svg>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
