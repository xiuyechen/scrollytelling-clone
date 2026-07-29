---
author: claude
created: 2026-07-29
---

# How this was made

A teaching clone of the scrollytelling mechanism behind [ai-2027.com](https://ai-2027.com):
a left column of prose and a right column that stays pinned (`position: sticky`) while its
content swaps between SVG graphics as different sections scroll past. Built to answer a
concrete question: how much engineering is actually behind that effect, and is a scoped
version of it a reasonable homework assignment.

## What was reverse-engineered first (not built — observed)

Before writing any code, the live site was inspected with Playwright (DOM snapshot, computed
styles, script list, SVG/canvas counts) rather than reasoned about from memory. Findings:

- Next.js app on Vercel. Nothing exotic in the stack (PostHog for analytics, standard chunked
  JS bundles).
- The right-rail graphic container is `position: sticky`, **not** a scroll-hijacking JS
  library — the pin is free CSS.
- 54 `<svg>` elements site-wide vs. only 3 `<canvas>` — the charts are SVG-based, not
  canvas/WebGL custom rendering.
- Conclusion: the mechanism is (a) a scroll-position → active-section signal, almost
  certainly `IntersectionObserver` watching section headings, driving (b) a sticky CSS
  column that (c) renders a small library of hand-authored SVG components keyed to the
  active section id. Three well-understood pieces, not one hard problem. The actual labor
  on the real site is in authoring ~20 distinct bespoke graphics, not the sync mechanism.

## What was built here

- `create-next-app` scaffold (TypeScript, Tailwind, App Router, src dir) — reused as-is,
  zero customization to the tool's defaults beyond content.
- `src/hooks/useActiveSection.ts` — the actual mechanism. One `IntersectionObserver` with a
  `rootMargin: "-40% 0px -40% 0px"` (thin trigger band near vertical center), watching each
  `[data-section-id]` element, tracking whichever visible entry has the highest intersection
  ratio. This is a hand-built ~50-line hook, not a library — this is the one part of the
  demo that has to be understood rather than assembled.
- `src/lib/sections.ts` — the content model: 4 sections, each with a heading + paragraphs.
  Fictional demo narrative, explicitly not a reproduction of ai-2027.com's actual scenario
  content or forecasts.
- `src/components/graphics/*.tsx` — 4 hand-authored SVG graphics (intro icon, compute-growth
  log curve, human-vs-agent bar chart, takeoff curve), each a small React component
  returning inline SVG. Static demo data, no charting library — at this scale (4 charts)
  hand-rolled SVG was faster than pulling in Recharts/visx.
- `src/components/GraphicPanel.tsx` — dumb switch component: given the active section id,
  renders the matching graphic.
- `src/components/Scrollytelling.tsx` — the layout: CSS grid, left column normal flow,
  right column `sticky top-16`, wired to `useActiveSection`.

## What was reused vs. hand-built

| Piece | Reused | Hand-built |
|---|---|---|
| Scaffold (Next.js, TS, Tailwind, ESLint config) | ✅ `create-next-app` default | |
| Sticky positioning | ✅ plain CSS (`sticky`, Tailwind utility) | |
| Scroll→section sync | | ✅ `IntersectionObserver` hook (~50 lines) |
| Charts/graphics | | ✅ 4 inline SVG components, hand-tuned paths/data |
| Content/narrative | | ✅ fictional demo copy |

Net: the mechanism (sync + sticky layout) is genuinely small and fast to build — most of
the file count here is boilerplate from the scaffold. The part that scales with ambition is
graphic count, exactly as predicted before building anything.

## Verification

Rendered and checked visually via Playwright at two scroll positions (not just "it compiled"):

- `scroll-pos-1-intro.png` — top of page, panel shows the intro graphic,
  `active section: intro` label matches.
- `scroll-pos-2-agents.png` — scrolled to the "Agents start doing real research" section,
  panel has swapped to the bar-chart graphic mid-scroll, sticky panel still pinned at the
  same viewport position while prose has moved underneath it, `active section: agents`
  label matches.

Both screenshots confirm the IntersectionObserver → active-section-id → rendered-graphic
chain works end to end, not just that the code typechecks.

## Build log

- **Wall-clock time**: ~5.5 minutes from `/goal` actually engaging (19:14:43 EDT) to this
  file being written (19:20 EDT) on 2026-07-29. (An earlier attempt to invoke `/goal` as
  plain text at 19:05 did not actually register with the harness — no work happened during
  that gap; the real clock starts at the confirmed `Goal set:` acknowledgment.)
- **Turn count / token spend**: tracked by the harness's `/goal` mechanism itself, not
  self-reported here — run `/goal` (no args) in the session that ran this to read the
  authoritative counter, or check the session transcript. This file does not fabricate a
  number for a stat it doesn't have direct access to.
- **Scope**: mechanism + 4 graphics (not ai-2027.com's full ~20-scene set) — deliberately
  scoped to test the mechanism, per the reasoning in the session that preceded this build:
  reproducing the mechanism is a reasonable few-hour task; reproducing full illustration
  volume is a content-authoring task that scales linearly with scene count, not an
  engineering difficulty.

## Running it

```bash
npm install   # already run during this build
npm run dev -- -p 3411
# open http://localhost:3411
```
