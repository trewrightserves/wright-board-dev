<!-- Pass 36 change record.
Parts: per-file changes, shared-storage proof, measured shuffled fit, suites, screenshots and self-score.
Run: serve the repository on localhost:8128, then node tools/verify/pass36.mjs.
Invariants: fictional verification data, no production writes, local commit only.
-->
# Pass 36: Drag to arrange board cards

Source: Studio request 25, dashboard customization layer 2, December 7, 2026. Builds on Passes 32, 33 and 34 and preserves Pass 35's landing copy.

## Per-file changes

- `app/index.html`: Adds Arrange cards and Reset card order beside the existing show/hide choices in More > Screen & Settings > Settings > Display & idle screen. Arrange mode replaces card headings with named sage grips and 44px earlier/later controls, uses dashed forest edges, and shows a gold destination outline with a before/after label. Done returns to ordinary card behavior. The phone toolbar stays available while scrolling.
- `app/index.html`: Uses primary pointer events and pointer capture for mouse, pen and touch. A drop inserts the existing card node at the visible destination and reflows the grid. Touch gestures capture only on grips; edge scrolling reaches cards farther down the phone Board. Cancellation and drops outside a target leave the document unchanged. Existing normal actions are inert during Arrange mode, including synthetic clicks; keyboard focus survives node insertion. Vision rotation pauses during arranging. Card content and normal tap handlers remain intact.
- `app/index.html`: Adds the shipped sequence to seed settings as `cardOrder`, supplied to older documents by the existing defaults merge. Removes the unconditional startup save so loading a legacy document does not write new defaults. Explicit moves and Reset use the existing `save()` and Family Sync paths. Stable display ids include conditional medication, feelings and handover cards, plus individual public use-soon list previews. Hidden cards retain their saved slots. Default phone geometry remains unchanged; custom ordering puts auxiliary cards into the same natural single-column grid. Existing wall fill and rail code still owns available height. A shuffled evening Board tightens only Family Sync notice margins when its two tallest cards occupy different rows.
- `tools/verify/pass36.mjs`: Adds write-free legacy boot and defaults checks, unchanged household data checks, real mouse and Chromium touch dragging, live destination, cancellation, inert actions, both fallback arrows, phone touch, keyboard focus, Done, ordinary taps, reload, hide/reshow, Reset, and a real Family Sync PUT/pull against an isolated in-memory service. Measures shuffled layouts, full descendant containment, 44px controls, natural phone flow, mounted resizing, themes and evening fit. Writes the four requested screenshots, complete fixture and numeric JSON evidence.
- `tools/verify/pass34.mjs`: Excludes only the newly requested `#cardArrangementControls` row from its historical Settings markup equality check. Every other Settings node and every other section remains compared exactly.
- `tools/verify/pass35.mjs`: Removes the superseded app-byte-equality guard because Pass 36 intentionally changes the app. Keeps its four public companion pages pinned byte for byte, and retains every landing-copy, link, brand, layout and overflow assertion.
- `design.md`: Records Arrange visuals, interaction, storage, responsive flow and verification.
- `PASS36-CHANGES.md`: This record.

The Vision mission placeholder and Starter chores grouping copy are untouched. No floating Helper bubble was added. No card feature was added or removed.

## Storage proof

`settings.cardOrder` contains stable display-card ids in display order. The full sequence includes temporarily hidden or conditional cards. Rendered DOM order equals the saved sequence filtered to the cards currently shown. Rendering, responsive reparenting, entering/exiting Arrange and normalization do not save. Each explicit successful move saves once; Reset writes the shipped default explicitly.

The verifier loads a complete legacy household with no `cardOrder`, reloads the app, instruments household-key writes and checks the original raw JSON. Result: **zero household writes**, raw storage unchanged, merge input unchanged, and the shipped default available in memory. Public conditional list previews receive their original default slots; private lists stay excluded.

