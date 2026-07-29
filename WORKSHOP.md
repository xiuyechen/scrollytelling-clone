---
author: claude
created: 2026-07-29
status: draft
type: workshop-template
---

# Workshop: reverse-engineer a site, then rebuild the mechanism

**Format**: live demo or student exercise, ~30–60 min. Originated from reproducing
[ai-2027.com](https://ai-2027.com)'s scroll-synced right-rail graphic as a scoped Claude Code
build. This doc is the reusable shell — swap the target site and content for a different
mechanism each time.

## Learning goal

Distinguish "how much of this is a hard engineering problem" from "how much of this is
volume of authored content." Students often can't tell the difference when looking at a
polished site; the exercise makes the split legible by making them name the mechanism
*before* touching the target's actual content.

## Discussion outline

1. **Pick a target site with a visually striking effect.** Something with a "how did they
   build that" pull — scrollytelling, a live dashboard, a generative background, an odd
   interaction pattern. (We used ai-2027.com's scroll-synced chart panel.)

2. **Reverse-engineer before guessing.** Don't reason from memory/vibes about how a site
   "probably" works — actually inspect it:
   - Open dev tools / drive it with Playwright (`browser_navigate` → `browser_snapshot` /
     `browser_evaluate`).
   - Check computed styles on the suspicious element (`position: sticky`? `fixed`? animated
     via JS?).
   - Count DOM primitives (`<svg>` vs `<canvas>` vs `<img>`) — tells you if graphics are
     vector/hand-coded vs. rendered vs. static assets.
   - Look at the script list / network tab for framework and library fingerprints.
   - **Ask**: what's the minimal set of well-known primitives (CSS positioning, an
     Observer API, a charting pattern) that would produce this effect? Resist the urge to
     assume something exotic (WebGL, custom scroll-hijacking) until ruled out.

3. **Separate the mechanism from the content.** This is the actual teaching point. Every
   rich-media site is (a) a small number of *mechanisms* (how does scroll drive state? how
   is state rendered?) and (b) a large volume of *authored content* (how many distinct
   scenes/charts/illustrations use that mechanism?). Mechanism is usually solvable in
   minutes to hours. Content volume scales linearly with ambition and is not a difficulty
   problem — it's a labor problem. Naming which bucket a "cool feature" falls into is the
   skill being taught.

4. **Scope a reproduction to the mechanism, not the content.** Assign/build 3–4 instances of
   the effect, not all N of them. If a student (or agent) can make the mechanism work for 3
   cases, they've demonstrated the same understanding as making it work for 20 — the
   remaining 17 are repetition, not new learning.

5. **Build it — ideally with a tracked, bounded agent run.** See "Reproducing this build"
   below for the exact mechanism used here (`/goal` with wall-clock + token tracking). This
   step is optional for a from-scratch human coding exercise, but doing it via an agent with
   logged cost makes the "mechanism is cheap, volume is not" claim falsifiable — you get an
   actual number, not a vibe.

6. **Verify the rendered result, not the compiled result.** "It builds" and "the DOM has the
   right classes" are not "it works." Screenshot it at 2+ states that should differ (e.g.
   two scroll positions) and confirm by eye that the mechanism actually fires. This code
   base's `HOW-IT-WAS-MADE.md` has a worked example of what that verification record looks
   like.

7. **Ship it somewhere link-able.** A localhost demo isn't shareable. Static export +
   GitHub Pages (see below) turns the exercise into something with a URL, which matters if
   this becomes a portfolio piece or a workshop takeaway.

## Reproducing this build exactly

This repo was built by handing Claude Code the following `/goal` prompt verbatim — the
harness's built-in goal-loop mechanism, which blocks on a plain-English condition and
tracks wall-clock time, turn count, and token spend automatically:

```
/goal Local Next.js repo at ai-education/hw-dev/scrollytelling-clone/ runs on localhost, reproducing ai-2027.com's scrollytelling mechanism: left column of prose text, right column sticky (position:sticky) graphic panel that swaps between at least 3 distinct SVG graphics as the user scrolls past corresponding section headings (via IntersectionObserver), verified rendering correctly via Playwright screenshot at 2+ scroll positions. A HOW-IT-WAS-MADE.md in that folder logs wall-clock time, turn count, and token spend for the build, plus what was reused vs. hand-built. Git repo initialized locally with an initial commit.
```

Notes for reuse:

