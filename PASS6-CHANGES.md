# Pass 6: restraint, palette consensus, auxiliary views

Implemented Dec 4, 2026. Working-tree changes only; no commit or deployment.

## A. Text-color rule

`design.md` now forbids Champagne Gold #C5A46D and Muted Sage #98B08C as text or small-icon colors. Pinned Warm Charcoal #242923 as the body/notes/list neutral and Bronze #8F6D32 as interactive gold in light mode. Forest remains the label and heading ink. Dark text uses cream.

- Added `--text` and `--interactive-gold`; removed gold label ink from `--accent2`. Supporting light labels now use forest.
- Body, notes, lists, recipe instructions and textareas use charcoal in light mode. Verse words use readable ink; gold traces remain intact.
- Focus outlines, selected calendar outlines, the PIN control border and the vision navigation border use interactive bronze in light mode.
- Calendar event colors and personal avatar colors now live on edges; words/initials sit on neutral surfaces. Vision cards retain the chosen color as a thin top edge rather than a full colored field.
- Sync status words render in readable ink through a targeted CSS rule. The sync subsystem itself remains byte-identical to HEAD.
- Success messages and positive ledger numbers use readable ink. The decision wheel uses 20% color fills with theme-aware text rather than white text on saturated sectors.

Calculated WCAG contrast against Warm White: champagne 2.28:1, muted sage 2.28:1, bronze 4.62:1, forest 7.45:1, charcoal 14.34:1. These calculations explain the token roles; they are not a claim of an exhaustive WCAG certification.

## B. Dark warmth and state separation

Pinned the following pine-slate surfaces in both code and `design.md`: background #131E1E, secondary background #192827, card #1E302E, secondary card #263B36, line #3F554D, sky tint #263C3B. They replace the visibly bluer pass-5 surfaces.

Primary fill stays #C4E0AA with #1D2B16 labels, including selected controls and setup choice descriptions. That label/fill pair measures 10.35:1. Cream #F4EFDC on the new card surface measures 12.01:1.

Completed/success fill is now teal #76B9A4 in dark mode, rather than the earlier yellow-green #9CCB85. Primary actions remain pale green; completed checkboxes retain check marks. This separates action from completion by hue, lightness and mark. Light success fills remain unchanged. Cream ink, logo and gold circuit traces stay.

The unlock screen now follows the theme, including its price panels, input, verse and vision copy. Pricing, payment conditions and unlock behavior are unchanged.

## C. Restraint

- Reduced desktop leaf opacity from .5 to .16; retained the ornament and its existing phone hiding rule.
- Reduced competing background wash opacities to .035/.025. Removed the dormant sunrise wash from the vision style and the active gradient from the vision strip.
- More-menu stacks and vision cards use neutral surfaces. Pastels remain in small header bands, pills, warnings and small option panels.
- Reduced functional emoji in lock controls, routine/habit streak labels, discipline clear states, schedule markers, medicine status and display information. Kept family content, routine-step content, feelings choices, weather symbols and celebrations.
- Retained every feature and all required brand marks, including both logos, verse placements and circuit dividers. Repeated operational controls remain available; see the density findings below.

## D. Auxiliary-view audit

Method: local headless Chrome with GPU disabled, at **320 × 900, 390 × 900 and 1440 × 900**, each in **light and dark**. Captured and visually reviewed screenshots/contact sheets, plus measured visible targets, horizontal overflow and text floors. The main sweep covered 52 named views/states across six configurations (312 captures). Focused follow-ups covered confirmation dialogs, scrolling editor bottoms and fixed defects (108 checks in the final focused run); another 48 checks covered alternate modes. Both final runs report zero failures. Dialog options were expanded; long dialogs were also scrolled to their final action.

Browser state was an isolated temporary profile. Fixture changes affected that profile only. External requests were blocked; join/restore screens used local fixtures and their destructive confirmation buttons were not submitted. Real sync, payment, import, file-picker and purchase operations were not performed.

Every table row was checked at phone and desktop widths in both themes. “Shared fixes” refers to readable text tokens, neutral surfaces, wrapping rows, scrollable dialog bounds and 44px minimum small buttons.

