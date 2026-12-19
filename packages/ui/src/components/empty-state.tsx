import type { ReactNode } from 'react';
import { cn } from '../cn';

const ICONS = {
  inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z',
  search: 'M21 21l-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',
  check: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4L12 14l-3-3',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
} as const;

/** What a list shows when it has nothing yet: a quiet icon, one sentence of what to do, and the action. */
export function EmptyState({
  icon = 'inbox',
  title,
  children,
  action,
  className,
}: {
  icon?: keyof typeof ICONS;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex animate-fade-up flex-col items-center gap-3 px-4 py-10 text-center', className)}>
      <span className="flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary ring-8 ring-primary-soft/50">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
          <path d={ICONS[icon]} />
        </svg>
      </span>
      <p className="text-[15px] font-bold text-ink">{title}</p>
      {children ? <div className="max-w-sm text-sm text-secondary">{children}</div> : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
