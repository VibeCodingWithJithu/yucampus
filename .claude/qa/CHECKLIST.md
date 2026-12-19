# YuCampus pre-launch checklist (read by yucampus-qa-reviewer)

Mark each line Pass, Fail (finding id) or Not checked (reason). Same content as the "YuCampus pre-launch QA checklist" doc.

## G. Release gate
- G1 CI green on the commit to deploy (typecheck, tests, migrations match schema.prisma, build).
- G2 Laptop copy and GitHub copy are the same commit.
- G3 No open Critical or High finding.
- G4 Every outreach and website claim is built today (section P).
- G5 Demo college opens; every role signs in; every sidebar section loads.

## C. Code standards
- C1 pnpm typecheck passes in all workspaces.
- C2 No new `any`, `as any`, `@ts-ignore` without a reason comment.
- C3 No console.log in app code (seed/scripts allowed); Nest Logger used.
- C4 No TODO/FIXME in shipped code.
- C5 Shared types/schemas only in packages/types and packages/validation.
- C6 Criteria, metrics, report formats from rules/templates, never hard-coded.
- C7 collegeId always from CurrentUser, never body/query.
- C8 Every tenant query inside prisma.forTenant().
- C9 Services over ~600 lines flagged for splitting.
- C10 Layout follows docs/ARCHITECTURE.md.
- C11 No secrets committed; .env.example complete with placeholders.
- C12 pnpm audit: no High/Critical; lockfile committed.

## A. API functionality (every endpoint)
- A1 Happy path status and shape match Swagger and packages/types.
- A2 Bad input: 400 with plain message, never 500 or stack trace.
- A3 No/expired token: 401; web refreshes once or goes to sign-in.
- A4 Not allowed: 403, not an empty 200.
- A5 Unknown id and other college's id: 404.
- A6 Writes create audit log entries (who, what, when).
- A7 Imports all-or-nothing; dry run lists row errors.
- A8 Slow work runs in BullMQ with progress and retry.
- A9 Uploads via pre-signed URL; download links expire.
- A10 429 on sign-in, OTP, password links, public survey answers.
- A11 /health answers; /health/tls agrees only for existing colleges.

## S. Security, access and visibility per role
Roles: college admin, principal, IQAC, HOD, NBA coord, NIRF coord, faculty, office (docs/PRODUCT.md table).
- S1 Sidebar shows only allowed sections (SECTION_ACCESS).
- S2 Hidden section by address: no data; its API returns 403.
- S3 Disallowed buttons hidden or disabled with reason.
- S4 HOD limited to own department; faculty to own uploads/profile.
- S5 Nobody approves own upload; queue never lists it.
- S6 Only college admin edits the college admin role; nobody removes own manage-users permission.
- S7 Changing email/mobile/roles or Remove access ends sessions.
- S8 Cross-college ids return 404 on every route.
- S9 Platform vs college tokens refused by each other's routes; platform TOTP step required.
- S10 Refresh cookie httpOnly, Secure in prod, SameSite; session cookie unless "Keep me signed in".
- S11 Security headers (HSTS prod, X-Frame-Options, nosniff, Referrer-Policy).
- S12 Public survey links expose only the survey; answer limits hold.

## U. UI design and layout
- U1 Matches design-reference/screens file for the screen.
- U2 Tokens from docs/DESIGN_SYSTEM.md (colours, Plus Jakarta Sans, 8px grid, radius).
- U3 Every status has colour and text label.
- U4 Sidebar 240px, header with breadcrumb, H1, actions.
- U5 390px: no sideways scroll; bottom nav with upload; tables adapt.
- U6 1280/1440px: no stretched text or empty halves.
- U7 Loading, empty and error states; error says what to do; no "nothing here" while loading or on error.
- U8 Long names and Telugu/Hindi text do not break layout.
- U9 Short plain-English copy; no developer words.
- U10 Browser tab title names the screen.
- U11 No NAAC/NBA/NIRF/AISHE/AICTE logos.

## L. Lists, pagination, search, filters
- L1 Growing lists page via API (20-50) or show "N of M".
- L2 Page controls work: next, previous, last, past the end.
- L3 Lists without controls cap safely and say when more exist; no in-memory filter after a take.
- L4 Filter/search resets to page 1 and is kept in the URL.
- L5 Search: empty, spaces, special characters, no results message.
- L6 Stable sort with tie-breaker.
- L7 Counts and totals match the rows behind them.

## F. Forms and validation
- F1 Visible labels; required marked.
- F2 Same Zod schema on web and API.
- F3 Field-level plain errors; focus to first error.
- F4 Submit disabled while saving; no double records.
- F5 Unsaved-change warning where data would be lost.
- F6 Excel import edge cases give clear messages.
- F7 Upload edge cases (type, size, compression, dropped connection).

## P. Performance
- P1 Dashboard and NAAC criteria under 2 s with a full sample year.
- P2 No N+1 on list endpoints.
- P3 Indexes on (college_id, academic_year_id, ...).
- P4 Full SSR report runs in background; page stays usable.
- P5 Sign-in and faculty home light on a 4G phone.

## X. Accessibility
- X1 Keyboard only, sensible order, visible focus.
- X2 Touch targets 44px.
- X3 Icon-only buttons have aria-label.
- X4 WCAG AA contrast, including amber on soft amber.
- X5 Dialogs trap focus, close on Escape; headings in order.

## D. Data correctness (NAAC, NBA, NIRF, AISHE)
- D1 NAAC RAF and Binary/MBGL load from rules; numbers, weights, periods match current manual.
- D2 Only approved evidence counts; AI/unapproved never reaches a report.
- D3 NBA CO-PO levels, direct/indirect attainment and SAR tables match a hand calculation.
- D4 NIRF three-year figures from registers; column order matches data sheets.
- D5 AISHE consistency checks flag, never change, data.
- D6 Same figure identical across NAAC, NIRF, AISHE exports.
- D7 Excel/Word/PDF open cleanly and keep Indian names (PDF font limit noted).
- D8 Academic year and five-year windows correct.

## O. Deployment and operations
- O1 Production gets rules only; no sample college or passwords.
- O2 Secrets on server, not in image or repo.
- O3 HTTPS everywhere; reserved subdomains protected.
- O4 Nightly backups kept 14 days; a restore tested.
- O5 Data in India; CDN/tunnel question decided.
- O6 Error monitoring watched; pilot machine on with BitLocker.
- O7 SPF/DKIM/DMARC for no-reply mail.
- O8 Terms, Privacy Policy, DPDP consent/export/deletion ready.

## M. Pitch and website claims
- M1 Outreach emails promise only built features.
- M2 Company website YuCampus pages match /welcome.
- M3 "About four weeks to go live" realistic.
