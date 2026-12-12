<!-- MotherBoard Pass 39 local change record.
Parts: scope, exact files, verification, measured limits and open human gates.
Review: serve the exact uncommitted tree on 127.0.0.1:8128, then run tools/verify/pass39.mjs.
Invariants: fictional fixtures, intercepted services, no commit, push, deployment or payment.
-->
# Pass 39: B brand, floating navigation and a truthful front door

Local implementation only. Baseline `main = origin/main = 763aa3c7039248e1fd9059c9c418247ea51eb13e` was verified before edits; tracked tree was clean and untracked files matched the brief. No commits, pushes, deployment, mirror, Figma/Render edits, payments or external messages. Parent reviews and ships. Rollback is the baseline; preserve unrelated verification leftovers and revert only the named files below.

## Changes and decisions

- Landing rebuilt from the supplied iteration2 structure, preserving canonical discovery metadata and the three exact canonical positioning text nodes. Saved source: `/Users/trewright/pass39-work/verbatim-positioning.txt`. The curly apostrophe in `family’s` remains exact. Live trial CTAs go to `/start/`, Open your board goes to `/app/`, and Help/What's New/Roadmap remain. Five free days, no card, email required, founding $23 once / regular $38, no subscription. Privacy describes local storage and the actual open-screen, online, code-based Family Sync limits. No AI family photo, Helper/push/reminder/testimonial claim, inactive-signup language or real screenshot crop.
- Six real tabs: Board, Calendar, Chores, Meals, Rewards (star, existing `coins` view), More. Rewards is removed from `MORE_VIEWS` and its duplicate More door is dropped: the direct active state and absence of a More back button passed. Vision stays in More; no My Day or bell. Helper badges remain on More and Helper. Icons use data-tab selectors.
- Bottom menu below 1280px, maximum 640px, floating 14px above the viewport plus safe-area inset. At 1280px+ the existing 80px rail floats at left 34px, top 42px, bottom 28px. The original Board menu measurement includes the floating gap; sections, toasts and Arrange reserve the shell space. All requested boundaries pass with real cards intact. Page scrolling remains natural. Tab labels use 12px system sans (formerly 14px); this makes six readable labels fit the 332px phone menu while keeping every target above 44px. App body type stays 16px; no text was shrunk to repair Fraunces clipping.
- Own-event display time uses existing `fmtTimeHM` in today items, Board week, Calendar list/month and Caregiver Card. Existing Day/Display formatted paths remain. Sort keys, feed parsing, storage and time inputs keep HH:MM. `18:30` reads `6:30 PM` on Board and Calendar, reload preserves `18:30`, and edit receives `18:30`.
- Supplied B nav/emblem and favicon/micro SVGs copied byte-for-byte. Detailed gold heart uses #f7e3b8 / #cda873 / #a9824f, rim #f0dcb0. Five-second glow; reduced motion lit at .85 and still. All six surfaces use B marks; app setup has one readable chip in light and dark. Legacy founders file and all old assets remain, with no deletion. Native 16/32px proofs are Chromium-rendered icons on simulated tab backgrounds, not actual browser chrome; the quiet gold center and house read at native size. ICO contains 16/32/48 PNG frames. Touch/192/512 PNGs and 1200x630 OG are rendered from the supplied SVGs; no stale raster is left among the requested replacements.
- Local Fraunces normal 194,708 bytes and italic 235,432 bytes, total 430,140 bytes. OFL-Fraunces.txt 4,391 bytes. Display/serif headings use Fraunces across all six surfaces, body uses the existing system sans. Font-display is swap. No DM Sans file exists and no external font request ships. Loaded-font card containment passed, so no app fallback or text-size reduction was needed.
- Landing six-label sample strip was omitted at all sizes in favor of the permitted cleaner honest header, after the supplied review identified 360px crowding with five labels. `ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY` is visible on phone. The 96px emblem and essential type sizes remain. Phone gaps were tightened, and the desktop responsibility badge sits below its full title to avoid splitting the word. The circuit uses a 216px desktop trace column, six working buttons, exactly one lit trace/node, example labels and the exact closed-phone message limit. Full-section circuit/offer screenshots retain native readable sizes.
- One concise What's New entry was added after the local battery passed, then the full battery reran. No price or gate claim was added there or to Roadmap. Help/What's New/Roadmap and setup content otherwise remain unchanged outside the approved brand/fonts/preview alt changes.

