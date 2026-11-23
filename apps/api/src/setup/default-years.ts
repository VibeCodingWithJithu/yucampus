import type { Term } from '@yucampus/types';

/** One academic year as stored: 1 July to 30 June, with an odd and an even semester. */
export interface DefaultYear {
  label: string;
  startDate: Date;
  endDate: Date;
  status: 'current' | 'next';
  terms: Term[];
}

function yearFrom(first: number, status: DefaultYear['status']): DefaultYear {
  return {
    label: `${first}-${String(first + 1).slice(2)}`,
    startDate: new Date(`${first}-07-01`),
    endDate: new Date(`${first + 1}-06-30`),
    status,
    terms: [
      { name: 'Odd semester', start: `${first}-07-01`, end: `${first}-12-31` },
      { name: 'Even semester', start: `${first + 1}-01-01`, end: `${first + 1}-06-30` },
    ],
  };
}

/**
 * The current and next academic year for a college that has none yet (decided 2026-11-23): July to June, as in
 * the sample college. "Today" is the date in India; from July the new year has started.
 */
export function defaultYears(now = new Date()): [DefaultYear, DefaultYear] {
  const india = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const first = india.getUTCMonth() >= 6 ? india.getUTCFullYear() : india.getUTCFullYear() - 1;
  return [yearFrom(first, 'current'), yearFrom(first + 1, 'next')];
}
