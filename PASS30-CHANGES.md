<!-- MotherBoard Pass 30 change record.
Major parts: per-file changes, ledger rules, chore defaults, verification, screenshots, and self-score.
Review: serve the repository root on port 8128 and open /app/ with the fictional fixture.
QA: node tools/verify/pass30.mjs; compare this commit with 848463d.
-->
# Pass 30: Coin synthesis

## Per-file changes

- `app/index.html`: Added `lifetime(pid)` beside `balance()`. It sums that person's positive ledger deltas without storing a total. The Coins screen adds the quiet `<N> earned so far` figure beneath each existing balance. `familyLifetime()` sums positive entries across the complete family ledger, including history whose person may later be removed.
- Added optional target `link:'coins'` through the labelled **Count coins automatically** checkbox in the existing inline add form and a new Edit target dialog. Unchecked additions have no link field. Editing supports name, goal, unit, and manual current value. Linked edits hide the current field; linked rows hide minus/plus and show **from coins**. Saving a linked target preserves its previous manual `cur`; unlinking restores that value unless the parent explicitly edits it.
- Added shared `targetCur(t)`: linked targets read family lifetime; every other target reads its saved `cur`. Vision target rows and the Board's Family Vision preview share `targetProgressHTML()`. Pulse's existing goals aggregate reads `targetCur()` too. The Board previously showed mission artwork and an Our Goals action without target numbers; it now previews up to `BOARD_TARGET_PREVIEW_LIMIT = 3` targets, using the same number and bar as Vision. Its original artwork and action remain. The existing Family Sync goals checklist also uses the effective value rather than stale manual progress.
- Redeem now opens the existing app dialog with the exact purchase sentence and **Buy it** / **Not now**. Only Buy it appends the original redemption entry and runs the original celebration. A one-shot listener prevents duplicate dispatch. If sync changes the reward price/name or available balance while the dialog is open, a fresh confirmation shows the updated math before any purchase. Unaffordable rewards remain disabled.
- Added a small **Reverse** action to eligible History entries. It passes through the existing `withPin` session gate, then asks the specified confirmation. Confirming appends the opposite delta for the same person, with `reason:'Reversal: '+original.reason` and `revOf:original.id`. The original record is never changed. **The sole stored reversal marker is `revOf` on the correcting entry.** An original is reversed when any entry in the complete ledger points to its id, even if that correction is outside the visible history limit. It shows a quiet Reversed label and no action. A correcting entry offers no Reverse action. Eligibility and PIN state are checked again at confirmation; repeated confirmation cannot append another correction.
- History adds the person's name for context and wraps its controls on narrow screens. The existing history limit, date ordering, parent adjustments, `addCoins`, discipline, chore tick/untick, and celebration implementation remain intact.
- Chore create and edit forms retain their number input and More options placement, with quick picks **0, 1, 2, 5, 10, 20**. Pressed state and the existing primary-button treatment identify the selected amount; a custom amount selects no preset. `CHORE_COIN_PICKS`, `STANDING_CHORE_COINS`, and `DATED_JOB_COINS` name the economy constants.
- `tools/verify/pass30.mjs`: Added repeatable fixture verification, a real prior-commit migration/render comparison, actual dialog and PIN interactions, both signs of reversal, chore create/edit checks, responsive checks, and the requested screenshots. Tests use isolated profiles and intercept external services. No existing verifier or selector needed changing.
- `design.md` required no change: new controls use the existing neutral surfaces, readable ink, forest actions, 44px touch targets, and quiet supporting type. The app is static HTML/CSS/JavaScript, with no separate build step.

## Exact chore default rule

A newly rendered create form starts at **1**. While the coin input is untouched, its effective schedule determines the value: a selected One date schedule with a nonempty date uses **5**; every other schedule uses **1**. Merely selecting One date without supplying a date leaves it at 1. Clearing the date or returning to a standing schedule restores 1 while untouched.

The first number-input event or quick-pick tap makes the amount user-owned for the rest of that form session, including **0**, a custom amount, or an empty draft. Later schedule changes cannot replace it. A new form after save/navigation begins a new session. Edit dialogs always initialize from the saved amount and never apply kind defaults, even if the schedule changes. Their quick picks still work normally. This adds no saved touched/default fields.

## Ledger arithmetic and migration

Lifetime means **the sum of all positive deltas**, exactly as specified. Negative spends, take-aways, unticks, and negative corrections never reduce it. Reversing a positive award reduces spendable balance while leaving lifetime unchanged. Reversing a negative spend/take-away adds a positive correction, which increases lifetime and linked progress. Corrections have no special exclusion from the formula.

The fixture proves these numbers:

| State | Alex balance | Alex lifetime | Sam balance | Sam lifetime | Family lifetime | Linked goal / 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Alex +40, -10, -5; Sam +20, -4 | 25 | 40 | 16 | 20 | 60 | 60 |
| Reverse Alex's -5 with +5 | 30 | 45 | 16 | 20 | 65 | 65 |
| Also reverse Sam's +20 with -20 | 30 | 45 | -4 | 20 | 65 | 65 |

