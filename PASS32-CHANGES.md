<!-- MotherBoard Pass 32 change record.
Parts: per-file changes, before/after geometry, verification, screenshots and self-score.
Review: serve the repository on port 8128 and run node tools/verify/pass32.mjs.
Baseline: 50fad3e, the completed Pass 31 app. All browser data is fictional.
-->
# Pass 32: Board cards fill the board

## Per-file changes

- `app/index.html`: Board grids at the existing 760px tablet breakpoint stretch cards to the full height of their row. Auto-sized rows share spare height down to the actual bottom menu. A small Board-only measurement sets a minimum height after render, on viewport resize, and when the menu or sync notice changes size. It measures the grid's document position, so scrolling does not change the minimum. Content can always grow beyond it and keep the existing page scroll.
- Board card shells use columns with non-shrinking children. Calendar, routines, responsibilities, Vision, and Family Sync actions sit against the bottom padding. Clock's verse and Pulse's status also settle at the bottom. Repeated previews can share spare space; each meal's photo and labels stay together. Direct compose buttons retain their original width and position. Goal-preview margins keep the former single spacing rhythm without collapsed flex margins. Our Goals no longer overlaps the last preview when the shell stretches. The wide frame's bottom inset equals its existing 14px grid gap; its top and side trace clearances stay intact.
- `tools/verify/pass32.mjs`: Small repeatable headless browser verifier comparing the actual pre-pass commit with identical fictional household data. Measures row heights, between-row gaps, bottom-menu clearance, visible descendant containment, scroll bounds, bottom footer placement, and horizontal overflow. Checks light/dark geometry, unchanged phone heights including a taller phone, resizing without render, hidden Clock/Vision preferences, long content, multiple announcements, and expanded details. Writes screenshots, fixture and numeric evidence.
- `design.md`: Replaces the superseded top-aligned Board rule with this pass's minimum-fill rule and documents the unchanged responsive columns, natural phone sizing, and content-driven growth.
- `PASS32-CHANGES.md`: This record.

Only Board grid and card-shell geometry changed. Card markup, copy, order, visibility rules, interactions, stored data, sync, setup wizard, and section layouts remain intact. Both logged copy bugs remain unchanged: the Vision mission placeholder and Starter chores grouping text.

## Measured before and after

Baseline: `50fad3e:app/index.html`. Fixed local time: Monday, December 7, 2026, 10:00 AM, America/Chicago. Fixture: the existing fictional Alex/Jordan/Maya/Eli/Noa/Biscuit example, with its license unlocked and setup dismissed.

The signed clearance is **menu top minus the lowest card bottom**, measured at scroll position zero. Positive values are spare space above the menu. Negative values mean the content continues below the viewport and is reached by scrolling; they are not dead space or clipping.

| Viewport | Before clearance | After clearance | Grid gap | After row heights |
| --- | ---: | ---: | ---: | --- |
| 1180x820 | -344.69px | -386.73px | 8px | 514.31, 303.48, 288.64px |
| 1920x1080 | 238.91px | **14px** | 14px | 530.47, 395.23px |
| 2560x1440 | 598.91px | **14px** | 14px | 710.47, 575.23px |
| 390x844 | -1965.70px | -1965.70px | 8px | All ten natural heights identical to baseline |

At both wall sizes, all default cards fit above the menu and the final row ends exactly one grid gap above it. Every pair of successive rows is separated by exactly the grid gap. Every card in a row has the same measured height, with zero spread. Before, the largest difference within a row was 224.91px at 1180px and 149.31px at both wall sizes; after, it is 0px at all three sizes.

At 1180x820 the content retains its existing four columns, typography, controls, previews and artwork. The first row grows 31.41px from its former tallest card to separate Our Goals from the last goal preview; the other rows need 10px and 0.64px for their non-collapsing shell content. The page continues to scroll. No visible descendant extends beyond its shell and no card has overflowing scroll bounds. Phone heights are byte-for-byte equal as numeric arrays at 844px and 1440px viewport heights. Dark mode has the same card heights as light mode at every requested size.

Long titles, goals, announcements and expanded details grow the grid to 2955.33px at 1180px, 2586.83px at both wall widths, 5705.94px on phone, and 3843.70px on portrait tablet. All remain contained, with no horizontal page overflow. Scrolling leaves grid height stable. No JavaScript page errors were recorded.

## Verification

All required suites passed without modifying their assertions:

| Suite | Command | Result |
| --- | --- | --- |
| pass18 | `node tools/verify/pass18.mjs` with local server on 8118 | Passed |
| pass26 | `node tools/verify/pass26.mjs http://127.0.0.1:8128` | Passed |
| pass29 baseline | `node tools/verify/pass29.mjs before tools/verify/out/pass32/pass29` | Passed |
| pass29 current | `node tools/verify/pass29.mjs after tools/verify/out/pass32/pass29` | Passed |
| pass30 | `node tools/verify/pass30.mjs tools/verify/out/pass32/pass30` | Passed |
| pass31 | `node tools/verify/pass31.mjs tools/verify/out/pass32/pass31` | Passed |
| verify | `node tools/verify/verify.mjs http://127.0.0.1:8128/app/` | Passed |
| verify-light | `node tools/verify/verify-light.mjs http://127.0.0.1:8128/app/` | Passed |
| pass32 | `node tools/verify/pass32.mjs` | Passed |

Additional checks: `node --check tools/verify/pass32.mjs`, parsing all three inline app scripts with `node --check`, no em dashes in changed sources, and `git diff --check`. All passed. Browser suites use sandboxed headless Chrome. The Pass 18 suite's eight generated tracked screenshots were restored to their clean starting bytes. Existing untracked workspace files were preserved. Logs and regression artifacts remain under `tools/verify/out/pass32/` and are not committed.

Pass 29's final comparison and Pass 32 left a referenced Node transport pipe after their reports were written and Chrome exited. Closing those completed browser pipes let both commands return exit code 0. No assertion, application state, or report was changed during cleanup.

## Screenshots and evidence

Saved light-mode fictional household captures to `/Users/trewright/Applications/Custom_Apps/pass32-shots/`:

- `board-1180x820.png`
- `board-1920x1080.png`
- `board-2560x1440.png`
- `board-390x844.png`

Matching `before-board-*.png` files retain the four baseline comparisons. `fixture.json` and `verification.json` retain the shared fixture and full geometry proofs. Screenshots were visually reviewed at tablet, desktop, wall and phone sizes.

## Self-score

**9.5/10.** The required fill, containment, footers, responsive boundaries and regression checks pass. Deducted 0.3 because sparse cards still contain quiet space within their equal-height shells, and 0.2 because the landscape tablet needs about 42px more scrolling to keep all shell content and the Vision action clear. The established wall columns and partial final row remain intact.

Local commit: **Pass 32: Board cards fill the board**. No push or deployment. Luna verifies and pushes.