A real mouse drag changes DOM and saved order through the same insertion path. Both arrows and real touch pointers use that path. Reload retains the exact sequence; hiding Clock, reloading, and showing it again restores its previous slot without changing the saved order. Other household fields compare exactly before and after arrangement. Reset restores the shipped DOM sequence and survives reload.

An isolated second browser receives the custom sequence through the existing versioned Family Sync PUT and pull implementation. The outgoing document's `settings.cardOrder`, replica storage and replica DOM order all agree. No production service receives fixture data.

## Measured fit with a deliberate shuffle

Fixture: complete fictional shipped sample, all display preferences enabled, December 7, 2026 at 10 AM in America/Chicago. Twelve daytime cards include the existing handover list. Visible shuffled order: **Handover, Focus, Faith, Messages, Vision, Family Sync, Clock, Meals, Pulse, Responsibilities, Calendar, Routines**. No records or visible cards were removed to obtain a fit.

| Viewport | Normal Board document height | Arrange document height | Vertical wall overflow | Last row clearance |
| --- | ---: | ---: | ---: | ---: |
| 1920x1080 | 1080px | 1080px | 0px | about 14px |
| 2560x1440 | 1440px | 1440px | 0px | about 14px |
| 1180x820 | 1311px | 1378px | Natural tablet scrolling | Natural flow |
| 390x844 | 3835px | 4119px | Natural phone scrolling | Single column |

Both light and dark retain all cards and descendants inside their shells, with no horizontal overflow and no JavaScript errors. Wall document height equals viewport height in both ordinary and Arrange modes. All visible actions retain at least 44px targets. The wide rail remains intact and the bottom inset remains one grid gap. The phone follows the saved order in a natural single column without fixed-height clipping.

The thirteen-card evening fixture also fits both wall sizes in light and dark after moving Feelings to the beginning of the shuffled sequence. Its 1920px document is 1080px high and its 2560px document is 1440px high. Long authored content and the existing full tablet Board retain natural scrolling rather than clipping.

## Suite results

| Suite | Result |
| --- | --- |
| pass18 | PASS |
| pass26 | PASS |
| pass29 before and after | PASS |
| pass30 | PASS |
| pass31 | PASS |
| pass32 | PASS |
| pass33 | PASS |
| pass34 | PASS |
| pass35 | PASS |
| verify | PASS |
| verify-light | PASS |
| pass36 | PASS |

The two historical unchanged guards initially rejected the requested app/Settings additions; their narrow updates are described above. Existing assertions for unaffected content remain. Inline application scripts and changed verifier modules pass syntax checks. Changed sources contain no em dashes, and `git diff --check` passes. Pass 18's tracked capture files were backed up and restored byte for byte. Existing unrelated untracked files remain untouched.

Browser runs use sandboxed headless Chrome. The Pass 36 fixture freezes the existing Vision slideshow with its fixed clock so unrelated periodic renders cannot interrupt synthetic pointer sequences; other timers keep running. Some existing suites retained browser sockets briefly after writing successful reports; their completed processes were allowed to exit or rerun with a module-completion exit wrapper. Regression logs are in `tools/verify/out/pass36-regression/`; Pass 36's numeric evidence is in `tools/verify/out/pass36/verification.json`. Generated verification artifacts are not committed.

## Screenshots

Light-mode captures, visually reviewed, in `/Users/trewright/Applications/Custom_Apps/pass36-shots/`:

- `board-arrange-1920x1080.png`
- `board-rearranged-1920x1080.png`
- `board-arrange-390x844.png`
- `settings-display-1180x820.png`

The same directory contains `fixture.json` and `verification.json` with full numeric geometry and storage/sync evidence.

## Self-score

**9.4/10.** Required interactions, write-free defaults, shared persistence, wall fit and regressions pass. Touch is verified with real Chromium touch events and pointer capture; physical tablet finger feel remains a human review item. The existing tablet's natural scrolling is preserved.

Local commit message: **Pass 36: Drag to arrange board cards**. No push or deployment. Luna verifies and pushes.
