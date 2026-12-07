<!-- MotherBoard Pass 33 change record.
Parts: per-file changes, storage proof, measured fit, suites, screenshot evidence and self-score.
Review: serve the repository on localhost:8128 and run node tools/verify/pass33.mjs.
Baseline: ed2185f, the completed Pass 32 app. Browser fixtures contain fictional household data only.
-->
# Pass 33: One-screen board and This Week's Focus card

## Per-file changes

- `app/index.html`: Splits This Week's Focus into a neutral `.card.bcard-focus` immediately after Family Sync. Transfers the existing checklist styling, rows and Plan the week action. Adds `focus:true` to the existing `settings.displayCards` defaults and adds its checkbox to the existing Display settings group. The existing `migrate` merge supplies the missing preference at read time; no migration writes or new checklist records were added. Family Sync keeps its household label, displays live sync state, and holds the existing Board notices and setup controls on landscape screens.
- `app/index.html`: Builds on Pass 32's stretch shells and menu measurement. The existing wall auto-fit grid uses a 280px basis, giving six columns at 1920px and eight at 2560px. Wall rows share spare height equally. Board-only 12px padding, tighter spacing, the existing 14px secondary text size, smaller decorative previews and two complete goal previews reduce content height. Our Goals still opens every saved goal. Action targets remain at least 44px. Long authored text is allowed to wrap and grow the page.
- `app/index.html`: At 1000px and wider, reparents existing auxiliary Board cards into the grid, moves notices/setup into Family Sync, and moves the existing extra compose action into Messages. Existing DOM nodes and their listeners survive resizing. The original verse, circuit trace and data note occupy a compact footer whose measured height is reserved above the bottom menu. Menu-height bottom padding keeps overflow content reachable. Below 1000px these nodes return to their original positions; phone cards keep natural heights. The evening feelings card spans two wall tracks, using a 240px auto-fit basis and content-sized rows that share spare space, so the default evening Board also fits.
- `tools/verify/pass33.mjs`: Adds isolated legacy/current comparison, all-checked and mixed-mark save/reload proofs, non-writing preference defaults, real Settings hide/show/save/reload, Plan the week navigation, responsive reparenting, handover save, fewer-card fill, daytime and evening wall fit, descendant/action containment, long-content growth, and identical More/section markup. Writes numeric evidence, fixture and light screenshots.
- `tools/verify/pass29.mjs`: Updates only superseded layout expectations for the intentional wall column change and newly added cards. Preserves exact tablet track widths, menu geometry, theme, Clock, setup, More controls and section checks. Allows subpixel rounding between equal wall tracks.
- `tools/verify/pass32.mjs`: Accounts for the requested new Focus and auxiliary cards, the changed Sync shell, and the footer now reserved above the menu. Continues checking every unchanged phone card against the historical baseline, equal shells per row, row gaps, anchored actions, themes, visibility, resizing and long-content containment.
- `design.md`: Records the new Focus order/default, preserved derived marks, Board compaction, footer reservation, evening layout and natural-flow fallback.
- `PASS33-CHANGES.md`: This record.

More > Screen & Settings retains its existing layout and handlers. Its only requested content addition is the Focus display-card preference. Other section markup is unchanged. The two logged copy bugs, the Vision mission placeholder and Starter chores grouping text, remain untouched.

## Storage and interactions

The existing checklist has no independent checkbox store and no direct row-toggle handlers. Its marks derive from the saved household document: `vision.targets` through `targetCur` or `vision.cards[].progress`, positive recent `ledger` entries, upcoming `events`, and configured `chores` or `duties`. Those exact expressions remain unchanged. Plan the week keeps its existing `data-goto="calendar"` handler.

The verifier loads the pre-pass app, seeds the same legacy document in both versions, compares all four marks, saves and reloads the current app, and checks the entire household document for equality. It also verifies mixed checked/unchecked marks, missing `focus` read-time defaults, explicit `focus:false`, and that calling migration itself changes neither its input nor local storage.

## Measured fit

Fixed time: December 7, 2026, 10:00 AM, America/Chicago. Every default preference is enabled. The complete fictional sample retains all original records, notices and its handover list: eleven main cards including Focus, plus handover, for twelve landscape cards. No fixture data was removed to obtain a fit.