Vision, Board Family Vision, and Pulse agree at **60 / 100 and 60%**, then **65 / 100 and 65%** after the positive correction. The same target unlinked uses saved **17 / 100 and 17%** on all three surfaces. Linking/unlinking does not overwrite 17.

Migration itself is unchanged. A fixture without link or reversal fields is loaded through both `848463d` and the new app: identical balances, manual target value, Vision bar, and Pulse ring. Its ledger and targets remain byte-for-byte equivalent as JSON after migration. No unit-based auto-linking or opening-balance entries were added. **The Wrights' Fun City stays manual at cur 185, goal 500, unit coins until someone enables its toggle. No live family data was read or changed.** Luna's proposed opening lifetime data fix remains separate from this pass.

## Verification

All of these suites passed before the local commit:

- `node tools/verify/pass30.mjs`: Exact fixture math; old-document comparison; add/edit toggle and reload; hidden manual controls; fallback value; all three goal surfaces; exact redeem sentence; unaffordable disabled; Not now writes nothing; Buy it writes exactly one entry and runs the original celebration; stale purchase math requests a fresh confirmation.
- The same Pass 30 suite verifies the real four-digit PIN gate and cancellation, reversal confirmation cancellation, exactly one compensating append, unchanged originals, Reversed labels, no second reversal, no reversal of correcting entries, and both signs of balance/lifetime arithmetic. It exercises all six create chips, selected state, 1/5 defaults, clearing a date, touched zero/custom amounts, saved edit amount, edit chips, and unchanged tick/untick appends.
- `node tools/verify/pass18.mjs`: Passed the existing isolated two-profile Family Messages and sync regression, including migration, urgent re-chime, acknowledgment, conflicts, note rotation, display gate, and no overflow. Regenerated tracked screenshot files were restored to their original contents; no unrelated binary updates are committed.
- `node tools/verify/pass26.mjs http://127.0.0.1:8128`: Passed the dev-feedback host guard and zero-widget/vendor-request checks on `/` and `/app/`.
- `node tools/verify/pass29.mjs before tools/verify/out/pass30/pass29` and `node tools/verify/pass29.mjs after tools/verify/out/pass30/pass29`: Passed the original comparison against `d104a99`, unchanged setup/sound proofs, neutral palette, card geometry, clock, More controls, PIN, mocked sync, responsive boundaries, themes, and complete wizard. **No selectors or assertions were changed.**
- `node tools/verify/verify.mjs http://127.0.0.1:8128/app/` and `node tools/verify/verify-light.mjs http://127.0.0.1:8128/app/`: Both passed the actual example-board flow, screenshots, headerless shell, Clock, and phone/desktop overflow checks.
- `node --check tools/verify/pass30.mjs` and `git diff --check`: Passed. Real browser execution validates the inline application JavaScript.

Pass 30 checks Coins, Vision, Chores, and Board at **390, 834, 1180, and 1920px** in light and dark, including a long authored ledger reason and the redeem dialog. **No horizontal overflow or JavaScript page errors.** New and existing capture browsers keep Chrome's sandbox enabled and close after verification. Headless Chrome needed the runtime's approved process permission; no sandbox-disabling flags or production requests were used. Existing untracked files were preserved.

## Screenshot evidence

Saved to `/Users/trewright/Applications/Custom_Apps/pass30-shots/`:

| Viewport | Coins and reversal | Linked Vision target | Redeem confirmation |
| --- | --- | --- | --- |
| 1180x820 | `coins-1180x820.png` | `vision-linked-1180x820.png` | `redeem-1180x820.png` |
| 1920x1080 | `coins-1920x1080.png` | `vision-linked-1920x1080.png` | `redeem-1920x1080.png` |

All six use light mode and fictional Alex/Sam data. Coins captures use the normal child viewer with one shop reward so balance, earned-so-far, and the real reversed history row fit together above the fixed tablet navigation. Dialog captures use the parent view and show **Alex buys Movie night? That's 10 coins out of 30 coins.** Vision captures scroll to Yearly targets and show **65 / 100 coins**, **from coins**, and the derived bar. `fixture.json` and `verification.json` retain the starting data and numeric proofs.

## Self-score

**9.5/10 against the brief and applicable DesignCode rules in `design.md`.**

- Deducted 0.3: History gains useful controls and person labels, but long entries wrap into taller rows on phones. Touch targets and readable copy remain intact.
- Deducted 0.2: Yearly targets remain below the existing long Edit the words form on Vision. The linked state is clear when reached, but still requires scrolling at tablet height.

No push, deployment, public-page change, sync-engine change, PIN-model change, or live family data fix was performed. Luna verifies and pushes the local commit.
