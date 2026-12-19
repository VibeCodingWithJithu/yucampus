import { Logo, buttonClasses, cn } from '@yucampus/ui';
import type { Metadata } from 'next';
import { ROOT_DOMAIN } from '@/lib/tenant';
import Link from 'next/link';

// The product page (decided 2026-11-17): shown at the root of yucampus.<rootDomain> through a rewrite in
// next.config.ts. Content follows the YuCampus brochure (2026-11), limited to what is built: no made-up
// numbers, customers or testimonials, no NAAC/NBA/NIRF/AISHE logos (names only), and nothing that is not
// built yet (no billing, SMS, WhatsApp or AI on this page — docs/PRODUCT.md). Screens are the approved
// designs with sample data and say so.

export const metadata: Metadata = {
  title: { absolute: 'YuCampus · Accreditation workspace for colleges' },
  description:
    'YuCampus keeps NAAC, NBA, NIRF and AISHE evidence and data in one place for Indian colleges, collected once and reused everywhere.',
};

const DEMO_MAIL = 'mailto:info@yubhiantechnologies.in?subject=YuCampus%20demo&body=College%20name%3A%0ACity%3A%0APhone%3A%0A';
const PHONE = '+91 8179728108';

const FRAMEWORKS = ['NAAC', 'NBA', 'NIRF', 'AISHE'];

const PILLARS = [
  { title: 'Collect once', text: 'Enter data one time and reuse it in every report.', bar: 'bg-primary' },
  { title: 'Checked before it counts', text: 'HODs and IQAC approve each document before it reaches a report.', bar: 'bg-teal' },
  { title: 'Export with confidence', text: 'Portal-ready files, checked for gaps before you submit.', bar: 'bg-amber' },
];

const BEFORE = [
  'Evidence scattered across emails, drives and chats',
  'Months of manual formatting before every submission',
  'The same numbers typed again for NAAC, NBA and NIRF',
  'Gaps found only days before the deadline',
  'Hard to keep up with changing formats and rules',
];

const AFTER = [
  'Every document in one searchable, organised place',
  'Data sheets and reports in the order of the current formats',
  'Data entered once and reused across every framework',
  'Live readiness tracking shows gaps months early',
  'Formats updated by our team when rules change',
];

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
    text: 'Programme and course outcomes, CO–PO mapping, attainment and the SAR, per programme and NBA format.',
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
    text: 'Excel data sheets in the order of the current formats, Word and PDF reports, and ZIP evidence packs.',
  },
];

const COMING_NEXT = ['Placements', 'Examinations', 'Alumni', 'AICTE approval data', 'NBA outcomes setup', 'Peer team visit kit'];

const STEPS = [
  { title: 'Set up once', text: 'Your departments, programmes, academic years and people.' },
  { title: 'Collect all year', text: 'Faculty and staff upload evidence from a phone or computer and fill registers as things happen.' },
  { title: 'Review and track', text: 'IQAC approves evidence and watches readiness by criterion and department.' },
  { title: 'Export and submit', text: 'Fix the flagged gaps, then download data sheets, reports and evidence packs to check with your IQAC and submit.' },
];

type Shot = { src: string; title: string; caption: string; width: number; height: number };
const SCREENS: Shot[] = [
  { src: '/welcome/evidence-library.webp', title: 'Evidence library', caption: 'Every document searchable by year, criterion and department.', width: 946, height: 585 },
  { src: '/welcome/co-po-mapping.webp', title: 'NBA mapping', caption: 'CO–PO grid with attainment calculated automatically.', width: 949, height: 629 },
  { src: '/welcome/reports.webp', title: 'Reports and export', caption: 'Pick SSR, AQAR, SAR, NIRF or AISHE, fix flagged gaps, and download files ready for your IQAC to check.', width: 1944, height: 655 },
  { src: '/welcome/nirf-readiness.webp', title: 'NIRF readiness', caption: 'Parameter progress and cross-portal consistency checks.', width: 949, height: 585 },
  { src: '/welcome/tasks.webp', title: 'Tasks', caption: 'Templates, deadlines and an approval board.', width: 946, height: 583 },
];

const YEAR = [
  { when: 'Jul', title: 'Set up the year', text: 'Departments, users and task templates carry forward.', tone: 'edge' },
  { when: 'Monthly', title: 'Collect as you go', text: 'Departments upload evidence; reminders do the chasing.', tone: 'soft' },
  { when: 'Oct', title: 'Internal audit', text: 'Use the live readiness view instead of a paper checklist.', tone: 'soft' },
  { when: 'Dec', title: 'AQAR', text: 'Fix flagged gaps, then export in the current format.', tone: 'report' },
  { when: 'Jan', title: 'NIRF', text: 'Data sheets created from the same records.', tone: 'report' },
  { when: 'Mar', title: 'NBA SAR', text: 'Attainment already calculated from your mappings.', tone: 'report' },
  { when: 'Jun', title: 'Close the year', text: 'Lock it and start the next year.', tone: 'edge' },
] as const;

