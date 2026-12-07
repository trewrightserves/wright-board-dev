<!-- MotherBoard Pass 31 change record.
Major parts: per-file changes, membership and duration rules, calendar surface audit, verification, screenshots, and self-score.
Review: serve the repository root on port 8128 and open /app/ with the fictional fixture.
QA: node tools/verify/pass31.mjs; compare this commit with 90c73d7.
-->
# Pass 31: Per-person day view

## Per-file changes

- `app/index.html`: Added Day beside the existing Week and Month controls. **Tapping a month date opens Day on that date.** Week's Open buttons retain their selected-day agenda behavior. Day has the full local date, previous day, Today, next day, and Add event. Month and Week retain their grids, person filters, agendas, feed controls, and preview limits. Day always shows the whole household, including empty columns, rather than hiding the gaps behind a person filter.
- Day has one named column per household profile, including parents and children, with their existing person colors. A shared gutter runs from `DAY_START_HOUR = 5` to `DAY_END_HOUR = 22`. Untimed and all-day events sit above their person's clock column. Shared events repeat in each participant's column. Legacy events with no primary person remain shared and appear in all columns, without acquiring assignments in storage. Dated jobs remain accessible in the untimed strip.
- Timed blocks use start-minute positioning and real duration. `DAY_HOUR_PX = 176` gives a 15-minute event a 44px touch height. `DEFAULT_EVENT_MINS = 60` supplies the read-time fallback for timed events without `mins`. Each connected group of overlapping events receives collision lanes independently within its person's column. Touching end/start boundaries do not collide. Text begins at the start of the block; long content can scroll within its block instead of being hidden behind another event.
- Person names and untimed strips remain pinned while scrolling hours; the time gutter remains pinned when phone columns scroll. A bounded untimed strip keeps a busy day's clock reachable. Each day's vertical position is session-only and survives opening and saving an editor. Events completely outside 5:00 to 22:00 stay reachable in the strip with their original time and duration. Events crossing the boundary are clipped visually to the displayed hours, without changing their data.
- Clicking a local event opens the existing event dialog. Connected calendar events use their existing single-person assignment and read-only detail dialog. Their parser, fetch, recurrence expansion, cache, and import behavior are unchanged; timed feed occurrences without a saved duration use the same read-time 60-minute fallback in Day.
- The event dialog adds Duration when a time is set, defaulting to 60, with choices **15, 30, 45, 60, 90, 120, 180 minutes**. Existing unusual positive durations remain selectable. It retains the primary-person select and adds **Everyone** plus visible **Also include** checkboxes. The primary person stays checked. A blank legacy primary is described as **No primary person**, so the new Everyone option is distinct. Selecting an additional person when there is no primary chooses the first selected person as primary.
- Shared events get a thin repeating gradient edge built solely from their participants' person colors. Everyone uses all household colors and the visible **Everyone** label in Day, the month cell, and the Board Calendar card. Week and the existing selected-day agenda also identify shared events. Single-person legacy markup remains unchanged. Everyone announcements take priority inside the existing three-item month and Board previews; the original view-all counts and Board card order remain.
- `tools/verify/pass31.mjs`: Added a repeatable, isolated fixture verifier, actual prior-commit markup comparison, measured browser geometry, real form interactions, feed detail checks, boundary and collision-chain checks, responsive checks, and the screenshot set. No existing verifier or assertion was changed.
- `design.md`: No change needed. New surfaces use the existing neutral cards, charcoal text, forest actions, person color accents, and quiet static layout. The only horizontal scrolling is the phone-column exception expressly allowed by this brief. This is a static HTML/CSS/JavaScript application with no separate compilation step.

## Exact storage and compatibility rules

Only the two requested optional event fields are added:

- `mins`: a positive number of minutes. A new timed event saves the chosen duration. An existing event saves it when time/duration is deliberately changed. Opening and saving a legacy timed event displays the 60-minute fallback without adding `mins`. Clearing a time deliberately removes its saved duration. No-time events remain untimed.
- `people`: the full selected person-ID set, including the primary `person`. Additional assignments save this array; reducing the selection to one person removes it. Primary remains a real selected person ID, with the original blank value preserved on untouched legacy events. No Everyone sentinel or third stored field is introduced.

**Everyone means an explicit `people` set containing the entire current household.** The choice snapshots the household IDs at save time. If a new household member is added later, reselect Everyone to include them. This follows the requested full-ID-set storage contract; no migration expands assignments. A legacy blank primary is not silently relabeled Everyone.

The actual `90c73d7` app and this pass load the same pre-Pass-31 fixture through `migrate()`. **Events remain identical as JSON, and the rendered month grid, week summaries, and Board Calendar card have identical HTML.** Untouched timed and untimed legacy edits also save exactly the original fixture event object, without either new property. No migration, sync engine, FridgeBoard import, wizard, public page, or other screen was changed.

## Item 3: duration surface audit

| Surface | Existing time representation | Pass 31 result |
| --- | --- | --- |
| New per-person Day grid | New shared vertical clock | Start-positioned, duration-proportional blocks; overlaps split into lanes within each person. |
| Month grid cells (`calItems`) | Equal-height text previews with optional start-time text; three previews plus count. No hour axis. | Geometry unchanged. Shared stripe and Everyone label added; Everyone prioritized within the existing preview limit. No month-grid redesign. |
| Week summaries (`weekrow`) | Seven day cards, equal text rows, optional time in the title. No hour axis or duration sizing. | Existing list geometry unchanged; shared markers carry through. |
| Month/Week selected-day agenda | Content-sized event rows with title, optional time, notes, Edit, and Delete. No clock positioning. | Existing geometry and actions unchanged; shared participant labels and stripe added. Day uses its grid instead of duplicating this agenda below it. |
| Board Calendar card | Chronological start-time rows in a bounded three-event preview. Equal row treatment, not elapsed-time geometry. | Duration sizing unchanged; shared stripe and Everyone label added, with announcement priority inside the original limit. |
| Caregiver Card's Today schedule and idle Display's today summary | Compact text lists with optional start times; no time axis. | Unchanged. They retain their existing primary-person readers. |
| `todayItemsFor` helper | Primary-person today-item text, not a time grid. | Unchanged; no duration geometry applies. |

