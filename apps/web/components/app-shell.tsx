'use client';

import { Card, LogoMark } from '@yucampus/ui';
import { canOpenSection } from '@yucampus/types';
import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { NAV } from '@/lib/nav';
import { signInFor } from '@/lib/next-path';
import { AppSidebar } from './app-sidebar';
import { ConsentGate } from './consent-gate';
import { BottomNav } from './bottom-nav';
import { useAuth } from './auth-provider';
import { PageHeader } from './page-header';

/** Wraps every signed-in screen: sends signed-out visitors to sign-in and hides sections a role may not open. */
export function AppShell({ children }: { children: ReactNode }) {
  const { status, user, roles, grants } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === 'signedOut') router.replace(signInFor(pathname, window.location.search));
  }, [status, router, pathname]);

  if (status !== 'signedIn') {
    return (
      <div role="status" className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg text-muted">
        <span className="animate-pulse"><LogoMark size={48} /></span>
        <span className="text-sm font-medium">Opening YuCampus…</span>
      </div>
    );
  }

  // Terms of Use and Privacy Policy first (DPDP consent, decided 2026-12-19).
  if (user && !user.termsAccepted) return <ConsentGate />;

  const current = NAV.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  const allowed = !current || canOpenSection(grants, current.section);

  return (
    <div className="flex min-h-screen flex-col bg-bg lg:flex-row">
      <AppSidebar user={user} roles={roles} grants={grants} />
      {/* A faint indigo-to-teal glow at the top of the page (docs/DESIGN_SYSTEM.md, 2026-12-19). */}
      <main
        key={pathname}
        className="relative flex min-w-0 flex-1 animate-fade-up flex-col gap-6 bg-[radial-gradient(900px_280px_at_20%_-80px,rgb(43_57_144/0.07),transparent),radial-gradient(700px_240px_at_90%_-60px,rgb(14_112_104/0.06),transparent)] p-4 pb-28 sm:p-8 sm:pb-28 lg:pb-8"
      >
        {allowed ? (
          children
        ) : (
          <>
            <PageHeader title={current.label} />
            <Card>
              <h2 className="text-[17px] font-bold">You do not have access to this page</h2>
              <p className="mt-1.5 max-w-prose text-secondary">
                Your role does not include {current.label}. Ask your college admin if you need it.
              </p>
            </Card>
          </>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
