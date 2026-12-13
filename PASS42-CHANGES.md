<!-- MotherBoard Pass 42 local change record.
Parts: bounded tablet Board, truthful summaries, preserved controls and verification.
Review: tools/verify/pass42.mjs on loopback 8142; report and screenshots in /Users/trewright/pass42-work/.
Invariants: no commit, push, deployment, mirroring, external messages or protected payment/access edits.
-->
# Pass 42: one-screen tablet Board

Phase A ships locally. At 760px through 1279px, the normal Board uses measured available height, bounded grid tracks, sticky card headings, focusable in-card scroll and visible scroll cues. Four columns remain at 1000px+, two below; portrait gives the first row extra height. Saved order, hidden cards and conditional cards set the row count, and partial final rows fill the remaining columns. The floating six-tab menu, verse and data footer remain clear. No body overflow lock is used. Arrange intentionally keeps natural page scrolling and its existing grips, arrows, inert content, persistence, Reset and Done. Phones keep page scrolling; desktop and wall retain their existing layout architecture.

Next Up leads the existing Calendar card. It reads real local events and cached connected calendar occurrences, owner initials, time and a real feed location when present. Explicit saved duration supports In progress; events without duration may say Just started for fifteen minutes. Untimed and all-day are distinct. Empty means no remaining eligible event today. No invented travel or end time appears. The original week preview remains inside a disclosure. Clock adds a shared local-time greeting; the existing thirty-second rhythm refreshes the clock, greeting and countdown.

Chores today leads Responsibilities with named owner rings, done/total text and neutral zero-assignment states. Assigned owners lead; Anyone represents unassigned chores. The existing shared due-pair and unique household tally now include unassigned chores, so Family Pulse agrees without counting a shared chore twice. All three Pulse rings and neutral no-data behavior remain. Buttons open real Chores. Compact wall owner rows scroll in a 140px preview to preserve desktop/wall geometry.

No card ids, preference fields, seed/migration shapes, member colors or storage models changed. No founders-page mirror is required by design.md; that archived file remains byte-identical to HEAD. Fraunces and system sans remain, the B artwork is untouched, and no new routes or family photos ship. One factual What's New entry contains no prices.

The final Phase A harness and historical suites are recorded in the builder report. Both requested tablet sizes have zero vertical/horizontal overflow across normal, tall, fully empty, hidden-card and custom-order fixtures. The paired fictional fixture retains HEAD desktop overflow exactly: 493px at 1280x900 and 392px at 1440x900; 1920x1080 and 2560x1440 remain one screen. These figures differ from the earlier Pass 39 fixture's tablet overflow because this pass uses a separate fictional household.

Phases B (V13 Rewards) and C (person page) are deferred to protect the verified Board and Arrange scope. Exact implementation and acceptance specs are in `/Users/trewright/pass42-work/BUILDER-REPORT.md`. Existing Rewards, real balances, shop and parent controls are unchanged.

Historical guard changes are bounded to approved Board source regions, tablet scroll containment, changed phone card heights, the required HEAD pin and the single release entry. Full unrelated JavaScript token comparisons, wall geometry, phone containment, real controls and protected access regions remain checked. The report documents each changed line and includes the complete guard diff.

Screenshots were visually inspected in light, dark, empty, tall, portrait and phone forms. Portrait remains intentionally dense and requires card scrolling. Physical iPad/Safari, VoiceOver and hardware touch were not tested. Builder self-score: 8.6/10 against design.md. Everything remains uncommitted for parent review.
