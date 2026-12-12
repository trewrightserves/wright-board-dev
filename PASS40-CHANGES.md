<!-- MotherBoard Pass 40 local change record.
Parts: generic tablet presentation, parent phone correction, measured evidence and regression checks.
Review: exact uncommitted tree on task-owned loopback port 8129.
Invariants: landing presentation only, no commit, push, deployment or outside messages.
-->
# Pass 40: white and white-gold illustrative tablet, phone proof restored

The first Pass 40 phone presentation was rejected in parent visual review: two visible tasks could not support Mom: 1 of 5, and calendar displaced the approved hierarchy. This correction restores all five named responsibilities with their assignees, then the decided dinner, then the CTA in the first screen. Earlier phone screenshots and the prior builder score are superseded by the evidence under `/Users/trewright/pass40-work/screenshots/phone-fix/`.

## Scope and presentation

The current uncommitted Pass 40 files are `index.html`, `design.md`, `tools/verify/pass40.mjs` and this record. Baseline HEAD remains `324cb73c2cb822c8dc94108e01fb2f3eb5b73cb2`. Existing dirty work and unrelated untracked verifier artifacts were preserved. No commit, push, deployment, mirroring, payment work, Figma access or messages. Ports 8899 and 4173 were not used or disturbed; only task-owned port 8129 was used.

The original generic tablet keeps its white face `#fffefa`, 3px white-gold gradient rim (`#c5a46d`, `#faf0db`, `#f4e7c9`, `#b89a68`, `#e9d7b2`), 38px corners (28px on phones), centered 6px camera (5px on phones), and 1px inset glass edge `#a5ada4`. Decorative layers are aria-hidden and ignore pointer events. No photography, manufacturer branding or hardware claims were added. The sample remains HTML text without scaling or rasterization.

The phone correction removes the three-row hiding rule and hides Calendar plus Family Vision at the existing max-width:640px breakpoint. Their three event rows and complete vision sentence remain in the DOM. Every phone responsibility is visible: Pack lunches / Dad, Feed the dog / Ava, Take bins out / Dad, Tidy the shoes / Noah, Sign permission slip / Mom. ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY, Wednesday, the chores and meals labels, Responsibilities, Mom: 1 of 5, Cozy taco bowls and Dad is cooking all remain inside the glass. The caption follows the offer.

Existing compact spacing already accommodates the corrected proof: 20px top bezel, 11px side bezel, 12px bottom bezel, 8px/10px board padding, zero grid gap, 3px vertical task padding, and 8px between tablet and CTA. No further size reduction was needed. The emblem remains 96x96px on phones. Headline, relief, canonical positioning paragraphs, inline SVGs and landing scripts match Pass 39 byte for byte. App, start, help, roadmap, What's New and logo assets are unchanged from HEAD. Trial facts and real links remain intact.

## Final measurements

| Viewport | Tablet x, y, width, height (CSS px) | CTA top / bottom | Horizontal overflow | Min visible sample / Pass 39 |
| --- | --- | --- | --- | --- |
| 1440x900 | 616.00, 104.00, 676.00, 662.39 | 554.58 / 609.38 | 0 | 10px / 10px |
| 1180x820 | 506.00, 104.00, 636.00, 648.20 | 547.48 / 602.28 | 0 | 10px / 10px |
| 834x1112 | 30.00, 458.95, 774.00, 643.39 | 276.72 / 331.52 | 0 | 10px / 10px |
| 390x844 | 18.00, 273.00, 354.00, 394.14 | 675.14 / 727.14 | 0 | 10.5px / 10px |
| 360x800 | 18.00, 296.00, 324.00, 394.14 | 698.14 / 750.14 | 0 | 10.5px / 10px |

The phone device is 12.81px shorter than the rejected two-task/calendar device. At 360x800, the CTA is fully visible with 49.86px below it; at 390x844, 116.86px remain. The CTA is 52px high at both widths. Compared with the supplied Pass 39 bounds (716-768px and 693-745px), both are 17.86px earlier. Desktop, 1180 and 834 geometry is unchanged from the preceding Pass 40 presentation. A separate comparison against the saved pre-correction HTML found pixel-identical screenshots at all three larger viewports with animations disabled equally on both pages.

