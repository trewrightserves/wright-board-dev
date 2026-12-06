# Pass 5 review

Before: **8.3/10**. After: **9.3/10**, against design.md. This is a source review plus headless browser layout checks, not an exhaustive visual audit of every dialog or device.

## Changes by finding

1. Palette: replaced every legacy #4E6B43 with pinned #46583F, including the light primary-action token and matching forest text. Recorded all existing dark root tokens, dark action text, warning surfaces, and Sabbath colors in design.md. No dark colors were redesigned.
2. Em dashes: replaced application copy separators with commas, including the document title, footer, tooltips, dialogs, helper text, and sync status copy. Replaced the standalone calendar empty dash with “None.” Pricing amounts, payment conditions, and trial terms retain their wording and meaning; only separator punctuation changed. Scripture and fictional demo seed content are preserved verbatim. Internal comments retain their punctuation.
3. Small labels: raised supporting text below .875rem to .875rem, including buttons, form labels, status badges, calendar details, avatars, menu descriptions, footer, verse attribution, and Pulse labels.
4. Tap targets: added 44px minimum dimensions for buttons, role buttons, summaries, selects, links, and checkbox/radio controls. Fixed narrower icon-picker buttons and the phone tab override. Checkbox/radio rules retain the minimum even in more specific label styles. Existing habit-cell 44px targets remain intact.
5. Pulse: every neutral no-basis ring note now says exactly “No data today.” Neutral dashes and actual numeric calculations remain unchanged. Existing goal-empty messaging elsewhere remains intact.
6. Scope: added the same “Whole family” supporting label to Family Vision, Meals, Faith, Family Sync, and supplemental household Board cards (use-soon lists, medication reminders, evening check-ins, and handover). The household duties subsection labels its scope separately from filtered Responsibilities. Calendar and Family Pulse keep their existing scope copy.
7. Regression guard: restored `.tag` `white-space:nowrap`. Compared the complete working diff against HEAD (421ad81, the previous committed version). Every removed line maps to punctuation, forest color, label size, target dimensions, scope labels, or the specified neutral note; no unrelated CSS declarations or copy were dropped.

## Decorative microtext exceptions

- `.brand small`, .66rem on wider layouts: decorative Founders Edition wordmark subtitle, with no control or operational information.
- Phone `.brand small`, .6rem: the same decorative subtitle at the compact header breakpoint.

No other sub-.875rem font-size declarations remain.

## Verification

- Inline JavaScript passes `node --check`; `git diff --check` passes.
- Local headless Chrome, light and dark modes at 320, 390, 760, 1100, and 1440px: no horizontal page overflow, eight required Board headings in their original order, and no visible Board interactive controls below 44px in either dimension.
- Computed light primary fill is rgb(70, 88, 63), #46583F; dark primary fill remains #C4E0AA.
- With chores, routines, and goals cleared in browser memory, all three neutral notes read “No data today.” No stored user data was changed.
- Fictional seed function is byte-identical to HEAD. All four Proverbs 31:27 references and their verse text remain intact. Endpoint/URL inventory and $23/$38 occurrences are unchanged. Sync behavior, storage keys, unlock digests, trial logic, card names, and card order are unchanged; sync-related diffs are displayed punctuation only.
- No commit or deployment. Existing untracked tools/ content was left out of the deliverables.

## Remaining findings

- Protected demo content and Habakkuk verse strings retain their original em dashes as required by the hard limits. User-supplied/stored text is not rewritten.
- The earlier low-priority visual restraint finding (leaf ornament, washes, multicolor tiles, emoji, repeated actions) remains outside this pass.
- Every dialog and auxiliary view has not been visually audited; target and type rules were checked in source, with runtime measurements on the Board. Low-end tablet performance remains unmeasured.
