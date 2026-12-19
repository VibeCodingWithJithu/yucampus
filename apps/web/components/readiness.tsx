import type { ReadinessStatus } from '@yucampus/types';
import { StatusPill, type StatusTone, cn } from '@yucampus/ui';

const STATUS: Record<ReadinessStatus, { label: string; tone: StatusTone; bar: string }> = {
  on_track: { label: 'On track', tone: 'good', bar: 'bg-teal' },
  in_progress: { label: 'In progress', tone: 'neutral', bar: 'bg-primary' },
  needs_attention: { label: 'Needs attention', tone: 'attention', bar: 'bg-amber-fill' },
};

/** Colour plus words (accessibility rule). */
export function ReadinessPill({ status }: { status: ReadinessStatus }) {
  return <StatusPill tone={STATUS[status].tone}>{STATUS[status].label}</StatusPill>;
}

export function ReadinessBar({ percent, status, label }: { percent: number; status: ReadinessStatus; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2.5 overflow-hidden rounded-full bg-track"
    >
      {/* Grows from zero the first time it shows (docs/DESIGN_SYSTEM.md, motion). */}
      <div className={cn('h-full origin-left animate-grow-x rounded-full', STATUS[status].bar)} style={{ width: `${percent}%` }} />
    </div>
  );
}

/** Shown wherever criteria come from a template not checked line by line against the official manual. */
export function UnverifiedNotice({ sourceTitle }: { sourceTitle: string }) {
  return (
    <div
      role="note"
      className="flex animate-fade-up gap-3 rounded-card border border-amber-fill/40 bg-amber-soft px-4 py-3 text-sm text-amber-strong shadow-card"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 size-4 flex-none text-amber-fill">
        <path d="M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      </svg>
      <p>
        <span className="font-bold">Not yet checked against the official manual. </span>
        {sourceTitle} Check the numbers with your IQAC before using them for a submission.
      </p>
    </div>
  );
}
