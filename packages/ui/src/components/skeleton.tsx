import { cn } from '../cn';

/** A shimmering placeholder shaped like the content that is on its way. Hidden from screen readers. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block animate-shimmer rounded-control bg-[linear-gradient(90deg,#eceef5_25%,#f6f7fb_50%,#eceef5_75%)] bg-[length:200%_100%]',
        className,
      )}
    />
  );
}

/** A loading block for a card or list: a few lines of skeleton, announced once as "Loading". */
export function LoadingBlock({ lines = 3, label = 'Loading', className }: { lines?: number; label?: string; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={cn('flex flex-col gap-3 py-1', className)}>
      <span className="sr-only">{label}…</span>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} className={cn('h-4', index === 0 ? 'w-2/5' : index === lines - 1 ? 'w-3/5' : 'w-full')} />
      ))}
    </div>
  );
}
