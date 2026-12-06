# Pass 2 changes

Applied the findings from REVIEW-pass1.md in order to index.html.

1. **Long content and phone overflow:** Board columns use `minmax(0,1fr)`. Cards and flexible text can shrink, and card content wraps long words and URLs. Responsibility names wrap in a flexible slot while counts stay fixed. Phone meal rows put meal details below the meal label. Vision no longer hides overflowing content.

2. **Mobile header:** Moved trial status, device sync, PIN, Privacy mode, and Display into a keyboard-accessible Device disclosure, preserving their existing IDs and handlers. The phone header uses a compact brand/menu row and a full-width viewer row. Navigation uses five predictable columns with 44px minimum heights. The phone header scrolls away so it does not occupy the working view. The logo mark and circuit divider remain unchanged.

3. **Interactive targets:** Calendar rows and feed swatches have at least 44px targets. Habit cells are native buttons with accessible date/habit names, `aria-pressed`, and 44px minimum dimensions. The habit grid can scroll internally on narrow screens. Month view becomes a single-column day list on phones, avoiding undersized seven-column targets. Day buttons have full-date accessible names. Existing 48px navigation rows and 44px small buttons remain.

4. **Bounded Board previews:** Board cards align to their content instead of stretching. Routine and responsibility previews show up to three entries, duties show up to three entries, and Calendar shows up to four events. Full-view actions include counts; truncated duties link to the Caregiver Card. Vision text is summarized to 180 characters per field, values are limited to three preview chips, and the full Vision action preserves access to all saved content. Vision spans two rows only when mission, statement, and a goal card are all present. No saved content is shortened or deleted.

5. **Card purpose:** Renamed the weekly planning card Family Check-in, made its four focus rows informational, and gave it one Plan the week action. Device synchronization remains available from Device and Settings with unchanged sync behavior. Responsibilities no longer mixes in coin balances. Rewards remain in Coins, and low-stock medication reminders now appear in their own Board section with a link to Medicine, including people who have no chores due.

6. **Empty states and Calendar actions:** Routines and Responsibilities distinguish initial setup, no assignments for the selected person, and a configured clear day. Setup states offer relevant creation actions. Empty Calendar offers Add event without a chore action. The Board Calendar always has Open calendar, changing to View all N events when truncated. The selected-day Calendar empty state also offers only the relevant event action.

7. **Scope and missing data:** Added an explanation of which Board cards the Show selector filters. Calendar and Family Pulse explicitly say Whole family. Pulse explains today's routine/responsibility scope and cumulative goal progress. Missing Goals says No goals recorded; today's metrics use time-specific empty copy and retain the neutral dash.

8. **Consistency:** Removed positional card-header colors in favor of one quiet sky band, including Family Vision. Removed repeated Board scripture from the header/footer while keeping Faith's scripture and the circuit dividers. Vision uses the shared card surface and calmer framing. Added shared card action spacing and reduced the shared light/dark shadow tokens. The Light and Airy palette and shared radius remain.

9. **Supporting text and contrast:** Increased useful supporting text, tags, and Pulse notes to approximately 14px. Primary actions and selected controls use the deeper forest fill in light mode. Small Vision labels use darker forest text. Added final dark-mode foreground rules for primary/selected controls so pale sage fills have dark text, including hover states and selected badges. Body text remains 16px.

10. **Headings and progress semantics:** Family Vision is now an actual h2; the mission is display/body text. Its heading matches the other Board cards. Rendered progress bars receive a contextual accessible label, progressbar role, minimum/maximum, and clamped current value. Visible counts and percentages remain.

## Preservation and verification

- Extracted the inline script to `/tmp/motherboard-pass2.js`; `node --check` passed with Node v26.13.0.
- `git diff --check` passed.
- DOM smoke checks passed for eight Board cards; Board, Calendar, Habits, Vision, Chores, Medicine, and Settings rendering; native habit toggle state; long Vision summarization; setup empty states; and the relevant Calendar action. These checks used jsdom in a task-specific temporary directory and do not measure layout.
- Source comparisons against HEAD passed for the demo seed, avatar photo/fallback function, localStorage constants, unlock salt/digests, sync API URL, and license-state logic. The 5-day trial and $23/$38 unlock prices remain intact. No new user-facing copy uses em dashes.
- Attempted a headless Playwright browser check. Chrome exited with SIGABRT before loading the page in this environment. Therefore actual 390px/1440px layout, 200% text, target rectangles, visual dark-mode/contrast, and trial/PIN combinations still require a browser rendering pass. No measured responsiveness pass is claimed.
- No commits were made.

## Luna review addendum (Dec 3, 2026)

Two Codex judgment calls were reversed to keep the concept of record authoritative:
- Restored the Proverbs 31:27 verse in the header (wide screens) and at the Board foot. The concept dashboards carry it there; Faith keeps its own.
- Restored the card name "Family Sync" (the concept's name). The single-action cleanup and removal of device-sync controls from the card are kept.
Everything else from pass 2 stands as written above. Script re-verified with node --check after the restorations.
