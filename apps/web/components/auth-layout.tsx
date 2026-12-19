import { Logo } from '@yucampus/ui';
import Link from 'next/link';
import type { ReactNode } from 'react';

const HIGHLIGHTS = [
  { icon: 'M12 16V4M7 9l5-5 5 5M4 20h16', text: 'Faculty upload evidence from any phone' },
  { icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 12l3 3 5-6', text: 'IQAC reviews and approves in one queue' },
  { icon: 'M4 20V10M10 20V4M16 20v-8M2 20h20', text: 'Readiness for every criterion, all year' },
  { icon: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5', text: 'Data sheets, reports and evidence packs' },
];

/** Sign-in, forgot-password and choose-password pages: the brand panel and one narrow column. */
export function AuthLayout({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-wrap bg-bg">
      <section
        aria-label="About YuCampus"
        className="relative flex flex-[1_1_480px] flex-col justify-between gap-10 overflow-hidden bg-brand-gradient p-6 text-white sm:p-14"
      >
        {/* Decorative light: two soft glows and a faint dot grid. */}
        <span aria-hidden="true" className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-teal-light/25 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-white/10 blur-3xl" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.10)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
        />

        <div className="relative animate-fade-in">
          <Logo onDark size="lg" />
        </div>
        <div className="relative flex max-w-[520px] flex-col gap-6">
          <p className="animate-fade-up text-3xl leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-[44px]">
            Your campus, always accreditation-ready.
          </p>
          <p className="animate-fade-up text-[17px] leading-[1.55] text-on-primary-muted [animation-delay:60ms]">
            NAAC, NBA, NIRF and AISHE data in one place, collected once and reused everywhere.
          </p>
          <ul className="stagger flex flex-col gap-2.5">
            {HIGHLIGHTS.map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-[15px] font-medium">
                <span className="flex size-9 flex-none items-center justify-center rounded-control bg-white/12 ring-1 ring-white/20 backdrop-blur-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px]">
                    <path d={item.icon} />
                  </svg>
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <span className="relative flex items-center gap-2 text-[13px] text-on-primary-muted">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          Data stored securely in India
        </span>
      </section>

      <main className="flex flex-[1_1_480px] items-center justify-center bg-[radial-gradient(600px_300px_at_70%_0%,rgb(43_57_144/0.06),transparent)] px-4 py-12 sm:px-6">
        <div className="flex w-full max-w-[460px] animate-scale-in flex-col gap-5 rounded-card border border-border/80 bg-surface p-6 shadow-lift sm:p-8">
          <div>
            <h1 className="text-[28px] font-extrabold tracking-[-0.02em]">{title}</h1>
            {description ? <p className="mt-1.5 text-[15px] text-muted">{description}</p> : null}
          </div>
          {children}
          <p className="border-t border-row pt-4 text-center text-xs text-muted">
            By signing in you agree to the <Link href="/legal/terms">Terms of Use</Link> and the{' '}
            <Link href="/legal/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
