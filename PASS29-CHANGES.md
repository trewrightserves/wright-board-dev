<!-- MotherBoard Pass 29 change record.
Major parts: per-file changes, settings map, palette treatment, verification, screenshot evidence, and self-score.
Review: serve the repository root on port 8128 and open /app/ with the fictional fixture.
QA: node tools/verify/pass29.mjs before|after; compare this commit with d104a99.
-->
# Pass 29: Headerless wall board and neutral palette

## Per-file changes

- `app/index.html`: Removed the board and section topbar and Device dropdown markup, positioning rules, and wide forest header treatment. The bottom navigation now stands independently. The remaining branded header is named `setup-shell` / `setup-header`, retained only for setup, and physically detached from the document on every other app screen. A pre-render CSS guard also prevents a saved household from flashing the setup header while sync opens.
- Kept the setup logo, wordmark, verse, responsive header geometry, and trace divider. These shared brand, verse, and header styles remain because the wizard still uses them. Wizard step logic and copy are byte-identical to Pass 28, which retained Pass 27's flow. Public landing, start, help, whats-new, and roadmap are unchanged.
- Moved the original persistent control elements into More, above its existing Display and Settings destinations. A hidden parking container holds them between screens, and `parkScreenControls()` moves them out before a screen replaces its markup. This preserves their element identities, one-time listeners, and existing handlers through viewer changes, settings changes, sync refreshes, and navigation. The Sound alerts handler is byte-identical to Pass 28.
- Added display-only Clock, stable id `clock` in `settings.displayCards`, defaulting to shown. Its h2 and line icon match the neutral card titles. The large device-local time refreshes every `BOARD_CLOCK_REFRESH_MS = 30000`, without a reload or whole-board render. The full date rolls across midnight. Proverbs 31:27 (NIV) appears beneath it with its exact wording. Clock has no click handler or dialog.
- Moved the existing Calendar card, including its original event/feed code, into second position. Default order is Clock, Calendar, Family Vision, Daily Routines, Responsibilities, Meals, Faith, Family Sync, Family Pulse, Messages. No second calendar was created.
- Registered Clock in Settings > Display > Cards on the home Board. Existing `migrate()` already merges saved display-card preferences over defaults: an older document without `clock` receives `true`; an explicit `clock:false` survives migration and reload. This version has **no saved card-order field, registry, or reorder UI**. Consequently there are no persisted positional choices to overwrite. The new first/second positions apply to its existing fixed default sequence; all existing visibility preferences remain intact. No order migration or new order data model was introduced.
- The app's standard top gutter is now 14px. The standalone compose action moves below the grid, preserving its existing handler while allowing the grid to begin at that gutter. At wide sizes, the frame still starts at y=14 and the cards at y=56, retaining Pass 28's 42px clearance for corner traces. Tablet cards begin at y=14. Pass 28 breakpoints, track widths, columns, horizontal padding, frame, glow, and bottom tab geometry remain. Card-specific selectors replace old positional selectors so moved/hidden cards retain their original content styling and minimum heights. Cards still align at the top and size to content.
- The sample-family banner and Set up my family action retain their existing markup and location below the grid. The other board notices, Faith content, photos, routines, Messages behavior, and shared family records are preserved. Only three PIN help references were corrected from the old header/top location to More.
- `design.md`: Recorded the new app direction so the former pastel-header and phone-header rules no longer conflict with this brief. Public-page art and the pinned pine-slate tokens remain.
- `tools/verify/pass29.mjs`: Added repeatable paired screenshots and proofs for shell removal, fixed/advancing local time, midnight, visibility migration, control identity, actual sound scheduling, fullscreen attempts/failures, sync actions through More, PIN, viewer filtering, both palettes, responsive geometry, and complete setup.
- `tools/verify/pass18.mjs`: Opens More with `#tabs [data-tab="more"]` instead of opening `.device-menu` before clicking the unchanged `#displayBtn`. Its diagnostic now checks the More controls. All existing message/sync assertions remain.
- `tools/verify/verify.mjs` and `verify-light.mjs`: Updated the obsolete sample-family text match to the current Explore the example board first action. They now assert an actual Clock-containing board, absent setup header, no overflow, and no page errors. Updated the header metric selector to `header.setup-shell` and the settings-presence metric to `#moreControls #viewerSel`. Each uses an ephemeral browser profile, intercepts optional external services, and writes to its own `out/pass29/` subdirectory. The light harness uses `--disable-gpu` in place of its old `--no-sandbox`; all capture browsers keep Chrome's sandbox enabled.

