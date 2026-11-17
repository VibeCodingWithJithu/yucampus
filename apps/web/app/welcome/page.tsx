import { Logo, buttonClasses, cn } from '@yucampus/ui';
import type { Metadata } from 'next';
import { ROOT_DOMAIN } from '@/lib/tenant';

// The product page (decided 2026-11-17): shown at the root of yucampus.<rootDomain> through a rewrite in
// next.config.ts. Only features that are built. No made-up numbers, customers or testimonials, and no
// NAAC/NBA/NIRF/AISHE logos (names only).

export const metadata: Metadata = {
  title: { absolute: 'YuCampus · Accreditation workspace for colleges' },
  description:
    'YuCampus keeps NAAC, NBA, NIRF and AISHE evidence and data in one place for Indian colleges, collected once and reused everywhere.',
};

const DEMO_MAIL = 'mailto:info@yubhiantechnologies.in?subject=YuCampus%20demo&body=College%20name%3A%0ACity%3A%0APhone%3A%0A';

const FEATURES: { title: string; text: string }[] = [
  {
    title: 'NAAC criteria and metrics',
    text: 'Templates for affiliated colleges, autonomous colleges and universities. See every metric, the documents it needs and how ready you are.',
  },
  {
    title: 'Evidence library and review',
    text: 'Faculty upload certificates and documents, even from a phone. HODs and IQAC approve or send back with a reason.',
  },
  {
    title: 'Data registers',
    text: 'Faculty, students, research, activities, infrastructure and finance, entered once and reused for NAAC, NIRF and AISHE.',
  },
  {
    title: 'NBA',
    text: 'Programme and course outcomes, CO–PO mapping and the SAR, per programme and NBA format.',
  },
  {
    title: 'NIRF and AISHE',
    text: 'Data sheets built from your registers, with consistency checks that catch numbers that do not match before you submit.',
  },
  {
    title: 'Tasks and reminders',
    text: 'Assign work by department with due dates. People get reminders in the app and by email.',
  },
  {
    title: 'Surveys and feedback',
    text: 'Student, alumni, employer and parent surveys shared by link or QR code, with results ready for your reports.',
  },
  {
    title: 'Reports and export',
    text: 'Excel data sheets in portal order, Word and PDF reports, and ZIP evidence packs.',
  },
];

const STEPS = [
  { title: 'Set up', text: 'Your departments, programmes, academic years and people.' },
  { title: 'Collect', text: 'Faculty and staff upload evidence and fill registers through the year.' },
  { title: 'Review', text: 'HODs and IQAC check everything and see what is still missing.' },
  { title: 'Export', text: 'Download data sheets, reports and evidence packs when you need them.' },
];

const ROLES = ['IQAC coordinators', 'Principals and management', 'HODs and faculty', 'NBA and NIRF coordinators', 'Office staff'];

const TRUST = [
  'Data stored in India',
  'Each college sees only its own data',
  'Sign in with email, Google or Microsoft',
  'Audit log of who changed what',
];

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Logo />
          <a href={DEMO_MAIL} className={buttonClasses()}>
            Book a demo
          </a>
        </div>
      </header>

      <main>
        <section className="bg-primary text-white">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 py-14 sm:px-8 sm:py-20">
            <h1 className="max-w-[760px] text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-[52px]">
              Your campus, always accreditation-ready.
            </h1>
            <p className="max-w-[640px] text-[17px] leading-[1.55] text-on-primary-muted sm:text-[19px]">
              YuCampus keeps NAAC, NBA, NIRF and AISHE evidence and data in one place, collected once through the year and
              reused everywhere, so the last weeks before a deadline are not a rush.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={DEMO_MAIL} className={buttonClasses({ variant: 'secondary', size: 'lg' })}>
                Book a free demo
              </a>
              <a href="#features" className={cn(buttonClasses({ variant: 'ghost', size: 'lg' }), 'text-white hover:bg-white/10')}>
                See what it does
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="roles" className="mx-auto max-w-[1120px] px-4 py-10 sm:px-8">
          <h2 id="roles" className="text-[13px] font-bold tracking-[0.06em] text-muted uppercase">
            Built for everyone who prepares accreditation
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ROLES.map((role) => (
              <li key={role} className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium">
                {role}
              </li>
            ))}
          </ul>
        </section>

        <section id="features" aria-labelledby="features-title" className="mx-auto max-w-[1120px] px-4 pb-14 sm:px-8">
          <h2 id="features-title" className="text-[26px] font-bold sm:text-[32px]">
            What YuCampus does
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ title, text }) => (
              <li key={title} className="flex flex-col gap-2 rounded-card border border-border bg-surface p-5">
                <h3 className="text-[16px] font-bold">{title}</h3>
                <p className="text-sm leading-[1.55] text-secondary">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-[1120px] px-4 py-14 sm:px-8">
            <h2 id="how" className="text-[26px] font-bold sm:text-[32px]">
              How it works
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(({ title, text }, index) => (
                <li key={title} className="flex flex-col gap-2">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-[16px] font-bold">{title}</h3>
                  <p className="text-sm leading-[1.55] text-secondary">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="trust" className="mx-auto max-w-[1120px] px-4 py-14 sm:px-8">
          <h2 id="trust" className="text-[26px] font-bold sm:text-[32px]">
            Your college&apos;s data, kept safe
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-card border border-border bg-surface p-4 text-[15px] font-semibold">
                <span aria-hidden="true" className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cta" className="mx-auto max-w-[1120px] px-4 pb-16 sm:px-8">
          <div className="flex flex-col items-start gap-4 rounded-card bg-primary p-6 text-white sm:p-10">
            <h2 id="cta" className="text-[24px] font-bold sm:text-[30px]">
              See YuCampus with your own team
            </h2>
            <p className="max-w-[620px] text-[16px] leading-[1.55] text-on-primary-muted">
              We walk you through a demo college online and answer your IQAC team&apos;s questions. Write to
              info@yubhiantechnologies.in with your college name, city and phone number.
            </p>
            <a href={DEMO_MAIL} className={buttonClasses({ variant: 'secondary', size: 'lg' })}>
              Book a free demo
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-4 py-6 text-[13px] text-muted sm:px-8">
          <p>
            Already using YuCampus? Open your college&apos;s own address, such as <span className="font-semibold">yourcollege.{ROOT_DOMAIN}</span>
          </p>
          <p>
            YuCampus is a product of{' '}
            <a href="https://yubhiantechnologies.in" className="font-semibold text-primary">
              Yubhian Technologies LLP
            </a>{' '}
            · <a href="mailto:info@yubhiantechnologies.in" className="font-semibold text-primary">info@yubhiantechnologies.in</a>
          </p>
          <p>
            NAAC, NBA, NIRF and AISHE are names of their respective bodies. YuCampus is independent and not affiliated with
            them.
          </p>
        </div>
      </footer>
    </div>
  );
}
