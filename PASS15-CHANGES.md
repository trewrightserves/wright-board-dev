# Pass 15: Local backup and restore

Added a Settings section, Backup and restore, beside Licence. It provides a dated JSON download, a .json file picker, friendly inline validation errors, an app-styled Restore / Cancel dialog, and a success message. The requested privacy guidance appears verbatim. No new copy uses em dashes.

The board DB is a single object stored under `wb-founders-v1`. The entire DB is serialized unchanged as `board`, including household settings, members, every board collection, and license state. The wrapper includes app, kind, version, and exportedAt. Filename dates use the local calendar date; exportedAt is ISO.

Important storage finding: Family Sync configuration is outside the DB, under `wb-founders-sync-v1`. To satisfy full restoration of the family code without changing the board document or sync protocol, the wrapper also includes `syncConfig` (the full config or null). This preserves the code and version. A wrapper without syncConfig restores with sync off. The older Your data export/import controls remain unchanged.

Restore requires kind `motherboard-backup`, a non-null non-array board object, and these real DB top-level keys, with their existing object/array/number types:

`v`, `people`, `license`, `settings`, `vision`, `events`, `chores`, `routines`, `rewards`, `ledger`, `discipline`, `meals`, `recipes`, `lists`, `meds`, `habits`, `feelings`, `bills`, `debts`, `duties`, `handover`, `approvals`.

If present, syncConfig must be an object with a nonempty string code and a finite nonnegative numeric version. Invalid JSON, wrong kind, or missing/wrong core fields leave the board unchanged. Validation checks the top-level DB shape, not every nested record.

Confirmation restores via the existing `applyServerDoc` path: migrate, persist the board, update the sync baseline and version fields, then render. It suppresses outgoing sync during application, clears a queued push, and waits if a sync request is active. Existing trial calculations, unlock digests, wizard, payment links, and sync protocol are unchanged.

## Verification

Ran `node tools/verify/verify.mjs --pass15` using a task-specific extension in the existing untracked tools directory. Headless Chrome used a fresh temporary profile, a seeded household, an unlocked license, and a test sync configuration. External requests were isolated from real services.

- Captured the actual browser download; parsed JSON and checked kind, seeded household, and deep equality of exported board with DB.
- Renamed the household, canceled one restore and confirmed no change, then restored and confirmed the original household in memory and localStorage.
- Confirmed the family code and sync version 7 were restored.
- Rejected non-backup JSON, malformed JSON, and a backup missing core fields; the serialized board was unchanged for all three.
- Zero browser console errors and zero uncaught page errors.
- No horizontal overflow at 834px in light or dark mode.
- Captured Settings screenshots at `~/mb-pass15-shots/settings-backup-light.png` and `~/mb-pass15-shots/settings-backup-dark.png`; reviewed the light screenshot for layout.
- `git diff --check` passed.

Functional score: 9/10. Requested local flows pass. Live cross-device sync was deliberately not exercised; restore reuses its existing application path.

Only app/index.html and this report are committed. No push.
