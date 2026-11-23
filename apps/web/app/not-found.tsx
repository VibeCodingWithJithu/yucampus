import { buttonClasses } from '@yucampus/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthLayout } from '@/components/auth-layout';

export const metadata: Metadata = { title: 'Page not found' };

/** Any address the app does not know (decided 2026-11-23: a YuCampus page, not the framework's plain 404). */
export default function NotFound() {
  return (
    <AuthLayout title="Page not found" description="This address does not match any page in YuCampus. Check it for typing mistakes.">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/dashboard" className={buttonClasses({ size: 'lg' })}>
          Go to the dashboard
        </Link>
        <Link href="/login" className={buttonClasses({ size: 'lg', variant: 'secondary' })}>
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
