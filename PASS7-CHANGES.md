# MotherBoard Pass 7

Updated only `app/index.html`, this report, and generated screenshots. No commit. The supplied context and recipe were read before inspecting Bible page 2. The explicit Pass 7 four-column target and Concept A direction override the older three-column and Concept B entries in design.md.

## Changes

- Centered Georgia MotherBoard lockup with FAMILY COMMAND CENTER, circuit-heart house mark without the previous chimney, and a bordered Proverbs 31:27 (NIV) verse card.
- Four columns and two rows from 1000px upward; two columns on portrait tablet; one on phone. At 1180×820 all eight cards end at y=739, above the bottom bar.
- Sage, butter, peach, and sky header bands; quiet cream card bodies; consistent serif card titles.
- Vision is a bounded mission preview with a CSS landscape placeholder and Our Goals pill. Full vision content remains available through the existing action.
- Routine checks retain real completion state. Responsibilities retain existing avatar/photo support, real n/m counts, and sage progress fills. Supplemental duties use a disclosure.
- Three meal rows use structured CSS plate thumbnails. No external photos or invented meal plans were added.
- Calendar shows three day rows with the existing full-calendar action, including the total when more events exist. Faith uses chevron rows and an expandable NIV Scripture preview.
- Family Sync has a This Week’s Focus checklist and pill action. Pulse uses sage, butter, and peach rings with unchanged calculations and neutral no-data states.
- Existing five tabs retain their labels and destinations, with a fixed labeled icon bar. Utility notices, sample-family setup, weather, and filter explanation follow the grid.
- Dark surfaces derive from the existing pinned pine-slate tokens.

## Tablet comparison

Images are paired with the Bible below. View the landscape viewport capture at native size for the primary composition comparison. Full-page captures also show the retained setup, notices, and auxiliary features below the Board.

| Bible page 2 | 1180×820 light viewport |
| --- | --- |
| ![Bible](refs/mb-la-2.png) | ![Landscape tablet](output/playwright/pass7-1180x820-viewport.png) |

| Bible page 2 | 834×1112 light viewport |
| --- | --- |
| ![Bible](refs/mb-la-2.png) | ![Portrait tablet](output/playwright/pass7-834x1112-viewport.png) |

Screenshot paths:

- `output/playwright/pass7-834x1112-viewport.png`
- `output/playwright/pass7-834x1112.png` (full page)
- `output/playwright/pass7-1180x820-viewport.png`
- `output/playwright/pass7-1180x820.png` (full page)
- `output/playwright/pass7-1440x1000-viewport.png`
- `output/playwright/pass7-1440x1000.png` (full page)
- `output/playwright/pass7-390x844-viewport.png`
- `output/playwright/pass7-390x844.png` (full page)
- `output/playwright/pass7-dark-1180x820.png`

## Verification

Final light captures ran in the required order: 834×1112, 1180×820, 1440 desktop, 390 phone. Headless Chrome was closed after each audit run. Playwright CLI was attempted; its cache directory was blocked, so the repository’s installed Puppeteer was used for headless capture instead.

| Viewport | Document scroll width | Horizontal overflow | Grid |
| --- | --- | --- | --- |
| 834×1112 | 834 | 0px | 2 columns |
| 1180×820 | 1180 | 0px | 4 columns |
| 1440×1000 | 1440 | 0px | 4 columns |
| 390×844 | 390 | 0px | 1 column |

- JavaScript outside `vBoard` is byte-identical to HEAD. Changes inside that renderer are presentation and preview markup; seed data, tally calculations, handlers, pricing, trial, storage, and sync code were preserved.
- `node --check` passed for the extracted inline JavaScript; `git diff --check` passed.
- Dark audit at 1180×820: no overflow; computed background `#131e1e`, card `#1e302e`.
- In-memory no-data audit: cleared chore/routine/goal inputs without saving; all three rings showed neutral dashes and “No data today,” with no percentages.
- Calendar tab navigation and Scripture disclosure passed; no browser page errors during that audit.

## Remaining gaps and fidelity

**Fidelity: 7.8/10 against Bible page 2.** The landscape composition now matches the centered brand, verse, 4×2 tinted cards, and labeled bottom bar. This is a visual assessment, not a pixel-diff score.

- Real landscape, food, Faith photography, and family portraits remain an asset pass. Existing demo people have initials rather than photo data; their records were left intact.
- The mark is an inline circuit-heart house treatment, not an imported final Concept A vector master.
- The Bible’s nine destinations remain the app’s required five tabs. Their simple glyphs do not yet match its illustrated icon set.
- The real demo has two due routines, two people with responsibilities, unplanned meals, and honest 0%/33%/0% Pulse values. These deliberately differ from the Bible’s illustrative content.
- Portrait tablet scrolls through four rows; phone stacks all cards. Expanding Scripture or duties can increase card height.
- The Bible has denser microtype and richer scenery. This pass preserves readable supporting text and 44px controls, with taller cards and additional household/filter context below the grid.
