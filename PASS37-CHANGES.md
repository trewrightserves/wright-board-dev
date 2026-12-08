<!-- MotherBoard Pass 37 change record.
Parts: per-file changes, device boundaries, measured verification, screenshots and self-score.
Review: serve the repository on port 8128 and open /app/ with fictional local data.
QA: tools/verify/pass37.mjs plus the existing requested regression suites.
-->
# Pass 37: Phone sends, screens show

## Per-file changes

- `app/index.html`: Added This device in More > Screen & Settings, with an immediate Personal/Display role choice, editable display name (default Shared screen), and remembered Sending as identity. These controls never call the household save path. Display devices use the existing faster 15-second Family Sync polling cadence. Personal devices retain the existing cadence.
- The composer lists household people, remembers the sender on this device, supplies all five exact requested replacement phrases, and labels the urgent choice as requested. It retains the existing 140-character limit, Announce/quiet Note choices, author-name field, normal save and Family Sync transport.
- Added a full-screen, accessible top-layer message dialog with the sender name, person-colour marker, large text and Got it. Announcements arriving locally or through sync queue oldest first. Quiet notes retain their existing behavior. The dialog overlays Arrange, forms and idle screens without replacing their state. Acknowledgment is a quick touch through the existing save path and never requests a PIN.
- Presentation and acknowledgment history are device-local. The latter distinguishes physical screens even when both use the default display name and allows a screen to be renamed. The displayed receipt remains exactly `{device, at}`. Presentation history is persisted before showing the dialog, preventing replay before acknowledgment. Initial loading only admits unpresented, locally unacknowledged announcements from the previous fifteen minutes; the initial sync is included in that loading boundary.
- Urgent delivery arms an actual repeat interval with named `URGENT_MESSAGE_RECHIME_MS = 20000`; normal delivery attempts the existing chime once. The existing Sound alerts switch gates all sound. Acknowledgment, stop, removal, role change or expired access releases the repeat timer. No sound assets or audio envelope changes.
- Added More > Messages as the complete sent list, reusing the board card's message renderer. Both surfaces show Not seen yet or Seen on each acknowledging display with its time. Personal devices can Stop showing; displays never receive that control. The existing board card layout, note rotation and current-day history structure remain.
- Family Sync reconciliation now preserves local stopped flags as well as receipts and conflicting sends, and accepts both legacy `{by, at}` and new `{device, at}` receipts. Older message records are read without adding fields. The two logged copy bugs, PIN model, card grid, scrolling and Arrange implementation are unchanged.
- `tools/verify/pass37.mjs`: Added isolated fictional-household coverage with Family Sync off, real device settings and composer controls, document arrivals through the production sync reconciler, observed real timer setup, reload boundaries, duplicate display names, local display sends, sound suppression, Arrange preservation, screenshots and numeric evidence. External requests are intercepted.
- `tools/verify/pass18.mjs`: Selects the required Display role before exercising its existing two-device transport test, expects the requested Seen on receipt wording, and stops referencing the replaced timestamp-based chime loop. Its real urgent chime, conflict, license, note, viewer and text-limit checks remain.
- `tools/verify/pass33.mjs` and `tools/verify/pass34.mjs`: Historical exact-markup comparisons exclude only This device and the new Messages navigation entry, plus their already permitted Pass 36 order controls. Every unaffected node remains compared to its pinned historical baseline. These two guards initially rejected the intentional additions and passed after the narrow updates.
- `PASS37-CHANGES.md`: This record.

## Storage and legacy behavior

Device-only localStorage keys are `wb-device-preferences-v1`, `wb-presented-messages-v1`, and `wb-acknowledged-messages-v1`. The existing `wb-sound-alerts-v1` switch is reused. None of those preferences or id sets enters the household document, sync payload or export. Shared messages retain the existing author field; absent authors read as Family. Optional urgent, seen and stopped values read as false, empty and false, without a migration. Existing legacy person acknowledgments retain their prior global acknowledgment behavior; new screen receipts use device-local acknowledgment identity.

Settings restoration and role/name/identity changes leave the stored household JSON byte-identical. Got it appends a receipt instead of replacing other screens' receipts. Cancellation uses the normal save path, closes a currently open takeover when the updated document arrives, and excludes that message from future presentation.

## Measured results

- Pass 37 ran against seeded on-device data with Family Sync off on every profile, **zero external requests and zero JavaScript page errors**.
- The display takeover measured **1920 × 1080 px**, with scroll width **1920 px** and scroll height **1080 px**. Sender name and person colour matched the fixture; the requested message and single Got it action were visible.
- Urgent records were flagged and a real **20000 ms** interval was observed at setup. The new test does not wait twenty seconds. Pass 18 separately observed the real second successful Web Audio chime and cessation after acknowledgment through an isolated versioned Family Sync transport.
- The boot window is **900000 ms**. An unacknowledged message aged **16 minutes** did not present at reload; a new recent message did. A recently presented but unacknowledged message did not replay after reload.
- Two queued messages advanced in order. Two physical screens with the same display name each presented and appended an independent receipt. A personal profile receiving the same document never opened a takeover.
- Normal local sending on a display attempted one chime, armed no repeat interval, and did not chime again on repeated delivery checks. Muted delivery remained silent. Arrange state and saved card order survived takeover and acknowledgment.
- Stop showing persisted stopped, closed an active takeover on document reconciliation, and remained excluded on a later display. Receipt and cancellation edits survived a whole-document conflict.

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
| pass36 | PASS |
| verify | PASS |
| verify-light | PASS |
| pass37 | PASS |

Reports and logs are under `tools/verify/out/pass37/` and `tools/verify/out/pass37-regression/`. Browser runs use sandboxed headless Chrome and isolated fictional data. Optional services are intercepted, including Pass 18's versioned Family Sync API. Existing Pass 18 tracked screenshot artifacts were restored byte for byte after testing. All pre-existing untracked files were preserved. Inline application scripts, changed verifier syntax and `git diff --check` pass. No new em dashes were introduced.

## Screenshots

Four light-mode screenshots were visually reviewed and saved in `/Users/trewright/Applications/Custom_Apps/pass37-shots/`:

- `this-device-1920x1080.png`
- `compose-1920x1080.png`
- `display-takeover-1920x1080.png`
- `messages-seen-1920x1080.png`

The same folder contains the fictional fixture and numeric verification report. No FridgeBoard wording or design was copied; implementation follows the supplied behavior brief and MotherBoard's existing controls and styles. The referenced mapping file was not present in the accessible local workspace.

## Self-score

**9.5/10.** The requested behavior, device boundary, cancellation, reload protection and regressions are verified. Physical speaker output and the feel of tapping on Vibe hardware remain device review items; automated verification proves browser tone scheduling and actual DOM interactions. Browser audio still follows the existing user-gesture unlock behavior.

Local commit message: **Pass 37: Phone sends, screens show**. No push or deployment.
