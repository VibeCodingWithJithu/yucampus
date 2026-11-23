import { Card, buttonClasses } from '@yucampus/ui';
import Link from 'next/link';

/** Shown when an address names something that does not exist (or no longer does). */
export function NotFoundCard({ what = 'page', backHref = '/dashboard', backLabel = 'Go to the dashboard' }: { what?: string; backHref?: string; backLabel?: string }) {
  return (
    <Card className="flex flex-col items-start gap-3">
      <p className="text-[15px]">
        This {what} does not exist, or it was removed. Check the address, or go back and open it from the list.
      </p>
      <Link href={backHref} className={buttonClasses({ variant: 'secondary' })}>
        {backLabel}
      </Link>
    </Card>
  );
}