- The condition is written as an **observable outcome** ("runs on localhost", "verified ...
  via Playwright screenshot"), not a list of steps — `/goal` evaluates whether the condition
  holds from Claude's own output each turn, so vague conditions ("make it good") don't
  terminate cleanly.
- The **verification clause is load-bearing**. Without "verified rendering correctly via
  Playwright screenshot at 2+ scroll positions" in the condition itself, a bounded agent run
  will readily stop at "the code compiles" — which is not the same claim as "it works."
- The **log requirement is also load-bearing**, and even so, a first pass got it wrong: an
  agent run initially wrote "run `/goal` to check the numbers" into `HOW-IT-WAS-MADE.md`
  instead of the actual figures, because it (incorrectly) assumed it had no access to the
  session transcript. It does — the session's own JSONL file has per-turn token usage. If
  you reuse this prompt, expect to need a follow-up correction the first time; consider
  tightening the condition to something like "logs turn count and token spend **computed
  from the session transcript**, not deferred to an external command" to preempt it.
- Swap the target site, mechanism description, and repo path for a different exercise.

## Deploying to GitHub Pages (the last step)

This assumes a personal GitHub account with a `<username>.github.io` **root** repo already
existing (for a personal landing page) and the new demo living in its **own** separate repo
(a GitHub Pages *project* site, served at `<username>.github.io/<repo-name>/`).

1. **Static export config.** GitHub Pages only serves static files — no Next.js server. Set
   `next.config.ts`:
   ```ts
   const repoName = "your-repo-name";
   const nextConfig = {
     output: "export",
     basePath: `/${repoName}`,
     assetPrefix: `/${repoName}/`,
     images: { unoptimized: true }, // next/image needs a server; static export can't do it
   };
   ```
   Get the `basePath` right or every asset URL 404s — this is the step most likely to be
   silently wrong. **Verify locally before pushing**: `npm run build`, then serve the `out/`
   folder at the *exact* subpath (`python3 -m http.server` from a directory structured as
   `<tmp>/<repo-name>/`) and load `http://localhost:<port>/<repo-name>/` — if it looks right
   there, the basePath is correct.

2. **Create the repo and push**, using whatever SSH host alias your machine has configured
   for the target GitHub account (multiple-account setups often need a non-default alias —
   check `~/.ssh/config` rather than assuming `git@github.com` resolves to the account you
   want). Confirm **commit identity** matches the target account before the first push —
   if your working directory's git config was set for a different email (e.g. a work/consulting
   identity), commits will push fine but attribute to the wrong GitHub user.

3. **Add a Pages-via-Actions deploy workflow** (`.github/workflows/deploy-pages.yml`) rather
   than committing build output to a `gh-pages` branch:
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push: { branches: ["main"] }
     workflow_dispatch:
   permissions: { contents: read, pages: write, id-token: write }
   concurrency: { group: "pages", cancel-in-progress: false }
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with: { node-version: 22, cache: npm }
         - run: npm ci
         - run: npm run build
         - uses: actions/configure-pages@v5
         - uses: actions/upload-pages-artifact@v3
           with: { path: ./out }
     deploy:
       environment: { name: github-pages, url: "${{ steps.deployment.outputs.page_url }}" }
       runs-on: ubuntu-latest
       needs: build
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

4. **Enable Pages** (one-time, if the repo doesn't already have it):
   ```bash
   gh api -X POST repos/<owner>/<repo>/pages -f "build_type=workflow"
   ```

5. **Watch the run, then verify the live URL the same way you verified localhost** —
   screenshot it at 2+ states with Playwright. A green Actions run is not proof the deployed
   site looks right; the basePath step is exactly the kind of thing that "builds fine, 404s
   in the browser."

6. **Link it from somewhere durable.** A demo with no discoverability path is only as good
   as your memory of the URL. If you have a personal `<username>.github.io` root site, add
   a link there (see this repo's own entry, added the same day it deployed). If you're
   building a *series* of these, consider whether the root site needs a dedicated section
   for them, or whether a separate "demos index" page makes more sense once there are
   several — don't decide that in the abstract, decide it when there's a second demo to
   list.

## What this workshop does *not* teach

Content-authoring effort (illustrating 15 more bespoke charts, tuning copy, matching a
specific visual language) is real work but a different skill from what's above — don't let
"reproduce the whole site" as a goal condition smuggle in hours of illustration labor under
the banner of "engineering difficulty." If the point is to teach content craft, say so
explicitly and scope for it separately.