| Phone text | Current | Pass 39 |
| --- | --- | --- |
| Task names | 15px | 15px |
| Assignees and Mom: 1 of 5 | 11.5px | 11.5px |
| Responsibilities and dinner title | 20px | 20px |
| Dad is cooking | 14px | 14px |
| Illustrative/sample label | 11px | 11px |
| Chores and meals labels | 10.5px | 10.5px |
| Wednesday | 25px | 25px |
| Optional Show: Everyone at 390px | 11px | 11px |

Task names, chips, labels, dinner text, Wednesday and headings have no font-size reduction from Pass 39. The phone minimum is now 10.5px because the calendar's 10px TODAY marker is hidden; the larger-screen minimum remains 10px. The optional people chip remains hidden at 360px, as before. Per-selector baseline and current computed sizes are recorded in `phone-fix/verification.json`.

## Verification

| Suite | Result |
| --- | --- |
| Pass 40 | PASS, 40 assertion groups, 0 failures |
| Pass 39 | PASS, 140 assertion groups, 0 failures |
| verify.mjs | PASS, phone and desktop |
| verify-light.mjs | PASS, phone and desktop |
| Pass 38 | PASS, all five named summaries; no assertion counter emitted |

Five required suites passed. Pass 40 plus Pass 39 report 180 passed assertion groups and 0 failed. Reports have zero page errors; Pass 40/39/38 report zero outside requests sent. The basic verifiers intercept outside traffic and assert empty page-error arrays, without emitting traffic counters. Existing Help embed attempts were answered locally.

The new five-task assertion runs at every required viewport. It requires exactly five tasks with the exact names and assignees, visible row/name/assignee elements, actual visible name text, positive row bounds inside the glass, dinner visible inside the glass after the last task, a >=96px emblem, and task/dinner/label font sizes at least Pass 39. Phones additionally require Calendar and Family Vision hidden while present in the DOM, with all three calendar rows retained. Calendar text remains required on larger screens. Existing text containment, minimum sizes, CTA baselines, viewport bounds, scope, interaction, focus and reduced-motion guards remain. No historical verifier source or assertion was edited, removed or suppressed.

Additional checks at 320, 375, 414, 430 and 640px confirm five visible tasks, dinner, no horizontal overflow and hidden phone calendar/vision. At 800px height their CTA bottoms are 767.19, 727.14, 699.14, 699.14 and 676.14px respectively. The supplementary result is `phone-fix/supplementary-regression.json`.

`node --check tools/verify/pass40.mjs` and `git diff --check` pass. The landing, new verifier and revised reports contain no em dashes. The original two-task proof gap is explicitly corrected, with stricter content guards; it is not treated as an accepted phone design.

Pass 38 completed every assertion and emitted its PASS JSON, but its Node process remained alive after Chrome exited. Read-only process inspection confirmed PID 12375 was the exact task-owned runner with no children. That runner was then terminated with SIGTERM during cleanup. This does not represent a normal exit-zero result for Pass 38; its full assertion result is PASS.

## Evidence and limitations

All five final hero screenshots were retaken and visually inspected: `landing-light-1440x900.png`, `landing-light-1180x820.png`, `landing-light-834x1112.png`, `landing-light-390x844.png`, and `landing-light-360x800.png`, under `/Users/trewright/pass40-work/screenshots/phone-fix/`. The harness also retook `tablet-close-up.png`. Current logs use the `*-phone-fix.log` suffix under the work `logs/` directory. The complete command record and final state are in `/Users/trewright/pass40-work/BUILDER-REPORT.md`.

Validation used headless Mac Chrome, light mode, device scale factor 1. Physical devices, Safari, VoiceOver, purchase/refund and a new maternal walkthrough were not tested. Parent acceptance is pending; no new numerical design score or Ship Gate claim is made.