const ROLES = [
  { role: 'Principal or Dean', text: 'Accreditation health of the whole institution on one screen.' },
  { role: 'IQAC coordinator', text: 'Tasks, reviews, readiness tracking and reports in one place.' },
  { role: 'Heads of department', text: 'Department progress, pending work and reminders.' },
  { role: 'NBA and NIRF coordinators', text: 'CO–PO mapping, attainment and ranking data, calculated for you.' },
  { role: 'Faculty', text: 'Upload evidence from a phone in seconds. No formats to learn.' },
];

const TRUST = [
  'Data stored in India',
  'Each college sees only its own data',
  'Sign in with email, Google or Microsoft',
  'Audit log of who changed what',
  'Regular backups of data and files',
  'Works on phone and computer',
];

const ONBOARDING = [
  { when: 'Week 1', title: 'Online demo', text: 'A short video call to show YuCampus and understand your process.' },
  { when: 'Week 2', title: 'Setup', text: 'We set up your departments, programmes and people with you.' },
  { when: 'Week 3', title: 'Training', text: 'Short online sessions for each role over video call.' },
  { when: 'Week 4', title: 'Go live', text: 'First tasks assigned and uploads begin.' },
];

const NEEDS = ['List of departments and programmes', 'Staff list with roles (Excel is fine)', 'One IQAC contact person', 'Your last AQAR or SSR, if available'];

const WORKS_WITH = ['Excel import and export', 'Email', 'Google sign-in', 'Microsoft sign-in', 'Word and PDF reports', 'Phone and computer'];

const SUPPORT = [
  { title: 'Online training', text: 'Live video sessions, role by role' },
  { title: 'Help by email and phone', text: 'Quick answers from our team' },
  { title: 'Format updates', text: 'When NAAC, NBA or NIRF change' },
  { title: 'Yearly review', text: 'We help you plan the next cycle' },
];

const FAQ = [
  {
    q: 'Is our data safe?',
    a: 'It is stored on servers in India. Each person sees only what their role allows, every change is recorded in an audit log, and you can download your registers, evidence and audit log at any time.',
  },
  { q: 'Do we need an IT team?', a: 'No. YuCampus runs in a web browser on computers and phones. We handle hosting, updates and backups.' },
  {
    q: 'Does it replace our ERP?',
    a: 'No. It works alongside your ERP. Data can come in from Excel, so the same numbers are not typed twice.',
  },
  {
    q: 'What if NAAC or NBA change formats?',
    a: 'Criteria and formats are kept as templates that our team updates centrally, so every college gets the new format without extra work.',
  },
  {
    q: 'Will faculty find it difficult?',
    a: 'Faculty mainly upload documents from their phone against the task they were given. Training takes minutes.',
  },
  {
    q: 'How much does it cost?',
    a: 'Simple yearly plans, priced by college size and the modules you choose. No installation cost, no servers to buy, and updates included. Start with a free online demo.',
  },
];

