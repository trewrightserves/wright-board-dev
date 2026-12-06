# MotherBoard Pass 11

Changed only `app/index.html` and this report. No commit or deployment. Preserved all pre-existing working-tree changes. Read Pass 9, the design context, design.md, and Bible page 2 before editing.

## The four gaps

1. Added eight fine heading illustrations: sunrise/flag, sun/check, people, cloche, calendar, cross, linked nodes, and heart/pulse. Each uses a 24-unit drawing with a 1.25-unit stroke, rounded caps and joins, and a quiet 22px footprint. CSS masks inherit pinned `--ink`: Deep Forest in light mode, cream in dark mode. No new palette tokens. All eight titles retain the shared serif size.
2. Standardized navigation previews to a 48px minimum cadence, with 56px meal rows for their two text lines and photographs. Routine metadata now starts on its own aligned line; counts and calendar times use tabular numerals. Focus rows have consistent padding and a 32px minimum height; they are informational, not interactive. Empty-state paragraph spacing is balanced without adding records or hiding content. Supporting text remains at least .875rem; interactive targets retain 44px minima.
3. Reduced Faith's photo band from 66px to 40px and tightened its noninteractive Sabbath message spacing. Scripture, Prayer List, and Family Devotional retain at least 44px targets. Cards still grow for expanded Scripture and authored content. In the captured landscape sample, Calendar, Faith, and Pulse end at y=700; Sync ends at y=705. In portrait, Calendar and Faith both end at y=934.
4. Replaced the portrait tablet's three stacked header sections with a two-column arrangement: lockup above Show/Device on the left, full NIV verse on the right. At 834px, header height is 136px and the Board begins at y=140. No verse or viewer/device control was removed.

## Screenshots

Temporary artifacts outside the repository honor the two-file modification limit. Full-page captures include the fixed navigation at its viewport position.

- [834×1112 light tablet](/tmp/motherboard-pass11/light-834x1112.png)
- [1180×820 light tablet](/tmp/motherboard-pass11/light-1180x820.png)
- [1440×1000 light desktop](/tmp/motherboard-pass11/light-1440x1000.png)
- [390×844 light phone](/tmp/motherboard-pass11/light-390x844.png)
- [1180×820 dark tablet](/tmp/motherboard-pass11/dark-1180x820.png)

## Verification

Headless Chrome through the repository's installed Puppeteer, with GPU disabled and browser sandbox retained. The initial restricted launch failed; the approved run succeeded. Browsers closed after verification. Local server used only for this pass.

| Viewport | Horizontal overflow | Header height |
| --- | --- | --- |
| 834×1112 light | 0px | 136px |
| 1180×820 light | 0px | 140px |
| 1440×1000 light | 0px | 140px |
| 390×844 light | 0px | 231px |
| 1180×820 dark | 0px | 140px |

Visually reviewed both light tablet captures and the dark tablet capture against the reference. No browser page errors occurred during capture. Overflow here means horizontal overflow; portrait and phone intentionally scroll vertically.

Extracted inline scripts match the pre-pass snapshot byte for byte after removing only the eight new heading class attributes from their HTML strings. No logic, handlers, seed records, storage, migrations, Pulse calculations, or Scripture copy changed. Extracted JavaScript passes `node --check`; `git diff --check` passes.

Final interaction checks at 1180×820: Scripture opens, Calendar tab navigates, and every measured Board button/summary, header selector/Device summary, and tab meets 44×44px. Removing routine/chore/goal data in memory produces three “No data today” rings. No test data was saved.

## Remaining gaps and fidelity

**9.3/10 against Bible page 2. The 9.5 bar is not fully met.** This is a visual judgment, not a pixel similarity measurement.

The named heading-symbol, Faith-height, and portrait-header gaps are substantially closed. Preview rhythm is improved but remains less uniform than the Bible: two real routines leave visible space, responsibility actions occupy more room than the illustration, and honest Pulse context needs several lines. Portrait Sync and Pulse still have different natural heights. The 40px Faith photo is a deliberate balance compromise and has less photographic presence than the reference. The symbol set shares a line style but is simpler than the Bible's illustrated detail.

Required product differences remain: five functional tabs, actual household records, readable metadata, honest Pulse results, and a scrolling two-column portrait layout. Further convergence should retain those constraints. Long authored content, expanded disclosures, and different data can increase card heights; the near-even sample row is not a fixed-height guarantee.
