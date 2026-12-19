import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthLayout } from '@/components/auth-layout';
import { ResetPasswordForm } from './reset-password-form';
import { LoadingBlock } from '@yucampus/ui';

export const metadata: Metadata = { title: 'Choose a password' };

export default function ResetPasswordPage() {
  return (
    <AuthLayout title="Choose a password">
      <Suspense fallback={<LoadingBlock />}>
        <ResetPasswordForm />
      </Suspense>
    </AuthLayout>
  );
}