| Viewport | Document height | Vertical overflow | Row heights | Last row clearance above menu |
| --- | ---: | ---: | --- | ---: |
| 1920x1080 | **1080px** | **0px** | 434.41, 434.41px | 70.89px |
| 2560x1440 | **1440px** | **0px** | 614.41, 614.41px | 70.89px |
| 1180x820 | 1283px | **463px** | 374.61, 395.69, 336.17px | -386.77px |
| 390x844 | 3873px | 3029px | Natural single-column heights | Natural scrolling |

At both wall sizes, `document.documentElement.scrollHeight === window.innerHeight`. Every shown card and visible descendant is contained; every action meets the 44px touch minimum. The 70.89px clearance reserves the compact footer plus the existing 14px grid inset. Nothing is clipped or parked beneath the menu. Hidden-card settings retain their saved values, and fewer cards share the available space.

**1180x820 does not fit on one screen. It needs 463px of page scrolling.** The three content-driven rows alone require 1106.47px, before their 16px gaps, footer and menu. The four-column tablet grid therefore cannot fit this full household at its preserved readable type and touch sizes. Fixed card minimum heights were removed, spacing tightened and the already bounded goal preview reduced; all remaining content stays reachable above the menu when scrolled. No fixed-height container, text clipping or smaller-than-secondary type was used to force a fit.

The default 5 PM feelings check-in is also verified at both wall sizes, with thirteen cards, all feeling actions visible, no page overflow and a working saved feelings interaction. Its rows measure 390.30/478.52px at 1920px and 600.08/628.73px at 2560px; content-sized rows share spare height equally while preserving their natural minima. Unusually long authored content or expanded detail can still require scrolling; the stress fixture proves natural growth and containment instead of hiding data.

## Verification

| Suite | Command | Result |
| --- | --- | --- |
| pass18 | `node tools/verify/pass18.mjs` with local server on 8118 | Passed |
| pass26 | `node tools/verify/pass26.mjs http://127.0.0.1:8128` | Passed |
| pass29 baseline | `node tools/verify/pass29.mjs before tools/verify/out/pass33/pass29` | Passed |
| pass29 current | `node tools/verify/pass29.mjs after tools/verify/out/pass33/pass29` | Passed |
| pass30 | `node tools/verify/pass30.mjs tools/verify/out/pass33/pass30` | Passed |
| pass31 | `node tools/verify/pass31.mjs tools/verify/out/pass33/pass31` | Passed |
| pass32 | `node tools/verify/pass32.mjs tools/verify/out/pass33/pass32` | Passed |
| verify | `node tools/verify/verify.mjs http://127.0.0.1:8128/app/` | Passed |
| verify-light | `node tools/verify/verify-light.mjs http://127.0.0.1:8128/app/` | Passed |
| pass33 | `node tools/verify/pass33.mjs /Users/trewright/Applications/Custom_Apps/pass33-shots` | Passed |

Additional checks: syntax-check the changed verifier modules and all inline app scripts, scan changed sources for em dashes, and `git diff --check`. All passed. Browser checks use sandboxed headless Chrome with optional external services intercepted. Original tracked Pass 18 captures are restored after its suite. Existing unrelated untracked files are preserved. Regression logs and generated artifacts under `tools/verify/out/pass33/` are not committed.

## Screenshots and evidence

Light-mode captures, visually reviewed, are saved to `/Users/trewright/Applications/Custom_Apps/pass33-shots/`:

- `board-1920x1080.png`
- `board-2560x1440.png`
- `focus-beside-family-sync.png`
- `board-1180x820.png`
- `board-390x844.png`
- `evening-board-1920x1080.png`
- `evening-board-2560x1440.png`

`fixture.json` and `verification.json` contain the complete fixture, page heights, descendant bounds, action dimensions, storage proofs and section comparisons. The 1180px screenshot is the viewport at scroll position zero and honestly shows the continuing tablet layout.

## Self-score

**9.0/10.** Both required wall sizes fit the complete default daytime and evening Board, saved marks and display preferences survive reload, and the regression checks pass. The deduction is for the full landscape-tablet household still needing 463px of scrolling at readable sizes.

Local commit message: **Pass 33: One-screen board and This Week's Focus card**. No push or deployment; Luna verifies and pushes.