| View / state | Findings and disposition |
| --- | --- |
| Board | Muted/gold copy and colored avatars; fixed shared ink and neutral initials. Kept all eight cards in their original order. |
| Calendar, month and week, selected-day panel | White event text on arbitrary colors and pale gold selection outline; neutral event surfaces, colored edges, bronze selection. Phone week uses one column. |
| Calendar event add/edit, notes expanded | Bronze More options label; charcoal notes, bounded inputs and scrolling. Save remains reachable. |
| Connected-calendar event detail | Readable title/details and neutral dialog verified; decorative feed dot retained. |
| Remove-calendar confirmation | Shared theme/target rules verified; keep/remove controls fit. |
| Chores & Jobs, add form | Shared label/body palette and wrapping controls verified. |
| Chore editor, daily/weekdays/date and advanced coins | Verified schedule selectors and expanded options; scrolling retains final Save action. |
| Routines, creation/templates | Quieter streak label and neutral avatars; content step icons retained. |
| Routine editor and icon picker | Small delete buttons could fall below 44px because of row min-width reset; added specific minimums. Verified bottom actions and picker. |
| Coins & Rewards, shop, adjustments and history | Positive numbers use readable ink; neutral avatars. Repeated redemption rows remain a density finding. |
| Discipline, logging and behaviour/privilege management | 320px overflow and inline 22px delete targets in unbroken tags; replaced management tags with wrapping list rows and 44px buttons. `.tag` itself remains nowrap. |
| Meals, week planner and inline meal editor | Shared palette/targets verified; editor wraps. Seven-day stack remains a density finding. |
| Meal variation-note dialog | Theme, 44px controls and readable notes verified. |
| Recipes, add form and saved recipes | Charcoal instruction copy and wrapping ingredient/action rows. |
| Lists, Board and Checklist modes | Charcoal list items, neutral surfaces and wrapping action rows verified; retained privacy controls and aisle grouping. |
| Medicine tracker | Neutral status marks/avatars and shared palette verified. |
| Medicine add/edit, daily/every-other/weekdays, stock options | Expanded options and alternate schedules checked; final action remains reachable after scrolling. |
| Habits and feelings | Small delete buttons fixed. Phone seven-day chart now uses a three-column grid with day labels on the corresponding 64px-high controls, avoiding sideways chart scrolling. Feelings emoji retain meaning. |
| Vision, words, yearly targets and board | Removed colored tile fields; neutral cards with chosen-color edges. Fixed target/reorder/delete minimums and dark progress labels. |
| Vision-card add/edit | 41.6px inline swatches increased to 44px; fields and actions fit. Swatch colors remain literal color choices. |
| Bills & Debts, empty and populated, payment input | Shared wrapping, 44px actions and body ink verified. Empty-state trophy retained as a celebration. |
| Helper, pasted-text form and approvals panel | Shared body ink, neutral surfaces and wrapping controls verified. |
| Caregiver Card | Notes/medicine states use readable neutral ink; replaced functional medicine emoji with marks. |
| Handover | List rows wrap, controls remain reachable and list text uses charcoal. |
| More | Removed alternating large pastel menu tiles; neutral menu stack preserves every destination. |
| Display settings / forecast auxiliary page | Warm dark surfaces and 44px controls verified. Live forecast content was unavailable with external requests blocked; existing fallback was audited. |
| Display clock, privacy, vision mission/card, Vision + today information | Scrollable overlay with room for exits; moved transient hint above content so it no longer overlaps parent exit controls. Removed redundant information emoji; retained weather symbols. |
| Settings: People & Pets | Wrapping rows/section subtitles; shared ink. |
| Settings: Parent controls, locked gate | Text-only lock label; verified gate and PIN pad. |
| Settings: Duties | Wrapping shared rows and readable labels verified. |
| Settings: Weather | Shared inputs, labels, checkbox targets and fallback copy verified. |
| Settings: Family sync off/on/pending | Forest/cream status ink, including pending state; code wraps. No sync algorithm changes. |
| Join-family confirmation | Local fixture; long confirmation button wraps and retains 44px minimum. |
| Settings: Display & idle screen | Select/options, card toggles and preview controls fit in both themes. |
| Settings: Licence, trial and owner controls | Readable price/control text, wrapping controls; owner variant checked. |
| Settings: Vision reset | Shared target/palette rules verified; reset was not executed. |
| Settings: Your data, backups and Help link | File input overflow contained with max-width; long section subtitles wrap. Help keeps its 44px link target. |
| Restore-backup confirmation | Local fixture; readable replacement explanation and wrapping confirmation actions. No restore executed. |
| Person/pet add/edit, photo and caregiver fields | Bounded file input, readable initials, charcoal notes; bottom Save reachable after scrolling. |
| PIN set/change | Both forms fit; readable labels and dark primary labels verified. No digest changes. |
| PIN entry/error/remove | 44px pad and error copy verified; removal uses the same existing pad. No real PIN changed. |
| Unlock, payment-link present/absent, bottom controls | Fixed light-only surfaces and dark-invisible copy. Overlay scrolls to Unlock, export and Help; primary labels stay dark. |
| First-run setup: Your home | Theme-aware primary choice and description; no clipping. |
| First-run setup: Your people | Roles, color input and member list checked, including scrolling bottom actions. |
| First-run setup: Starter chores | 44px checks and readable labels; next/back fit. |
| First-run setup: Done | Summary wraps, completion action remains reachable. Setup was not submitted. |
| Celebration overlay | Theme-aware card, content emoji retained, reduced-motion behavior retained. |