## Where every topbar item landed

All items below are in **More > Screen & Settings**, directly above the existing Display and Settings destinations.

| Former item | New home and preserved behavior |
| --- | --- |
| Show | `#viewerSel`, labelled Show, above the controls. Everyone/person filtering and parent PIN gates use the original change handler. |
| Trial status | `#trialPill`, first position in the controls. Original trial/licence rendering remains; the trial surface is neutral. |
| Family Sync | `#syncBtn`, with `#syncDot` and `#syncLbl`. Opens the existing Settings Family sync group with the same `gotoSettings('sync')` handler. Turn on, Sync now, join, copy code, and stop remain in that group. |
| PIN lock | `#pinLockBtn`. Still appears only when a PIN exists. Original session lock/unlock handler and keypad remain. |
| Privacy mode | `#privacyBtn`. Same `openDisplay('privacy')` handler. |
| Display | `#displayBtn`. Same `openDisplay(DB.settings.idleMode)` handler. The existing More Display destination also remains. |
| Sound alerts | `#soundAlerts`, with switch role, `aria-checked`, and visible On/Off. Same device-local storage key, chime gate, and synchronous fullscreen attempt on both toggle directions. |
| Proverbs verse | Clock card, small beneath its full date. Setup's original verse also remains. |
| Brand artwork | The original setup header and existing lock/display artwork remain. Board and section screens have no brand header. |

## Neutral surfaces and dark treatment

The shared `--card-heading-surface` resolves to `--card` in both themes. `.card > h2:first-child`, the Board title rule, and the Vision title rule all use it. The old numbered sage/butter/peach/sky title overrides are removed. Titles use Warm Charcoal #242923 in light mode, with the existing icons in Deep Forest. Weight, size, and the retained hairline establish hierarchy. No card radius, border, or track geometry was redesigned.

Changed Board title surfaces: **Clock, Calendar, Family Vision, Daily Routines, Responsibilities, Meals, Faith, Family Sync, Family Pulse, and Messages**. Shared section-card title surfaces follow the same rule wherever rendered: Calendar, Chores, Routines, Coins & Rewards, Meals, Recipes, Lists, Medicine, Habits/Health, Vision, Bills & Debts, Discipline, Helper, Handover, Caregiver Card, Play, Display, More's Screen & Settings, and Settings. Weather, setup checklist, medication reminders, feelings, coin-summary, and handover extras also inherit the shared title treatment when they render a direct card heading.

Supporting category paint follows the same discipline: Calendar day labels and ordinary tags use neutral `--card2`; all three Pulse progress rings use the one existing forest action token instead of separate green/yellow/peach category colors. Coins, pending-sync indicators, and Calendar job markers use readable forest/cream ink rather than champagne. Trial status uses a neutral surface; the existing semantic Unlocked success state remains. People colors, avatar rings/fills, person/event/feed markers, routine step icons, content photography, authored content colors, warning states, and celebrations retain their existing values. Champagne remains in the circuit/brand decoration and static glow. The bottom tabs retain Pass 28 styling and geometry.

Dark cards and headings both use pinned pine-slate **#1E302E**, with cream **#F4EFDC** titles. Secondary neutral surfaces use **#263B36**. The existing dark action fill/label tokens, traces, and glow remain. No light pastel title bands survive in dark mode.

## Verification

