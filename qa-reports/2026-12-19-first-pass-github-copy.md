# YuCampus QA report, 19 Dec 2026 (first pass, code reading only)

Commit: 262acf4 on GitHub (VibeCodingWithJithu/yucampus, 8 Dec 2026). The laptop copy may be newer.
Method: read the code and docs; nothing was installed or run, and the live site could not be opened from here.
So API calls, screens in a browser, typecheck and tests are all "Not checked" in this pass.

## Verdict
Ready after fixes, as far as code reading shows. High 2, Medium 4, Low 1.
The code is in good shape overall: global sign-in and permission guards, row-level security through forTenant(),
Zod on every input, rate limits, audit log, 25 API test files including tenant isolation, no console.log, no TODOs,
only 2 uses of `any`.

## Findings

### H1 CI was failing on main
- Severity: High · Area: G1
- Where: GitHub Actions "CI / check", run for 14ce1b7 on 8 Dec 2026 failed (5 annotations); earlier runs on
  3 Dec and 30 Oct also failed. A later run for 262acf4 was not visible from here.
- Why it matters: a red build means typecheck, tests or migrations may be broken in what you would deploy.
- Fix: open the run, fix the 5 annotations, and deploy only a green commit.

### H2 Pitch claims features the code does not have yet
- Severity: High · Area: M1, M2
- Where: the YuCampus page on yubhiantechnologies.in, as summarised on 17 Dec, lists AI reading certificates,
  suggesting criteria and WhatsApp reminders; check the email drafts for the same. In code: no AI service (apps/ has only api and web), WhatsApp is switched off
  (apps/api/src/notifications/notifications.service.ts:173), and mobile OTP refuses in production
  (apps/api/src/auth/otp-sender.ts:21). The duplicate check is built (exact same file, evidence.service.ts:761).
- Why it matters: a college that books a demo will ask for these first.
- Fix: in emails and on the site, say what is built (evidence upload from phones, IQAC review, readiness,
  exports, in-app and email reminders, exact-duplicate check). The in-app product page (/welcome) already does.

### M1 Task board can hide open tasks once a college has more than 500 tasks
- Severity: Medium · Area: L3
- Where: apps/api/src/tasks/tasks.service.ts:88 and 92-93
- What happens: the query takes the first 500 tasks by due date (oldest first), then drops approved tasks older
  than 60 days in memory. Old finished tasks fill the 500, so newer open tasks never reach the board, with no
  message.
- Fix: put the 60-day rule in the database where clause, and page the board or show "N of M".

### M2 Dashboard says "Nothing is waiting for you" while loading or after an error
- Severity: Medium · Area: U7
- Where: apps/web/app/(app)/dashboard/dashboard-home.tsx:45 (also no loading or error state on this card)
- What happens: until /review/queue answers, or if it fails, an IQAC user reads that nothing needs approval.
- Fix: show "Loading…" while pending and an error notice on failure; the empty text only when total is 0.

### M3 No automated tests for the web app
- Severity: Medium · Area: C, U, X
- Where: no test files under apps/web or packages/ui; Playwright is planned in docs/ARCHITECTURE.md but not set up.
- Why it matters: role-based screens, pagination and forms are only checked by hand.
- Fix: add Playwright smoke tests per role (sign in, open each allowed section, a hidden section is refused).

### M4 PDF exports replace Telugu and Hindi characters
- Severity: Medium · Area: D7
- Where: apps/api/src/reports/render-pdf.ts:10 (built-in Helvetica covers Western European text only)
- Why it matters: names or titles in Indian scripts come out wrong in the PDF; Word keeps them.
- Fix: embed a Noto Sans font (Telugu, Devanagari) in pdfkit, or tell colleges to use the Word file.

### L1 Stale placeholder route list
- Severity: Low · Area: C4
- Where: apps/web/app/(app)/[section]/page.tsx:14
- What happens: BUILT lists 6 sections, but all 14 now have real screens, so the "Coming soon" route still
  generates params for built sections.
- Fix: remove the placeholder route or update the list.

## Not checked in this pass
Typecheck, tests, every API call per role, cross-college requests, screens at 390 and 1440px, accessibility in a
browser, report figures against hand calculations, deployment settings. The agent covers these on your laptop.