The Day grid is the duration-proportional deliverable. Existing summaries continue to summarize rather than imply that equal row heights represent equal elapsed time.

## Verification

All of these suites passed before the local commit:

- `node tools/verify/pass31.mjs`: Dedicated fixture, exact prior-commit migration/render comparison, real editor saves and reloads, navigation, membership stripes and labels, collision geometry, boundary events, read-only feed details, empty-household Settings action, responsive bounds, and screenshots.
- `node tools/verify/pass18.mjs`: Existing isolated two-device Family Messages and sync regression, including migration, urgent re-chime, acknowledgment, conflicts, rotation, display gate, and overflow. Suite-generated tracked screenshots were restored to their clean starting contents.
- `node tools/verify/pass26.mjs http://127.0.0.1:8128`: Existing host guard and zero-widget/vendor-request checks on `/` and `/app/`.
- `node tools/verify/pass29.mjs before tools/verify/out/pass31/pass29` and `node tools/verify/pass29.mjs after tools/verify/out/pass31/pass29`: Original paired regression against `d104a99`, including setup/sound source proofs, palette, card geometry, clock, More controls, PIN, mocked sync, responsive sizes, themes, and wizard.
- `node tools/verify/pass30.mjs tools/verify/out/pass31/pass30`: Existing coin synthesis regression, including ledger math, legacy migration, linked targets, redeem/reversal/PIN flows, chore defaults, and responsive surfaces.
- `node tools/verify/verify.mjs http://127.0.0.1:8128/app/` and `node tools/verify/verify-light.mjs http://127.0.0.1:8128/app/`: Original example-board, shell, Clock, and overflow checks.
- `node --check tools/verify/pass31.mjs`, inline application-script parsing, and `git diff --check`: Passed.

### Measured fixture evidence

| Event | Person | Time | Duration | Rendered height |
| --- | --- | --- | ---: | ---: |
| Studio morning | Alex | 8:00 | 120 min | 352px |
| Project time | Sam | 8:00 | 60 min | 176px |
| Reading | Riley | 8:00 | 30 min | 88px |
| Legacy appointment, no `mins` | Alex | 13:00 | 60 min fallback | 176px |
| After collision, separate boundary fixture | Sam | 10:00 | 15 min | 44px |

The measured ratios are exactly **2:1 and 4:1**. Studio morning and Project time start at the same vertical coordinate in different people's columns. Project time and Piano lesson have disjoint horizontal bounds within Sam's column, with both titles visible. The shared Library visit also gets its own collision lane. Bring sketchbook appears only in Riley's untimed strip. Jo's named column has no timed blocks and shows Open day at the top of its clock.

The verifier checks the painted pseudo-element gradient, not just a class name: Everyone and the two-person Library visit have stripes, and Studio morning has none. Everyone is visible in Day, Month, and the Board Calendar card, including a busy day with more events than the preview limit. A secondary person's Month/Week filter retains their shared events. Real form interactions save 90 minutes and `people:['alex','sam']`, save and reload Everyone, remove additions and a cleared duration deliberately, and retain a real primary when changing it on a shared event.

Day and its event dialog have **no horizontal page overflow at 390, 834, 1180, and 1920px**, in both light and dark. Four readable 132px person columns scroll horizontally inside the Day panel at 390px only. Tablet and desktop columns fit without horizontal scrolling. A separate phone screenshot shows the panel scrolled to the later people. **No JavaScript page errors** were recorded.

Browsers run headless with Chrome's sandbox enabled, use isolated fictional data, intercept optional external services, and close after verification. macOS process access and the requested sibling screenshot destination used the runtime approval path. No live family data or production service was changed. Existing untracked files were preserved.

## Screenshot evidence

Saved to `/Users/trewright/Applications/Custom_Apps/pass31-shots/`:

| Viewport | Day fixture | Duration and people form |
| --- | --- | --- |
| 1180x820 | `day-1180x820.png` | `event-form-1180x820.png` |
| 1920x1080 | `day-1920x1080.png` | `event-form-1920x1080.png` |

All four use light mode and fictional Alex/Sam/Riley/Jo data. Day captures show the 8:00 clock region, 120/60/30-minute blocks, overlap lanes, the striped two-person Library visit, pinned Everyone announcements, and Jo's empty clock column. Form captures show the duration select plus primary and additional-person controls. `day-phone-scrolled-390x1080.png` documents the permitted phone-column scrolling. `fixture.json` and `verification.json` retain the data and numeric proofs. Regression logs and captures are under `tools/verify/out/pass31/` and are not committed.

## Self-score

**9.4/10 against the brief and applicable DesignCode rules in `design.md`.**

- Deducted 0.3: Keeping 15-minute blocks at a 44px touch height makes a full 17-hour day tall. The tablet shows roughly two hours at once after its pinned strip, so later hours require scrolling.
- Deducted 0.2: Three simultaneous plans in one tablet column produce narrow lanes and wrapping titles. They remain visible and clickable, but a very crowded day takes more effort to scan.
- Deducted 0.1: Everyone stores the requested explicit household set. Including a newly added household member later requires reselecting Everyone rather than updating the old assignment automatically.

Local commit only, with message **Pass 31: Per-person day view**. No push or deployment. Luna verifies and pushes.
