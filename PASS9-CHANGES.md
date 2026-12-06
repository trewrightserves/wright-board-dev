# MotherBoard Pass 9

Updated only `app/index.html` and this report. No commit or deployment. Preserved the pre-existing working-tree changes, including changes outside the app. Read `refs/DESIGN-CONTEXT.md`, `design.md`, Bible page 2, and `PASS7-CHANGES.md` before implementation.

## Changes

- Vision uses `/assets/vision-landscape.webp`, with the existing Our Goals action overlapping the lower photo edge.
- Meals use the three supplied food photographs as 42px row thumbnails. Meal names, unplanned states, cook attribution, and navigation are unchanged. Images are decorative, not claims about the saved meal plan.
- Faith has a quiet 66px photo band, cropped toward the open Bible, above the existing Scripture disclosure and chevron rows. NIV copy remains unchanged.
- The fictional seed records for Alex, Jordan, Maya, Eli, and Noa carry their corresponding `/assets/avatar-*.webp` paths. No migration or saved-household rewrite was added. The existing avatar renderer and initials fallback are unchanged.
- Header uses `/assets/logo-a.svg` in the existing mark slot, retaining the wordmark, position, and responsive dimensions.
- The five existing tabs retain their labels and destinations. New scalable line drawings depict a heart home, bound calendar, checked clipboard, utensils, and connected modules. Glyphs inherit readable ink in both modes.
- Tightened grid gaps, header bands, and landscape card minimum heights. Card titles use a quieter serif weight. Supporting Board text previously below 14px now uses `.875rem`; card actions and disclosure targets retain at least 44px.
- No new color tokens. Photography is unfiltered; dark surfaces and icon ink derive from pinned tokens.

## Screenshots

Screenshots are outside the working tree to honor the two-file modification limit. These are local temporary artifacts, not committed or hosted assets.

- [834×1112 light tablet](/tmp/motherboard-pass9/light-834x1112.png)
- [1180×820 light tablet](/tmp/motherboard-pass9/light-1180x820.png)
- [1440×1000 light desktop](/tmp/motherboard-pass9/light-1440x1000.png)
- [390×844 light phone](/tmp/motherboard-pass9/light-390x844.png)
- [1180×820 dark tablet](/tmp/motherboard-pass9/dark-1180x820.png)

## Verification

Headless Chrome via the repository's installed Puppeteer. Playwright CLI could not run because npm cache writes were denied. Browsers were closed after each run. Final layout captures ran in order: 834×1112, 1180×820, 1440×1000, 390×844, followed by dark tablet.

| Viewport | Document width | Horizontal overflow | Grid |
| --- | --- | --- | --- |
| 834×1112 | 834px | 0px | 2 columns |
| 1180×820 | 1180px | 0px | 4 columns |
| 1440×1000 | 1440px | 0px | 4 columns |
| 390×844 | 390px | 0px | 1 column |
| Dark 1180×820 | 1180px | 0px | 4 columns |

- At landscape tablet size the last card ends at y=737, before the fixed bottom bar at y=750. Portrait tablet intentionally scrolls through four rows.
- Rendered asset images loaded successfully; Vision background was visually confirmed. No browser page errors.
- Tab targets measure 224×57px on landscape tablet, 155×57px on portrait tablet, and 66×76px on phone.
- Inspected both light tablet screenshots against Bible page 2. Confirmed Faith crop, Vision photo/pill, food thumbnails, portraits, and tab artwork.
- In-memory behavior checks: all five seed photo paths match; no-photo member renders initials; removing routine/chore/goal inputs produces three neutral Pulse rings with “No data today”; Scripture opens; Calendar tab navigates.
- Script diff against the pre-pass working-tree snapshot contains only five seed-avatar assignments and presentation markup in `vBoard`. All other JavaScript is byte-identical, including storage, migrations, handlers, pricing, trial, sync, and Pulse calculations. Existing households follow the unchanged saved-data loading path.
- Extracted inline JavaScript passes `node --check`; `git diff --check` passes.

## Remaining gaps and fidelity

**8.8/10 against Bible page 2.** This is an honest visual assessment, not a pixel similarity measurement. The supplied asset and production-mark gaps from Pass 7 are closed. The 9.5 bar is not met.

Exactly what remains between this pass and 9.5:

1. The Bible's card headings pair fine illustrated symbols with lighter, compact type. This pass improves the bottom glyphs and title weight, but card headings remain text-only. A coherent eight-card heading icon set and more precise type calibration are still needed.
2. The Bible's composition has more uniform, tightly packed preview rows. Real routine metadata, responsibility actions, the Sabbath message, and honest Pulse explanations create a less even silhouette and more empty space in sparse cards. Reaching its rhythm needs a further presentation-only preview layout that retains this information, 14px text, and 44px targets.
3. The Faith card ends 37px below its neighboring second-row cards. Its photo and existing rest message need further layout balancing to approach the Bible's even lower edge without crowding rows.
4. The portrait header consumes more height than the target's single landscape lockup. A more compact portrait-specific arrangement would improve first-screen information density while preserving the verse and device/viewer controls.

Required product differences remain: five tabs rather than the Bible's nine destinations, real sample data rather than fabricated five-person completion rows or meal plans, honest Pulse percentages, and a scrolling two-column portrait layout. These are not reasons to invent data or shrink functional text below the floor. The staged room, tablet bezel, plants, and sunlit table in the Bible are reference presentation scenery, not app UI.
