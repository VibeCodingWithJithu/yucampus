'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '../cn';

type Tone = 'brand' | 'good' | 'attention' | 'problem' | 'neutral';

const FILLS: Record<Tone, string> = {
  brand: 'bg-brand-gradient',
  good: 'bg-teal',
  attention: 'bg-amber-fill',
  problem: 'bg-red',
  neutral: 'bg-primary',
};

/** A progress bar that grows from zero the first time it shows. The label is read out with the value. */
export function ProgressBar({ value, tone = 'brand', label, className }: { value: number; tone?: Tone; label: string; className?: string }) {
  const percent = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      className={cn('h-2.5 w-full overflow-hidden rounded-full bg-track', className)}
    >
      <div className={cn('h-full origin-left animate-grow-x rounded-full', FILLS[tone])} style={{ width: `${percent}%` }} />
    </div>
  );
}

/** A number that counts up to its value (600 ms) the first time it shows; instant for "reduce motion". */
export function CountUp({ value, suffix = '', className }: { value: number; suffix?: string; className?: string }) {
  const [shown, setShown] = useState(value);
  const first = useRef(true);
  useEffect(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!first.current || reduce || value === 0) {
      setShown(value);
      return;
    }
    first.current = false;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 600);
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <span className={cn('tabular-nums', className)}>
      {shown.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