- Started on `main` at `d104a99`. All pre-existing untracked artifacts were preserved. No dependency installation, deployment, or production write was performed. The app is static HTML/CSS/JavaScript and has no separate build step.
- `node tools/verify/pass29.mjs before` captured the exact `d104a99:app/index.html` through local request interception. `node tools/verify/pass29.mjs after` verifies the local app using the same fictional family, fixed December 7 date, America/Chicago timezone, settled images/fonts, and sandboxed headless Chrome. Optional services, including setup lead submissions and Family Sync, are intercepted locally.
- Required light captures at **1920x1080, 1180x820, and 834x1112** show no header, Clock first, exactly one Calendar second, and no top gap. Track widths remain **348px x 5**, **282px x 4**, and **399px x 2**, respectively. Bottom tab boxes and individual tab widths match Pass 28 exactly. The wide trace frame and selected-tab glow are asserted present. All ten main card surfaces and title surfaces match in each palette.
- Clock shows **10:00 AM**, **Monday, December 7, 2026**. Advancing the fixture by one minute and waiting for the real interval produces **10:01 AM** without navigation/reload. Advancing to midnight produces **Tuesday, December 8, 2026**. Clicking Clock opens no dialog. An explicit hidden-clock preference survives reload.
- From More, Show changes the selected person, filters the same routines/responsibilities context, persists across navigation, and preserves the exact original controls element. Privacy and Display open the original overlays. Family Sync opens its existing settings group; **Turn on sync and Sync now complete against an in-memory mock**. A PIN is set through the original dialog; the moved button locks, then unlocks through the original four-digit keypad.
- From More, Sound Off produces **zero oscillators**, false from `messageChime()`, and **one fullscreen attempt**. Sound On produces **two real Web Audio oscillators**, true from `messageChime()`, and **one attempt targeting the document element**. Off survives reload; reload makes zero fullscreen requests. Rejected, missing, and synchronously throwing fullscreen APIs do not break the switch or chime gate. This proves scheduling and requests, not physical speaker output or hardware fullscreen entry.
- Setup retains its header dimensions, brand text, and verse at 1180x820 compared with Pass 28's unchanged tablet setup header. The verifier completes Welcome, install guidance, home/owner entry, people, vision, and final household creation, then confirms the new board and absent header. Source comparison proves setup logic/copy and the Sound handler remain identical.
- Additional Board widths **390, 1181, 1440, and 2560** have no horizontal overflow. More is also checked at **390, 834, and 1180**. Headerless shared section surfaces are checked in both light and dark. **Zero JavaScript page errors** across the Pass 29 run.
- Existing **pass18** passed: migration, two-device fast polling, urgent re-chime, acknowledgment sync, stopped chime, conflicting sends, note rotation, licence gate, sender/viewer preservation, 140-character limit, tablet overflow, and zero page errors. Six mock GETs and six mock PUTs. A temporary copy changed only localhost port 8118 to 8128 and output paths, preserving historical screenshots.
- Existing **pass26** passed for local landing and app: zero feedback widgets, vendor globals, or vendor requests.
- Existing **verify** and **verify-light** passed on the actual example board at **390x844** and **1440x900**, with no header, no overflow, and zero page errors. Updated selectors and their reasons are listed above.
- `node --check` passes for the extracted app script and changed verifiers. `git diff --check` passes. Grep proof: `rg -n 'topbar|device-menu|device-controls|header\.top' app/index.html` returns **zero matches**. Historical pass verifiers retain their original baseline terminology where necessary. No new em dashes appear in comments or UI copy.

## Screenshot evidence

Saved to `/Users/trewright/Applications/Custom_Apps/pass29-shots/`:

| Viewport | Before | After |
| --- | --- | --- |
| 1920x1080 | `before-1920x1080.png` | `after-1920x1080.png` |
| 1180x820 | `before-1180x820.png` | `after-1180x820.png` |
| 834x1112 | `before-834x1112.png` | `after-834x1112.png` |

Additional viewport PNGs: `after-more-1920x1080.png` shows Show, licence status, synced control, configured PIN lock, Privacy, Display, and Sound Off in their new home. `after-dark-1920x1080.png` shows the headerless pine-slate board. `fixture.json`, `before-verification.json`, and `after-verification.json` retain repeatable fixture, geometry, and behavior evidence. Browsers were closed after verification; only task-created temporary verifier copies were removed.

## Self-score

**9.6/10 against this brief and the applicable DesignCode rules in `design.md`.**

- Deducted 0.3: the unchanged content-height grid still puts lower cards below the fold at tablet sizes. Preserving the requested columns, touch targets, and content geometry takes priority over squeezing ten cards into one tablet viewport.
- Deducted 0.1: the full verse wraps across more lines in the narrow landscape-tablet Clock card. It stays readable, but the wide Clock composition has more breathing room.

The local commit is ready for Luna to verify and push. Actual Vibe speaker output and browser-granted fullscreen entry remain device checks; the automated evidence proves the unchanged audio gate and correctly targeted fullscreen requests. No push was performed.
