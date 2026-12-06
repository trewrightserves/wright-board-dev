# MotherBoard Pass 13: guided first-run onboarding

Changed only `app/index.html`, `start/index.html`, and this report. No commit or deployment. Pre-existing working-tree changes preserved.

## Exact flow as built

0. **A little setup. A home that works together.** Three previews: Make it yours, Add your people, Put it on the family screen. About 5 minutes, Start, quiet example-board choice, and a family-code join link for an existing household on another device.
1. **Make room on your screen.** No app-store download; platform-aware Safari/iOS, Safari/Mac, Android, Firefox, or Chrome/Edge guidance. Continue or Skip for now.
2. **Make it your home.** Required household name, five-digit weather ZIP, own first name, and colour. This profile becomes the first adult.
3. **Bring your people together.** Own profile pre-added. Add someone opens Adult / Teen / Child / Pet role choices with existing permission summaries before revealing name and colour. Additional members can be removed. Continue or Add later.
4. **Give your days a direction.** Family vision and mission, mapped to the existing statement and mission fields. Explains why vision sits at the top of the board. Continue and Skip for now both use neutral button treatment.
5. **One family, every screen.** Large Family Sync code and a short connection explanation. Explicit 5-day trial from household creation today, $23 founding / $38 regular one-time unlock, no card, no subscription. Create our household is the final action.

Back is available on steps 1–5 and retains draft answers. Household creation happens only at Finish. No email, account, sign-in, or email-template changes.

The finished Board contains five generic, unassigned, zero-coin starter chores, directly clearable in Responsibilities and editable/deletable through Chores. It also contains a dismissible **Get started, 0 of 6** checklist: connect another screen with the family code; set a household PIN; add a first routine; connect a calendar; plan tomorrow's dinner; invite people to their phones. Dismiss collapses to a small badge; tapping it reopens the checklist. Screen connection and invitation completion are explicitly confirmed by the user; PIN, routine, calendar, and dinner completion use the corresponding saved data.

`/start/` now describes the guided journey and links to `/app/`. The app chooses setup or the existing Board from local saved-household presence.

## Light tablet portrait screenshots

All captures are 834 × 1112, light mode, full-page. Screenshots are temporary review artifacts outside the repository to honor the three-file limit.

### Step 0: Intro

![Step 0, intro](/tmp/motherboard-pass13/step-0.png)

### Step 1: Put it on the screen

![Step 1, screen guidance](/tmp/motherboard-pass13/step-1.png)

### Step 2: Your home

![Step 2, household and own profile](/tmp/motherboard-pass13/step-2.png)

### Step 3: Your people

![Step 3, own profile and added teen](/tmp/motherboard-pass13/step-3.png)

### Step 4: Your vision

![Step 4, family vision and mission](/tmp/motherboard-pass13/step-4.png)

### Step 5: The family screen and trial

![Step 5, family code and trial disclosure](/tmp/motherboard-pass13/step-5.png)

### End-state Board

![Finished Board with starter chores and checklist](/tmp/motherboard-pass13/board.png)

## Behavior preservation and verification

- **Existing households:** saved-household presence bypasses the wizard, retaining the existing migration, initial sync, and Board initialization path. Reload after setup opens the Board directly. Existing households retain their prior checklist; the new checklist and starter previews are gated by `guidedSetup`.
- **Trial:** the existing seed, trial-day calculation, licence-state calculation, unlock rules, prices, and payment code were not changed. A fresh household is seeded at Finish, so its existing `trialStart` starts on creation day. Verified the stored creation date. The trial/licence function range was byte-compared with the pre-pass working-tree snapshot and matches.
- **Sync:** the complete existing subsystem from `persistSyncCfg` through the pre-navigation boundary is byte-identical to the pre-pass snapshot, including push/pull, conflict backups, polling, endpoints, code generation, and copy behavior. Finish initializes the same configuration shape as existing Turn on sync, saves, and starts existing polling. Existing code format remains three words **plus four digits**; the wizard shows and explains the full code rather than silently changing the protocol.
- **Example:** explicit choices in the wizard and Settings load the unchanged fictional seed in memory. Saves are suppressed, the current sync configuration is parked, and example Settings is read-only. Entry waits for an active sync to finish. Exit restores the real household and sync configuration, or the unfinished wizard. Verified fresh example load/exit and exact saved-household preservation across real-household example load/exit.
- **Functional checks:** required fields block advancing; Back retains answers; role selection precedes the member form; optional steps can all be skipped; single-member setup succeeds; five chores are created; a starter chore can be checked; checklist dismiss/reopen works; returning reload bypasses setup; start CTA points to `/app/`.
- **Layout:** zero horizontal overflow on wizard steps and finished Board at 834×1112, 1180×820, 1440×1000, and 390×844 in light mode, plus 834×1112 in dark mode. Intro and start page additionally checked at all four widths. Vertical scrolling remains intentional. Existing pinned app tokens are reused; start page receives matching dark surfaces and readable text.
- **Validation:** headless Chrome with GPU disabled and sandbox retained; external requests blocked in an isolated browser profile. No browser page errors. Inline JavaScript passes `node --check`; `git diff --check` passes. Visually reviewed every step and the finished Board. Browser closed after checks.

Live server synchronization, successful remote joining, OS installation prompts, real weather responses, and payment were not exercised. Their underlying existing logic is preserved; no real household data or external service was changed. Detailed local checks: `/tmp/motherboard-pass13/results.json`.