No known target-floor, text-floor or page-overflow defects remain in the checked states after corrections. The decorative Founders Edition wordmark subtitle retains the two pass-5 type-floor exceptions. Browser-native file/color pickers and select popups are owned by the OS, not styled or visually audited here. Actual external forecast payloads, custom wallpaper/photos and arbitrary imported family data remain outside this local fixture audit.

## E. Regression guard and verification

Reviewed the complete diff against HEAD (`607bd6d`), including every removed line. Removed/changed lines map to:

- A: token and text roles, gold control treatment, neutral avatar/event text, readable wheel/ledger copy.
- B: pine-slate dark tokens, success separation, theme-aware unlock surfaces and labels.
- C: wash/leaf/menu/tile restraint and functional emoji reduction. Obsolete wash comments were updated alongside their styles.
- D: discipline management row markup and inline minimum removal, phone day-label attributes, shared wrapping/scrolling/target fixes.

No feature handlers, routes, persistence behavior or data calculations were removed. `.tag` still has `white-space:nowrap`.

Byte comparisons against HEAD pass for the complete demo seed function, trial/license/unlock logic, and the sync subsystem from `persistSyncCfg` through polling/open/copy functions. Endpoint/URL inventory, storage-key/digest declarations and all six $23/$38 occurrences match. The four Proverbs 31:27 references and verse words remain unchanged; only surrounding styles changed. Card names and order are unchanged. PIN hashing and unlock digests are unchanged.

Inline JavaScript passes `node --check`; `git diff --check` passes. The main sweep found small-control overrides and Discipline overflow; focused checks after fixes pass. Focused checks also report zero Champagne Gold/Muted Sage text matches. No stored real household data was changed.

Temporary evidence and measurement JSON are in `/tmp/pass6-audit/` (`results.json`, `focused.json`, `variants.json`); the scripts are `/tmp/pass6-audit.mjs`, `/tmp/pass6-focused.mjs` and `/tmp/pass6-variants.mjs`. Screenshots use width-theme-view filenames. These are local review artifacts, not app assets. Existing untracked `tools/` was left unchanged.

## Scored review and remaining findings

Scores are my design judgment, not an independent reviewer vote. The before score is reassessed against this pass's stricter consensus and expanded audit, so it differs from pass 5's narrower 9.3.

| Bar | Before | After | Evidence |
| --- | ---: | ---: | --- |
| design.md, including the approved consensus | 8.8/10 | 9.5/10 | Pinned tokens, contrast calculations, protected-content comparisons, six-configuration audit, corrected 44px/overflow defects. |
| FridgeBoard restraint: calm of a near-empty board | 8.2/10 | 9.2/10 | Neutral menu/vision stacks, faint ornament, quieter washes and fewer functional emoji; remaining dense auxiliary layouts below. |
| Overall | 8.5/10 | **9.4/10** | Stronger consistency and coverage; full restraint bar still has a visible gap. |

**I do not judge the whole build to be at 9.5 yet.** The exact remaining restraint gap is the phone Meal Planner's seven-day stack and the Coins shop's repeated per-person redemption rows. A summary-first expansion pattern for days and rewards would reduce visible repetition while preserving every operation. This pass keeps those existing interaction structures and lists their density openly rather than removing controls or features. These are density findings, not unresolved overflow/target defects.

No logo, verse or circuit trace was removed to gain whitespace. Those marks are required even where a stricter minimalism would omit them. Physical-device rendering/performance, custom images and live forecast data are not validated by the headless local audit.
