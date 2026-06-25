# AI Usage Log

Richard explicitly invited AI use "where it makes sense" provided it's called out and can be
discussed. This log records exactly where AI (Claude) was used and where I drove, so I can
speak to every part in the interview.

## Where AI was used
- **Repository review.** Claude read the extracted repo and helped me inventory the stack,
  the Supabase schema/RLS, the two Supabase clients, and the data-layer logic, and surfaced
  candidate defects faster than a fully manual first pass.
- **Hypothesis testing.** I had Claude check a "split-brain backend" hypothesis from the
  Lovable `plan.md` against the code — and it was **disproved** (both clients read the same
  env; only one is used). Recording disproved hypotheses is deliberate: it shows the reasoning,
  not just the conclusions.
- **Playwright scaffold.** Claude generated the project skeleton (config, tsconfig, test
  files) and the first-draft tests, which I then reviewed, corrected, and ran.
- **Bug report / README drafting.** First drafts of these documents were AI-assisted.

## Where I drove / verified independently
- Final tool choice and the risk-based scoping decisions (what to test vs. skip).
- Reviewing every generated test for correct intent and locator strategy; I validate them
  by running `npx playwright test` against the live app and reading the HTML report/traces.
- Confirming each reported defect by reproducing it manually in the browser before trusting it.
- The overall narrative, severity calls, and recommendations.

## Corrections I made to AI output
- An initial draft used a non-existent `locator.isInViewport()` method and a fragile nested
  `toHaveJSProperty('validity.valid', ...)` assertion; both were rewritten to valid Playwright
  APIs before the suite was accepted.
- I treat AI-suggested findings as *candidates* until reproduced — e.g. the security posture
  was checked against the actual RLS migration rather than assumed.

## Honest caveat to raise verbally
The automated suite was authored with AI assistance and validated by listing/parsing; the
*live* execution and trace review are mine to run and confirm. I'm happy to walk through any
test, bug, or decision live.