## Exact changed and added files (29)

- `PASS39-CHANGES.md`
- `app/index.html`
- `apple-touch-icon.png`
- `assets/fonts/Fraunces-Italic.woff2`
- `assets/fonts/Fraunces.woff2`
- `assets/fonts/OFL-Fraunces.txt`
- `assets/motherboard-b-emblem.svg`
- `assets/motherboard-b-nav.svg`
- `assets/og-card.html`
- `assets/og-card.png`
- `design.md`
- `favicon-micro.svg`
- `favicon.ico`
- `favicon.svg`
- `help/index.html`
- `icon-192.png`
- `icon-512.png`
- `index.html`
- `roadmap/index.html`
- `start/index.html`
- `tools/verify/pass32.mjs`
- `tools/verify/pass33.mjs`
- `tools/verify/pass34.mjs`
- `tools/verify/pass36.mjs`
- `tools/verify/pass38.mjs`
- `tools/verify/pass39-assets.mjs`
- `tools/verify/pass39-historical.mjs`
- `tools/verify/pass39.mjs`
- `whats-new/index.html`

## Dec 12 Family Pulse explicit follow-up

Family Pulse remains the real Board card. No product file changed during this follow-up. All 20 product entries match `~/pass39-work/logs/final-product-sha256.json`, including `app/index.html` SHA-256 `12cd772bed6837eee9f169d76ef42601e039b590cb44c9fda9d003afb129747c`. The manifest also lists verifier files; its only differing entry is the intentionally extended `tools/verify/pass39.mjs`. Evidence: `~/pass39-work/logs/pulse-product-hash-check.json`. The manifest is preserved as the original comparison record.

The new source assertion compares exact blocks against baseline `763aa3c7039248e1fd9059c9c418247ea51eb13e`: shared tallies (3,095 bytes), Pulse markup/status/note/ring renderer (3,074 bytes), and routine schedule (655 bytes) are byte-identical. `targetCur` is also identical. Tallies SHA-256: `5667813728f1b2d349a4aa6680237e72ede2887dbe346c8b068e95fdf63ed8de`; markup/status SHA-256: `b50f0c6238f87e1de5b0f825b58a4831808d6eae16491ecf0b8051b9add422a8`. Pulse ring CSS is identical after the already-approved font delta: `.pulse .ringpct` changes `font-family:Georgia,serif` to `font-family:Fraunces,Georgia,serif`. The shared `h1,h2,h3` rule, which styles the Family Pulse heading, changes `font-family:Georgia,"Times New Roman",serif` to `font-family:Fraunces,Georgia,"Times New Roman",serif`. No Pulse logic or markup restoration was needed. Existing approved floating-shell presentation still applies to the Board.

Fresh full Pass39 harness: **140 assertion groups passed, 0 failed**, including **33 added Pulse groups**: one source comparison, 24 runtime groups across six fixture variants, and eight screenshot/font/visibility groups. Zero page errors, zero local HTTP failures, zero outside requests sent. The one existing Help embed attempt was answered locally. The prior full battery remains **9 suites passed, 0 failed**; this follow-up reran Pass39 fully. The other eight suites were not rerun because only harness/docs changed and product hashes are unchanged, as requested. `node --check tools/verify/pass39.mjs`, `git diff --check`, and the no-em-dash code check passed.

