'use client';

import { LEGAL_VERSION } from '@yucampus/types';
import { Button, Checkbox, Logo, Notice } from '@yucampus/ui';
import Link from 'next/link';
import { useState } from 'react';
import { api, errorMessage } from '@/lib/api';
import { useAuth } from './auth-provider';

/**
 * Shown once before the app, and again whenever the documents' version changes (decided 2026-12-19): the person
 * reads the Terms of Use and Privacy Policy and ticks that they accept them. YuCampus records the version and time.
 */
export function ConsentGate() {
  const { user, reloadUser, signOut } = useAuth();
  const [agreed, setAgreed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function accept() {
    setSaving(true);
    setError(null);
    try {
      await api('/auth/consent', { method: 'POST', body: { version: LEGAL_VERSION } });
      await reloadUser();
    } catch (caught) {
      setError(errorMessage(caught));
      setSaving(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg bg-[radial-gradient(700px_320px_at_50%_0%,rgb(43_57_144/0.08),transparent)] px-4 py-12">
      <div className="flex w-full max-w-[520px] animate-scale-in flex-col gap-5 rounded-card border border-border/80 bg-surface p-6 shadow-lift sm:p-8">
        <Logo />
        <div>
          <h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.02em]">
            Welcome{user ? `, ${user.name.split(' ')[0]}` : ''}
          </h1>
          <p className="mt-1.5 text-[15px] text-muted">
            Before you start, please read how YuCampus works and how your college&apos;s data, including yours, is
            looked after.
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          {[
            { href: '/legal/terms', title: 'Terms of Use', text: 'Using your account and the service' },
            { href: '/legal/privacy', title: 'Privacy Policy', text: 'What data is kept, where, and your rights' },
          ].map((doc) => (
            <li key={doc.href}>
              <Link
                href={doc.href}
                target="_blank"
                className="flex min-h-14 items-center justify-between gap-3 rounded-control border border-border px-4 py-3 text-ink no-underline transition-[border-color,background-color] duration-150 hover:border-primary/40 hover:bg-primary-soft/40"
              >
                <span className="flex flex-col">
                  <span className="text-sm font-bold">{doc.title}</span>
                  <span className="text-[13px] text-muted">{doc.text}</span>
                </span>
                <span aria-hidden="true" className="text-primary">
                  ↗
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </Link>
            </li>
          ))}
        </ul>
        <Checkbox
          label="I have read and accept the Terms of Use and the Privacy Policy"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
        />
        {error ? <Notice tone="error">{error}</Notice> : null}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button variant="ghost" onClick={() => void signOut()}>
            Sign out
          </Button>
          <Button size="lg" disabled={!agreed} loading={saving} onClick={() => void accept()}>
            Continue to YuCampus
          </Button>
        </div>
      </div>
    </main>
  );
}
