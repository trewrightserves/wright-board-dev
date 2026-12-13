<!-- MotherBoard Pass 41 local change record.
Parts: device cycle, palette/app entry, grouped unlock, verification and review limits.
Review: exact uncommitted tree; screenshots and full report in /Users/trewright/pass41-work/.
Invariants: authorized per-part changes only, no commit, push, deployment, outside messages, payments or Figma.
-->
# Pass 41: devices already in the home

The landing now cycles quietly through the existing modern tablet, an older white tablet with a recessed round home button, a sage tablet, and a warm neutral smart fridge door. The old tablet is the focused responsibility view, including all five exact task/assignee pairs, Mom: 1 of 5 and dinner. Sage shows the three original calendar rows plus Family Vision. Fridge shows dinner and two original calendar rows, with a long handle, door seam, top hinge line and dark inset screen. Every state retains visible illustrative/sample labels and only existing fictional-family facts. No stand, new copy, manufacturer branding, compatibility claim or native-device UI was added.

The original Pass 40 tablet stays in flow and defines stage height. Added states are absolute overlays. Stage and CTA bounds match pinned Pass 40 HTML exactly in all four states at 1440x900, 1180x820, 834x1112, 390x844 and 360x800. Phone CTA bottoms remain 727.140625px and 750.140625px, respectively. Overflow is zero. Primary geometry and text sizes are unchanged; the five-task phone proof is intact.

Named production timing is 6000ms per device with a 900ms opacity fade and a subtle 2px/.997 settling transform. One cancellable timeout pauses on hover, focus within and document hidden; resuming starts a complete interval. Reduced motion stays modern without cycling. JavaScript-off defaults to modern. The QA-only `sample-device=modern|old|sage|fridge` parameter forces a state and disables the cycle; unknown values are ignored. The stage is a labeled focusable group with a sage focus ring and no arrows, dots or progress bar.

Only the primary sample is semantic, including when visually faded with opacity. Alternatives are always aria-hidden and inert, contain no focusable elements or duplicate IDs, and use visibility:hidden when inactive. No cycle announcements are made.

Fridge verdict: retained after visual inspection at every required size. Its large readable glass, muted finish and recognizable handle/seam support the household-screen idea without cartoon colors. It remains a stylized illustration for parent review, with no promise that a specific fridge supports MotherBoard. The first phone iteration clipped sage vision and wrapped the fridge TODAY marker; spacing, the redundant sage heading and date-lane width were corrected. All final text ranges and focused cards fit inside the glass.

Changed files: `index.html`, `design.md`, `tools/verify/pass41.mjs`, `tools/verify/pass40.mjs`, and this record. App/start/help/whats-new/roadmap and logo assets are byte-identical to HEAD. Canonical copy, headline, relief, original caption, inline SVGs and all pre-existing landing scripts are preserved. No What's New entry was added.

Pass 40 has four narrow compatibility edits: line 13 optional local-origin environment setting; line 31 required current HEAD pin; lines 41-42 allow only the new isolated cycle script while comparing original scripts exactly; lines 61-62 pin modern to avoid an auto-cycle race. Historical font/geometry comparisons and all 40 assertion groups remain. No other historical verifier source was changed. Pass 39/38 were run through work-directory port/path adapters that preserve their assertions and fixtures.

Verification: final Pass 41 PASS 93 groups, 0 failed (expanded from an initial 87-group pass). Pass 40 PASS 40 groups, Pass 39 PASS 140 groups, verify.mjs and verify-light.mjs PASS both profiles, Pass 38 PASS all five summaries with normal exit 0. All reported page-error arrays are empty; suites with traffic counters report zero outside requests sent. Syntax and whitespace checks pass. Pass 41 + Pass 40 + Pass 39 total 273 passed assertion groups, 0 failed. All six suites exited 0.

Twenty final light screenshots at scale 1 were individually inspected. Full numeric table, exact commands, guard-edit details, limits and score are in `/Users/trewright/pass41-work/BUILDER-REPORT.md`; complete geometry/text ranges are in `screenshots/verification.json` there. Hidden-tab behavior is handler-tested with a simulated document.hidden getter and visibilitychange event, not OS background throttling. Physical hardware, Safari, VoiceOver and a human crossfade recording review were not tested.

Builder self-assessment against design.md: 8.7/10. Parent visual review remains pending. Baseline HEAD is `a8f2cb61387cc5e6ab2f277f30bf06fd348761a6`; tracked tree was clean at start, known untracked leftovers preserved. Only loopback 8130 was used. Ports 8899 and 4173 were untouched. Task-owned browsers and the 8130 server were closed. Nothing was committed, pushed, deployed or mirrored.


## Part 2, Dec 12