The frozen fictional date remains Dec 10 for continuity with the saved before/after fixture. Expectations are calculated independently from fixture chore assignments/completions, routine schedules/logs, and cumulative goal records; both readable percentages and SVG dash offsets are asserted. Status and exact note text are asserted too.

| Fictional fixture | Responsibilities | Goals | Routines | Status |
| --- | --- | --- | --- | --- |
| Saved fixture | 0/4 = 0% | mean(3/10, 12/40, 40/100) = 33% | 0/10 = 0% | Just getting started |
| Recorded activity | 2/4 = 50% | 33% | 5/10 = 50% | Making progress |
| Completed today | 4/4 = 100% | 33% | 10/10 = 100% | On Track |
| No data | No data today | No data today | No data today | No data yet |
| Goals only, no due work | No data today | 33% | No data today | Just getting started |
| Existing goal-card fallback | No data today | mean(25, 60, 45, 35, 40) = 41% | No data today | Making progress |

Saved-fixture note: `0 of 4 responsibilities done today · 10 routine steps to go`. Empty-fixture note: `Nothing due or recorded yet today. The rings fill in as the day takes shape.` Partial-data variants assert `No responsibilities due today`. Empty rings retain their muted class, dash, `No data today`, and unfilled SVG. No-data fixture and other variants are saved in `screenshots/family-pulse-fixtures.json`; the original fixture stays in `screenshots/fixture.json`.

Four new viewport screenshots in `~/pass39-work/screenshots/`, scrolled to show the entire real card above the menu:

- `app-family-pulse-light-1180x820.png`
- `app-family-pulse-light-390x844.png`
- `app-family-pulse-no-data-light-1180x820.png`
- `app-family-pulse-no-data-light-390x844.png`

Each capture asserts complete card visibility and local font loading. Desktop populated card bounds: x=304..586, y=239.30..646.70; menu begins at y=736. Phone populated bounds: x=14..376, y=287.64..555.70; menu begins at y=760. Screenshots were visually inspected. Totals: **48 current proof PNGs** (45 from Pass39 plus three retained asset proofs), plus **21 baseline PNGs**. Full run evidence: `screenshots/verification.json`; concise Pulse evidence: `logs/family-pulse-evidence.json`; run log: `logs/pass39-pulse-followup.log`. Local server used the task-owned loopback port 8128, and headless Chrome intercepted outside traffic. The first sandboxed Chrome launch failed before browser work; the narrow runtime exception succeeded with normal browser sandboxing.

## Verification

Prior full battery: **9 suites passed, 0 failed**. Latest full Pass39 rerun: **140 assertion groups passed, 0 failed**, zero page errors, zero outside requests sent. The existing Help embed attempt is intercepted and answered locally. New harness also rejects local HTTP failures. Historical suites report suite results and check groups, not a total assertion counter; no historical assertion totals are invented.

| Direct command | Pass / fail suites |
| --- | --- |
| `node tools/verify/verify.mjs http://127.0.0.1:8128/app/` | 1 / 0 |
| `node tools/verify/verify-light.mjs http://127.0.0.1:8128/app/` | 1 / 0 |
| `node tools/verify/pass32.mjs /Users/trewright/pass39-work/logs/regression-final/pass32` | 1 / 0 |
| `node tools/verify/pass33.mjs /Users/trewright/pass39-work/logs/regression-final/pass33` | 1 / 0 |
| `node tools/verify/pass34.mjs /Users/trewright/pass39-work/logs/regression-final/pass34` | 1 / 0 |
| `node tools/verify/pass36.mjs /Users/trewright/pass39-work/logs/regression-final/pass36` | 1 / 0 |
| `node tools/verify/pass37.mjs /Users/trewright/pass39-work/logs/regression-final/pass37` | 1 / 0 |
| `node tools/verify/pass38.mjs /Users/trewright/pass39-work/logs/regression-final/pass38` | 1 / 0 |
| `node tools/verify/pass39.mjs /Users/trewright/pass39-work/screenshots` | 1 / 0 |

