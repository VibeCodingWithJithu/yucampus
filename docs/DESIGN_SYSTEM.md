# Design system (match design-reference/screens)

Brand: YuCampus wordmark = "Yu" teal + "Campus" ink, Plus Jakarta Sans ExtraBold. Logo files in design-reference/logo.
Parent brand "by Yubhian Technologies" shown under the wordmark where space allows.

Colours
- Primary indigo #2B3990 (hover #1E2870), primary soft #E8EAF6
- Teal (on track/approved) #0E7068, soft #DDF1EE, light teal on dark #5ED1C4
- Amber (in review/needs attention) text #A15C07 / #7A4505, fill #C77A12, soft #FDF0DC
- Red (missing/rejected) #B3261E / #8F1D17, soft #FBE4E2
- Ink #121733, muted text #545B73, body secondary #3B4157
- Background #F5F6FA, surface #FFFFFF, border #E3E6EF, subtle row border #EEF0F4
- Manual markers orange #C2410C (documentation only)
Every status uses colour AND a text label.

Typography: Plus Jakarta Sans (Noto Sans for Telugu/Hindi). H1 28/700, H2 17/700, body 14, small 12-13.
Spacing: 8px grid; cards padding 20-24; gaps 12-24. Radius: cards 14, inputs/buttons 10, pills 999 (raised from 12/8 on 2026-12-19).
Controls: height 44 (touch target), inputs with visible labels. Sidebar 240px; main content padding 32.
Layout: left sidebar nav (13 items) + top header (breadcrumb, H1, actions). Faculty mobile: bottom nav with central upload button.
Icons: Lucide-style 1.75 stroke.

## Refinement and motion (decided 2026-12-19)

The brand stays (indigo, teal, Plus Jakarta Sans, the approved layouts); the finish is raised to a premium SaaS feel.
- Depth: cards use a soft two-layer shadow (`shadow-card`), raised to `shadow-lift` on hover for anything clickable.
  Borders stay, lighter. Page background gets a faint indigo-to-teal glow at the top of the main area.
- Accent gradient: indigo #2B3990 to teal #0E7068, used sparingly: progress fills, the sidebar's active marker,
  primary hero numbers, the sign-in panel. Never behind body text.
- Hierarchy: page H1 28/800 with a one-line description; section H2 17/700; numbers in stat tiles 28-32/800 with
  tabular figures. More white space between sections (24-32px).
- Loading: skeleton blocks shaped like the content (shimmer), not "Loading..." text, for any wait over ~150 ms.
- Empty states: a small line icon in a soft circle, one sentence of what to do, and the action button.
- Motion (CSS only, no animation library, so pages stay light on 4G phones):
  - Durations 150 ms (hover, press), 220 ms (enter), 320 ms (dialogs, panels); easing cubic-bezier(0.2, 0.8, 0.2, 1).
  - Page content fades up 8px on arrival; cards in a grid follow 40 ms apart (at most 6 steps).
  - Progress bars grow from zero and headline numbers count up (600 ms) the first time they show.
  - Buttons lift on hover and press down slightly; dialogs fade and scale in from 96%; toasts slide in.
  - Everything is switched off for people who choose "reduce motion" on their device (prefers-reduced-motion).
- Focus: a clear 3px indigo focus ring on every control (keyboard users), never removed.