- Added a real person-color preview below the unchanged hero: eight named starting swatches with exact member hexes, readable sample chips, native button pressed state and keyboard focus. No persistence and no whole-theme picker claim. Companion copy describes existing appearance, arrangement and vision controls.
- Clarified `/app/` as the board: two setup/welcome doors and quiet example exploration. Replaced the small flat setup mark and old tagline with the detailed approved B emblem, retired the leaf sprig, balanced the preserved Proverbs card, and versioned app logo URLs with `?v=41`. Saved families still open directly to their board.
- Repaired the Pass 17 payment regression using distinct approved Pass 14 constants as read-time fallbacks. Expired families always have two clickable price cards; independent seller overrides and Settings fields work. Trial math, unlock digests and seed/migration remain unchanged. Replaced the missed inline trial-gate logo, removed the blank vision reservation, retained unlock/export/Help, and reused the code-join dialog above the gate. Start-over is explicitly deferred for sync-safe replacement work.
- Replaced the two stale inline marks in the archived founders HTML only; its JavaScript is unchanged. Public start/help/what's-new/roadmap nav marks and all icon/OG assets remain unchanged.
- Parent-requested part 1 refinement only: desktop fridge now includes the original Movie night row and Mom: 1 of 5 responsibilities summary, stronger handle mounts and shadow. Phones hide those extra rows. Every primary-device, stage and CTA rectangle remains exact.
- Added `tools/verify/pass41b.mjs` plus `pass41b-guards.mjs`. Historical guard changes allow only named presentation/payment edits, preserve a full-script token comparison and scope circuit pressed-state checks to their own controls. Part 2 report records line numbers, suites, geometry and limits in `/Users/trewright/pass41-work/BUILDER-REPORT-2.md`.

This is local uncommitted work at the original pinned HEAD. No commit, push, deployment, mirroring, messages, checkout visit, charge or Figma action. The only task server is loopback 8131. No Ketera approval, release gate or score claim is made.

## Part 3, Dec 12: grouped unlock entry

Both expired-trial and Settings unlock fields share a formatter for fifteen uppercase alphanumerics in `XXXXX-XXXXX-XXXXX` form. Typing inserts group dashes, pasted text accepts lowercase and separators, and entry stops at fifteen data characters. Backspace after a dash removes the previous data character and keeps the caret usable. Selection and mid-string edits preserve character-based caret positions. Both fields have associated labels, a described hint, autocomplete off, character capitalization and spellcheck off.

`tryUnlock` removes separators and regroups exactly fifteen alphanumerics before hashing the grouped uppercase string with the existing salt. Other lengths retain the former trimmed-uppercase hashing path. Existing digest literals, salt, `licenseState`, paid/owner access and stored board structure stay unchanged. No real code was generated, guessed, printed or embedded. The verifier uses a clearly fictional string whose digest exists only in an intercepted browser response.

The eight person swatches were already exact. The landing's older decorative gold `#c2a06d` is aligned with canonical champagne `#c5a46d`; a CSS stroke override aligns the circuit frame while preserving inline SVG and logo bytes. Cream, paper, ink, sage, butter and brand-art exceptions are documented in the part 3 report and design palette audit.

New `pass41c.mjs` covers grouped entry and runtime-only fictional unlocks. New `pass41c-guards.mjs` bounds the entry changes and normalizes only the two valid 64-character digest hex literals before historical token comparisons. Other tokens still compare exactly; invalid hex or unrelated behavior changes fail. `pass41b-guards.mjs`, Pass 38 and the bounded Pass 34 Settings-markup comparison accommodate these authorized changes. Pass 41b gains an optional local-origin environment setting for port 8132.

Final part 3 verification, screenshots, changed-file details and limitations are recorded in `/Users/trewright/pass41-work/BUILDER-REPORT-3.md`. Request 35 remains next-pass work: Pass 39 Board vertical overflow was 561px at 1180x820 and 1706px at 834x1112. This pass does not implement the one-screen rewrite.

Parent executes the real rotation after this run: app digests and corresponding Stripe messages must move together. Already-unlocked boards remain unlocked. Parent evidence identifies the single paid founding session as Tré's Dec 12 test and reports no other buyers; this builder did not inspect Stripe. Work stays uncommitted, with no push, deployment, Stripe action or payment. The part 3 task server uses port 8132; 8899 and 4173 remain untouched.

Part 3 final verification: Pass 41c PASS (19 groups, 2 expired-entry screenshots); Pass 41b PASS (61), Pass 41 PASS (93), Pass 40 PASS (40), Pass 39 PASS (140), verify and verify-light PASS on phone/desktop. App suites Pass 32/33/34/36/37/38 all PASS. Every final suite exited 0. Inline product JavaScript, edited/new verifier syntax and whitespace checks pass. Detailed exit evidence and runner limits are in the part 3 report.