Other checks: inline script/JSON parsing, node --check on all eight changed/new verifier modules, git diff --check, exact SVG/font source bytes, canonical metadata, exact positioning, pinned dark declarations and Acorn-token equality of app scripts after only the explicit approved deltas. Zero new em dashes. Reference grep on the six shipped surfaces: old logo/hero/inactive-prototype references 0, former red-heart values 0, Google font requests 0, raw own-event display prints 0. Legacy founders file unchanged.

## Measured limits

| Board viewport | Document height | Vertical overflow | Menu (left, top, width, height) |
| --- | ---: | ---: | --- |
| 1180x820 | 1381px | 561px | 270, 736, 640, 70px |
| 834x1112 | 2818px | 1706px | 97, 1028, 640, 70px |
| 390x844 | 4069px | 3225px | 14, 760, 362, 70px |
| 360x800 | 4134px | 3334px | 14, 716, 332, 70px |
| 1279x820 | 1381px | 561px | 319.5, 736, 640, 70px |
| 1280x900 | 1556px | 656px | 34, 42, 80, 830px |
| 1440x900 | 1390px | 490px | 34, 42, 80, 830px |


All seven widths have 0px horizontal overflow, every visible Board descendant stays inside its real card, and Board/menu actions meet the 44px floor. Last real content clears the bottom menu after scrolling. Fraunces is loaded before measurements. The same saved fictional fixture is used before/after, SHA-256 `6033a365f5b9c141b89870ced9a9c4a2766d88e277c80a6d8ca30dab5774af84`. Pass38 baseline overflow was 554px at 1180x820 and 1696px at 834x1112; current values above are honest increases, not a one-screen fit claim. Screenshot count: 48 current proof images plus 21 baseline images. See the builder report for every filename, phone CTA positions and guard edits.

## Historical guard changes and failures

Pass32/33/34 compare historical card geometry under the same local Fraunces, preserving exact natural-height assertions. A shared explicit adapter applies only approved More/Rewards routing/copy, inline serif and AM/PM display changes for strict historical section-markup comparisons. Pass34 expects six routes, the 1280px threshold and floating bottom gap, retains all five old icon comparisons, complete card height/containment checks, all sections and setup equivalence after the exact logo swap. Pass36 expects six navigation controls. Pass38's former CSS-only raw-byte guard is replaced by exact Acorn app-token comparison after explicit approved transformations, pinned dark equality, canonical metadata in Pass39 and strict public-page content boundaries. Its Rewards click uses the direct tab; its Messages click centers the real target above the floating menu. No unrelated behavior assertion was suppressed. The line-by-line historical diff is in BUILDER-REPORT.md.

Initial regressions correctly failed on old typography, five-tab shell, duplicate Rewards door and CSS-only source guards. These failures were investigated and narrowed to the approved presentation delta before reruns. The first two Pass39 drafts exposed a missing star data-URL prefix, a target under the floating bar, then a wrong composer selector; all corrected and verified with physical clicks. The unmodified baseline Pass38 --capture produced 21 screenshots but failed its pre-existing Arrange expectation for the older Pass37 palette; this is explicitly retained as failed baseline capture evidence. The default updated Pass38 suite passes. First Chrome launch in the filesystem sandbox failed; subsequent task-owned headless launches used the runtime's narrow exception. No sandbox-disabling flags, unrelated process termination, Arena changes or production traffic.

## Open gates and existing copy limit

Ketera's full marks, target-mother test, real $23 purchase/refund and request 35 remain open. No Ship Gate or maternal 9.5 claim. Optional below-hero real Board crop skipped as directed. Existing start-page text says "No email or account needed" in step 1 while the existing trial flow/landing requires email; that pre-existing copy conflict was observed and left unchanged under the explicit instruction to preserve unrelated copy. No real code, email, payment or household data was entered. This local pass is ready for parent review, not a publication claim.
