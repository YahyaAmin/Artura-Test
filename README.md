# Artura3D MVP — Automated Test Suite

Limited automated regression/smoke suite for the Artura3D Orthotics Ordering Platform MVP,
built with **Playwright + TypeScript**. This covers item 3 of the Testing Challenge
(automated testing) and the executable form of item 4 (bug reports).

## Running it

```sh
npm install
npx playwright install          # downloads the browser binaries
npx playwright test             # run against the deployed MVP
npx playwright test --ui        # interactive UI mode (recommended first run)
npx playwright show-report      # open the HTML report after a run
```

By default tests target the deployed app. To run against a local dev build instead:

```sh
BASE_URL=http://localhost:5173 npx playwright test
```

## Why Playwright (given the MVP's tech stack)

The MVP is a **Vite + React + TypeScript + shadcn/ui** single-page app (a Lovable build)
with a **Supabase** backend. Playwright is the strongest fit for that stack:

- **Built for SPAs.** Auto-waiting + web-first assertions handle React's asynchronous
  re-renders without manual `sleep`s, which is the usual source of flakiness on React apps.
- **Resilient, semantic locators.** `getByRole` / `getByLabel` target the accessibility
  tree, so tests survive Tailwind class churn — important here because the UI has *no*
  `data-testid` hooks and styling is utility-class heavy.
- **First-class TypeScript** matches the app's own language; no context switch.
- **Network interception** lets us stub or assert Supabase REST calls when we extend into
  data-layer testing (e.g. forcing error responses to test the toasts).
- **Trace Viewer** is the best-in-class tool for diagnosing the flaky timing we expect
  around the Three.js canvas and network-backed auth.

It's also a deliberate, honest disclosure: Playwright/TypeScript is my primary automation
stack, so I can speak to every line — but the stack independently justifies the choice.

## What we chose to test (risk-based) — and what we didn't

**In scope (highest risk / highest value):**
1. **Smoke** — page + design-section render. If these fail, nothing else matters.
2. **The customizer** — the core function of the MVP. We assert on **control state in the
   DOM** (active-button styling, numeric read-outs), *not* the 3D canvas pixels.
3. **Auth gating** — the boundary protecting user data; we verify signed-out users are
   correctly funnelled into the auth modal.
4. **Defects** — `bugs.spec.ts` asserts the correct behaviour and **fails red** on
   the current build, surfacing each bug visibly. Each maps to a report in `/docs`;
   a test turns green only when its defect is fixed.

**Deliberately out of scope for this time-boxed pass (with reasons):**
- **3D canvas visual fidelity** — non-deterministic across GPUs/timing; pixel assertions
  would be flaky and low-value. We test the *inputs* that drive the model, not the render.
- **Full real sign-up/sign-in journeys** — needs seeded test users and email-confirmation
  handling; better suited to a dedicated environment with test fixtures.
- **Cross-browser (Firefox/WebKit) and mobile viewports** — easy to add later via config
  projects; not worth the runtime on a first pass.
- **The ordering flow** — it doesn't exist yet (see BUG-001), so there's nothing to automate.

## How flaky / failed tests are handled (item 3c)

- **Web-first assertions** (`expect(locator).toBeVisible()` etc.) auto-retry until the
  timeout, absorbing React re-render timing rather than failing on a race.
- **One automatic retry locally / two in CI** distinguishes genuine flakiness from real
  regressions: a test that only passes on retry is flagged for investigation, not ignored.
- **Trace on first retry** — open with `npx playwright show-trace` to get a DOM + network
  + console timeline of exactly what happened, instead of guessing.
- **Screenshots + video on failure** are retained for triage.
- **No fixed `waitForTimeout`** in the real assertions (only a small settle in the
  documented-defect test, where we're proving a *non*-event).

### Recommendation to the dev team
Add stable `data-testid` attributes to the key controls and CTAs. The current suite leans
on text/role locators, which are good, but explicit test IDs would make the suite more
robust against copy changes and reduce maintenance.