function Screen({ shot, priority = false, className }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <a
      href={shot.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${shot.title}: open full size`}
      className={cn('block overflow-hidden rounded-card border border-border bg-surface shadow-[0_18px_48px_rgba(15,23,60,0.14)]', className)}
    >
      {/* Pre-sized WebP files in /public; next/image adds nothing for these. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot.src}
        alt={`${shot.title} screen with sample data`}
        width={shot.width}
        height={shot.height}
        loading={priority ? 'eager' : 'lazy'}
        className="block h-auto w-full"
      />
    </a>
  );
}

function SectionTitle({ eyebrow, title, id, intro }: { eyebrow: string; title: string; id: string; intro?: string }) {
  return (
    <div className="flex max-w-[720px] flex-col gap-2">
      <p className="text-[13px] font-bold tracking-[0.08em] text-amber-strong uppercase">{eyebrow}</p>
      <h2 id={id} className="scroll-mt-24 text-[28px] leading-[1.15] font-extrabold tracking-[-0.01em] sm:text-[38px]">
        {title}
      </h2>
      {intro && <p className="text-[16px] leading-[1.55] text-secondary">{intro}</p>}
    </div>
  );
}

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-border bg-surface">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          {/* The logo goes back to the top of this page (yucampus.<domain> → /welcome). */}
          <a href="/" aria-label="YuCampus home" className="rounded-control">
            <Logo />
          </a>
          <nav aria-label="Page sections" className="hidden items-center gap-6 text-sm font-semibold text-secondary lg:flex">
            <a href="#features" className="hover:text-ink">What&apos;s inside</a>
            <a href="#how" className="hover:text-ink">How it works</a>
            <a href="#screens" className="hover:text-ink">Screens</a>
            <a href="#start" className="hover:text-ink">Getting started</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
          </nav>
          <a href={DEMO_MAIL} className={buttonClasses()}>
            Book a demo
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-primary text-white">
          <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="flex flex-col gap-6">
              <h1 className="text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[54px] lg:text-[46px] xl:text-[52px]">
                Your campus, always accreditation-ready.
              </h1>
              <p className="max-w-[560px] text-[17px] leading-[1.55] text-on-primary-muted sm:text-[19px]">
                One platform for NAAC, NBA, NIRF and AISHE. Collect evidence all year, reuse data everywhere, and export
                reports in the current formats, so the last weeks before a deadline are not a rush.
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Frameworks covered">
                {FRAMEWORKS.map((f) => (
                  <li key={f} className="rounded-full bg-white/12 px-4 py-1.5 text-[15px] font-bold">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a href={DEMO_MAIL} className={buttonClasses({ variant: 'secondary', size: 'lg' })}>
                  Book a free demo
                </a>
                <a href="#how" className={cn(buttonClasses({ variant: 'ghost', size: 'lg' }), 'text-white hover:bg-white/10')}>
                  See how it works
                </a>
              </div>
            </div>
            <figure className="flex flex-col gap-2">
              <Screen shot={{ src: '/welcome/dashboard.webp', title: 'Accreditation overview', caption: '', width: 1944, height: 1196 }} priority />
              <figcaption className="text-right text-[13px] text-on-primary-muted">Screens show sample data</figcaption>
            </figure>
          </div>
        </section>

        {/* Pillars */}
        <section aria-label="What YuCampus promises" className="mx-auto max-w-[1160px] px-4 pt-12 sm:px-8">
          <ul className="grid gap-8 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <li key={p.title} className="flex flex-col gap-2">
                <span aria-hidden="true" className={cn('h-1 w-full rounded-full', p.bar)} />
                <h2 className="mt-2 text-[20px] font-bold">{p.title}</h2>
                <p className="text-[15px] leading-[1.55] text-secondary">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Why */}
        <section aria-labelledby="why" className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
          <SectionTitle eyebrow="Why YuCampus" id="why" title="Accreditation work, without the last-minute rush" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-card bg-red-soft p-6 sm:p-8">
              <h3 className="text-[18px] font-bold text-red-strong">Today in many colleges</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {BEFORE.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.5]">
                    <span aria-hidden="true" className="font-bold text-red-strong">✕</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card bg-primary-soft p-6 sm:p-8">
              <h3 className="text-[18px] font-bold text-primary">With YuCampus</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {AFTER.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.5]">
                    <span aria-hidden="true" className="font-bold text-teal-strong">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Everything inside */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-20 border-y border-border bg-surface">
          <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
            <SectionTitle
              eyebrow="What's inside"
              id="features-title"
              title="Everything in one platform"
              intro="Start with the modules you need today. Add more any time, on the same data."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map(({ title, text }) => (
                <li key={title} className="flex flex-col gap-2 rounded-card border border-border bg-bg p-5">
                  <h3 className="text-[16px] font-bold">{title}</h3>
                  <p className="text-sm leading-[1.55] text-secondary">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-2 rounded-card border border-dashed border-border px-5 py-4">
              <span className="mr-2 text-sm font-bold">Coming next on the same platform:</span>
              {COMING_NEXT.map((c) => (
                <span key={c} className="rounded-full bg-amber-soft px-3 py-1 text-sm font-semibold text-amber-strong">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="mx-auto max-w-[1160px] scroll-mt-20 px-4 py-16 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div>
              <SectionTitle eyebrow="How it works" id="how-title" title="Set up once, ready all year" />
              <ol className="mt-8 flex flex-col gap-6">
                {STEPS.map(({ title, text }, index) => (
                  <li key={title} className="flex gap-4">
                    <span aria-hidden="true" className="flex h-11 w-11 flex-none items-center justify-center rounded-control bg-primary text-[16px] font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-bold">{title}</h3>
                      <p className="mt-1 text-[15px] leading-[1.55] text-secondary">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="mx-auto flex w-full max-w-[280px] flex-col gap-3">
              <Screen shot={{ src: '/welcome/faculty-app.webp', title: 'On a phone', caption: '', width: 632, height: 1330 }} className="rounded-[36px]" />
              <figcaption className="text-center text-sm text-secondary">On a phone: faculty see their tasks and upload in seconds.</figcaption>
            </figure>
          </div>
        </section>

        {/* Screens */}
        <section id="screens" aria-labelledby="screens-title" className="scroll-mt-20 bg-[#0F173C] text-white">
          <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
            <div className="flex max-w-[720px] flex-col gap-2">
              <p className="text-[13px] font-bold tracking-[0.08em] text-teal-light uppercase">See it in action</p>
              <h2 id="screens-title" className="text-[28px] leading-[1.15] font-extrabold sm:text-[38px]">
                Real screens, designed for busy colleges
              </h2>
              <p className="text-[15px] text-on-primary-muted">Select a screen to see it full size. Screens show sample data.</p>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2">
              {SCREENS.map((s) => (
                <figure key={s.src} className={cn('flex flex-col gap-3', s.width / s.height > 2.2 && 'md:col-span-2')}>
                  <Screen shot={s} />
                  <figcaption className="text-[15px] text-on-primary-muted">
                    <strong className="text-white">{s.title}.</strong> {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* A year with YuCampus + enter once */}
        <section aria-labelledby="year" className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionTitle eyebrow="Always ready, not just at deadline time" id="year" title="A year with YuCampus" />
              <ol className="relative mt-8 flex flex-col gap-5">
                <span aria-hidden="true" className="absolute top-4 bottom-4 left-[38px] border-l-2 border-dashed border-border" />
                {YEAR.map((y) => (
                  <li key={y.title} className="relative flex items-start gap-4">
                    <span
                      className={cn(
                        'w-[78px] flex-none rounded-full py-2 text-center text-sm font-bold',
                        y.tone === 'edge' && 'bg-primary text-white',
                        y.tone === 'soft' && 'bg-primary-soft text-primary',
                        y.tone === 'report' && 'bg-amber-soft text-amber-strong',
                      )}
                    >
                      {y.when}
                    </span>
                    <span className="pt-1">
                      <span className="block text-[16px] font-bold">{y.title}</span>
                      <span className="block text-sm leading-[1.5] text-secondary">{y.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm text-muted">Months are an example. YuCampus follows your institution&apos;s own calendar.</p>
            </div>
            <div className="self-center rounded-card border border-border bg-surface p-6 sm:p-8">
              <h3 className="text-[22px] font-extrabold">Enter once, used everywhere</h3>
              <div className="mt-6 grid grid-cols-1 items-center justify-items-center gap-3 min-[375px]:grid-cols-[1fr_auto_1fr] min-[375px]:justify-items-stretch">
                <ul className="flex w-full flex-col gap-3">
                  {['NAAC SSR and AQAR', 'NBA SAR'].map((o) => (
                    <li key={o} className="rounded-control border border-border bg-bg px-2 py-3 text-center text-sm font-bold">{o}</li>
                  ))}
                </ul>
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-primary px-3 text-center text-white ring-8 ring-primary-soft sm:h-40 sm:w-40">
                  <span className="text-[15px] leading-tight font-extrabold sm:text-[18px]">Your data registers</span>
                  <span className="mt-1 text-xs leading-snug text-on-primary-muted">faculty · students · research · activities · finance</span>
                </div>
                <ul className="flex w-full flex-col gap-3">
                  {['NIRF data sheets', 'AISHE survey'].map((o) => (
                    <li key={o} className="rounded-control border border-border bg-bg px-2 py-3 text-center text-sm font-bold">{o}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-6 text-[15px] leading-[1.55] text-secondary">
                The same faculty count, placement figures and research list feed every report, so numbers match across portals.
              </p>
            </div>
          </div>
        </section>

        {/* Roles + trust */}
        <section aria-labelledby="roles" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
            <SectionTitle eyebrow="For everyone on campus" id="roles" title="Built for every role" />
            <dl className="mt-8 overflow-hidden rounded-card border border-border">
              {ROLES.map((r, i) => (
                <div key={r.role} className={cn('grid gap-1 px-5 py-4 sm:grid-cols-[240px_1fr] sm:gap-6', i > 0 && 'border-t border-border')}>
                  <dt className="font-bold text-primary">{r.role}</dt>
                  <dd className="text-[15px] text-secondary">{r.text}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-12 text-[22px] font-extrabold">Why colleges can trust it</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TRUST.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-card border border-border bg-bg p-4 text-[15px] font-semibold">
                  <span aria-hidden="true" className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Getting started */}
        <section id="start" aria-labelledby="start-title" className="mx-auto max-w-[1160px] scroll-mt-20 px-4 py-16 sm:px-8">
          <SectionTitle
            eyebrow="Getting started"
            id="start-title"
            title="Up and running in about a month"
            intro="A typical onboarding plan, done fully online. We do the heavy lifting with your team."
          />
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING.map((s, i) => (
              <li key={s.when} className="flex flex-col gap-1">
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-[16px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="mt-3 text-sm font-bold text-amber-strong">{s.when}</span>
                <h3 className="text-[18px] font-bold">{s.title}</h3>
                <span className="text-sm leading-[1.55] text-secondary">{s.text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-card border border-border bg-surface p-6">
              <h3 className="text-[18px] font-bold">What we need from you</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {NEEDS.map((n) => (
                  <li key={n} className="flex gap-3 text-[15px] text-secondary">
                    <span aria-hidden="true" className="text-primary">→</span>
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-border bg-surface p-6">
              <h3 className="text-[18px] font-bold">Works with what you use</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {WORKS_WITH.map((w) => (
                  <li key={w} className="rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">{w}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-5 rounded-card bg-teal-soft p-6">
            <h3 className="text-[18px] font-bold text-teal-strong">Support that stays with you</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SUPPORT.map((s) => (
                <li key={s.title} className="rounded-control bg-surface p-4">
                  <h4 className="block font-bold">{s.title}</h4>
                  <span className="block text-sm text-secondary">{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-t border-border bg-surface">
          <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
            <SectionTitle eyebrow="Good questions" id="faq-title" title="What colleges usually ask us" />
            <dl className="mt-8 grid gap-4 md:grid-cols-2">
              {FAQ.map((f) => (
                <div key={f.q} className="rounded-card bg-bg p-5">
                  <dt className="font-bold">
                    <span aria-hidden="true" className="mr-2 text-amber-strong">Q</span>
                    {f.q}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-[1.55] text-secondary">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Demo */}
        <section aria-labelledby="cta" className="mx-auto max-w-[1160px] px-4 py-16 sm:px-8">
          <div className="flex flex-col gap-6 rounded-card bg-primary p-6 text-white sm:p-10">
            <p className="text-[13px] font-bold tracking-[0.08em] text-teal-light uppercase">Next step</p>
            <h2 id="cta" className="text-[26px] font-extrabold sm:text-[34px]">
              See YuCampus in a short online demo
            </h2>
            <p className="max-w-[640px] text-[16px] leading-[1.55] text-on-primary-muted">
              We walk you through a demo college on Google Meet or Zoom, answer your IQAC team&apos;s questions, and
              understand what your college needs. No travel, no commitment.
            </p>
            <ol className="grid gap-3 sm:grid-cols-3">
              {['Online demo', 'Meeting with your team', 'Access to the app and guides'].map((s, i) => (
                <li key={s} className="rounded-control bg-white/10 px-4 py-3">
                  <span className="block text-xs font-bold text-teal-light">Step {i + 1}</span>
                  <span className="block font-bold">{s}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center gap-4">
              <a href={DEMO_MAIL} className={buttonClasses({ variant: 'secondary', size: 'lg' })}>
                Book a free demo
              </a>
              <a href={`tel:${PHONE.replace(/\s+/g, '')}`} className="font-semibold text-white underline underline-offset-4">
                {PHONE}
              </a>
              <a href="mailto:info@yubhiantechnologies.in" className="font-semibold text-white underline underline-offset-4">
                info@yubhiantechnologies.in
              </a>
            </div>
            <p className="max-w-[720px] text-[18px] leading-[1.45] font-bold">
              We set it up with you online, train your team over video call, and keep every format current. You focus on
              quality, not paperwork.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-2 px-4 py-6 text-[13px] text-muted sm:px-8">
          <p>
            Already using YuCampus? Open your college&apos;s own address, such as <span className="font-semibold">yourcollege.{ROOT_DOMAIN}</span>
          </p>
          <p>
            YuCampus is a product of{' '}
            <a href="https://yubhiantechnologies.in" className="font-semibold text-primary">
              Yubhian Technologies LLP
            </a>{' '}
            · <a href="mailto:info@yubhiantechnologies.in" className="font-semibold text-primary">info@yubhiantechnologies.in</a> · {PHONE}
          </p>
          <p>
            NAAC, NBA, NIRF and AISHE are names of their respective bodies. YuCampus is independent and not affiliated with
            them. Screens show sample data.
          </p>
          <p>
            <Link href="/legal/terms" className="font-semibold text-primary">Terms of Use</Link> ·{' '}
            <Link href="/legal/privacy" className="font-semibold text-primary">Privacy Policy</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
