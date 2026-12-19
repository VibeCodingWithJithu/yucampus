import { LEGAL_VERSION } from '@yucampus/types';
import { Logo } from '@yucampus/ui';
import Link from 'next/link';
import type { ReactNode } from 'react';

/** Shared frame for the Terms of Use and Privacy Policy (drafts until a lawyer has checked them, 2026-12-19). */
export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-border bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" aria-label="YuCampus home" className="rounded-control">
            <Logo />
          </Link>
          <nav aria-label="Legal" className="flex gap-4 text-sm font-semibold">
            <Link href="/legal/terms">Terms</Link>
            <Link href="/legal/privacy">Privacy</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex max-w-3xl animate-fade-up flex-col gap-6 px-4 py-10 sm:px-6">
        <div
          role="note"
          className="rounded-card border border-amber-fill/40 bg-amber-soft px-4 py-3 text-sm text-amber-strong shadow-card"
        >
          <span className="font-bold">Draft for review.</span> This text is a plain-English draft prepared from how YuCampus
          works today. It must be checked by a lawyer before YuCampus is offered to colleges.
        </div>
        <div>
          <h1 className="text-[32px] leading-tight font-extrabold tracking-[-0.02em]">{title}</h1>
          <p className="mt-1 text-sm text-muted">Version {LEGAL_VERSION} · Yubhian Technologies LLP</p>
        </div>
        <article className="flex flex-col gap-6 rounded-card border border-border/80 bg-surface p-6 text-[15px] leading-relaxed text-secondary shadow-card sm:p-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_section]:flex [&_section]:flex-col [&_section]:gap-2 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1">
          {children}
        </article>
      </main>
    </div>
  );
}
