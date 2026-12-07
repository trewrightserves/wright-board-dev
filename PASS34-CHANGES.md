<!-- MotherBoard Pass 34 change record.
Parts: per-file changes, measured fit, suite results, screenshots and self-score.
Review: serve the repository on localhost:8128 and run node tools/verify/pass34.mjs.
Baseline: 9d76648, the completed Pass 33 app. All browser fixtures are fictional.
-->
# Pass 34: Side icon rail on wide screens

## Per-file changes

- `app/index.html`: At the inclusive 1180px breakpoint, presents the existing navigation element as an 80px left rail. Reuses all five buttons, SVG icon masks, labels, order, handlers, active colors and glow. Rail buttons have 72px minimum heights. The active pill retains its sage surface during hover. Below 1180px, the existing bottom navigation CSS is unchanged.
- `app/index.html`: Gives the remaining width and former menu height to the shared content shell on Board, sections, More and its sub-screens. Setup is excluded. Transfers the existing gold circuit frame to the wide shell so it encloses the rail and content together. The decorative corner traces stay within 112px side lanes, clear of rail icons, labels and section headings.
- `app/index.html`: Makes Board fill reserve zero bottom menu height under the rail, using the viewport bottom as its boundary. Moves the preserved verse, trace and data footer above the wide grid so the final card row ends exactly 14px above the bottom edge. Resizing below the rail breakpoint restores the Pass 33 footer position and actual bottom menu reservation. Keeps Pass 32 stretch shells, Pass 33 content and saved behavior, and natural content growth. Adjusts the wall track basis to 260px, or 224px with the evening feelings card, retaining the established six/eight daytime columns at the two wall sizes. Pulse captions wrap inside the narrower tracks.
- `tools/verify/pass34.mjs`: Adds isolated light/dark shell, real navigation, active palette/icon comparison, all section markup comparisons, exact 390px baseline geometry, setup shell equivalence, mounted threshold resize, daytime/evening wall fit, descendant containment, equal row shells, 44px action minimums, horizontal overflow and JavaScript error checks. Writes requested screenshots, complete fixture and numeric evidence.
- `tools/verify/pass29.mjs`: Updates the superseded bottom-navigation and frame-location expectations for the requested wide shell. Keeps exact portrait geometry, column counts, neutral surfaces, Clock, More controls, sound, PIN, sync and complete setup checks.
- `tools/verify/pass30.mjs`: Uses the viewport bottom when checking visible ledger rows under the rail, retaining the original bottom-menu boundary on narrow screens. Coin assertions and interactions are unchanged.
- `tools/verify/pass32.mjs`: Measures the navigation as actually rendered in both historical and current apps. Under the rail, checks fill against the viewport bottom; under the bottom bar, retains its actual top boundary and footer reservation. Retains phone equality, stretch, growth, visibility and resize proofs.
- `tools/verify/pass33.mjs`: Measures wall fit against the viewport bottom under the rail. Keeps every Focus/storage/settings, responsive, section, evening, long-content and containment check.
- `design.md`: Records rail dimensions, inclusive breakpoint, shell frame, footer location, responsive height reservation and adjusted wall track bases.
- `PASS34-CHANGES.md`: This record.

Navigation destinations and section markup are unchanged. Setup header markup and rectangles match Pass 33 at every requested viewport. The 390x844 shell and complete Board geometry compare exactly with Pass 33. The two logged copy bugs remain untouched. No floating Helper bubble was added.

## Measured fit under the rail

Fixed local time: December 7, 2026, 10:00 AM, America/Chicago. All default cards remain enabled, including the existing sample handover card. The daytime Board has twelve cards; the 5 PM Board has thirteen. No fixture records were removed to obtain a fit.

| Viewport | Document height | Vertical overflow | Daytime row heights | Final row clearance |
| --- | ---: | ---: | --- | ---: |
| 1920x1080 | 1080px | **0px** | 463.11, 463.11px | **14px** |
| 2560x1440 | 1440px | **0px** | 652.55, 652.56px | **14px** |
| 1180x820 | 1374px | 554px | 374.61, 462.81, 422.94px | Natural scrolling |
| 390x844 | 3873px | 3029px | Original natural single-column heights | Original bottom bar |

Light and dark have identical measured geometry. At both wall sizes every card and visible descendant is contained, the document height equals the viewport height, and the last card row ends exactly one 14px grid gap above the bottom edge. There is no phantom bottom-menu space.

The evening rows measure 409.56/516.66px at 1920px and 652.89/652.22px at 2560px. Both palettes fit the thirteen-card evening Board with zero scrolling and the same 14px final clearance. The feelings action still saves normally.

The 1180px tablet continues to scroll naturally, as in Pass 33. The rail reduces its card widths, so the full household requires 554px of scrolling. Long authored text and expanded detail also retain natural page growth. No content is clipped to force a fit.

## Verification

| Suite | Command | Result |
| --- | --- | --- |
| pass18 | `node tools/verify/pass18.mjs` with existing local server on 8118 | Passed |
| pass26 | `node tools/verify/pass26.mjs http://127.0.0.1:8128` | Passed |
| pass29 baseline | `node tools/verify/pass29.mjs before tools/verify/out/pass34/pass29` | Passed |
| pass29 current | `node tools/verify/pass29.mjs after tools/verify/out/pass34/pass29` | Passed |
| pass30 | `node tools/verify/pass30.mjs tools/verify/out/pass34/pass30` | Passed |
| pass31 | `node tools/verify/pass31.mjs tools/verify/out/pass34/pass31` | Passed |
| pass32 | `node tools/verify/pass32.mjs tools/verify/out/pass34/pass32` | Passed |
| pass33 | `node tools/verify/pass33.mjs tools/verify/out/pass34/pass33` | Passed |
| verify | `node tools/verify/verify.mjs http://127.0.0.1:8128/app/` | Passed |
| verify-light | `node tools/verify/verify-light.mjs http://127.0.0.1:8128/app/` | Passed |
| pass34 | `node tools/verify/pass34.mjs` | Passed |

Pass 34 checks all five destination taps and 152 section/theme/viewport combinations, plus the exact 1179px/1180px boundary and resize without render. No horizontal overflow or JavaScript page errors occurred. All requested screenshot sizes were visually reviewed.

Additional checks: module and inline app script syntax, changed-source em dash scan, and `git diff --check`. All passed. Browser verification uses sandboxed headless Chrome and intercepted optional services. Pass 18's tracked artifacts were backed up and restored byte for byte. Existing unrelated untracked files remain untouched. Regression logs and artifacts are retained under `tools/verify/out/pass34/` and are not committed.

Some successful suites retained a Node browser socket after Chrome exited and their reports were written. The completed task processes' browser sockets were closed to release them. No assertion or report was altered.

## Screenshots and evidence

Light-mode screenshots in `/Users/trewright/Applications/Custom_Apps/pass34-shots/`:

- `board-1920x1080.png`
- `board-2560x1440.png`
- `calendar-1920x1080.png`
- `board-1180x820.png`
- `board-390x844.png`

The same directory contains `fixture.json` and `verification.json`, including full bounds, action sizes, shell geometry, section checks, setup comparisons, resize evidence and both palettes' daytime/evening fit.

## Self-score

**9.5/10.** The requested shell behavior, phone preservation, complete wall fit and regression checks pass. The deduction reflects the additional tablet scrolling from narrower cards and the small type wrapping required in Pulse captions. Both are contained and readable.

Local commit message: **Pass 34: Side icon rail on wide screens**. No push or deployment. Luna verifies and pushes.
