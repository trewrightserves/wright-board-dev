<!-- MotherBoard Pass 38 change record.
Parts: per-file visual changes, contrast decisions, paired captures, measured gates and deferrals.
Review: serve this repo on 127.0.0.1:8128 and use only fictional local fixture data.
QA: node tools/verify/pass38.mjs tools/verify/out/pass38-after; required regression suites below.
-->
# Pass 38: Ketera Bible light system, subtle circuitry

Starting point: `main`, HEAD `52a5fcdca552acdce1c53bc74ddb016f795550ce` (Pass 37), tracked tree clean before any edits. That hash remains the rollback point. The first final battery stopped before commit because Pass34 failed its feelings click after the historical test-clock jump opened the idle overlay. Tré then directed the live update without breaking anything, so a separate harness-only fix refreshed activity through the app's own pointer listener right after the clock jump, with no app behavior change. Pass34 then passed twice and the full battery went green on this exact tree before commit. No message or payment activity.

## Per-file changes

- `app/index.html`: Light tokens now use Bible cream, paper, ink, sage and sage-dark, neutral line/nav tones and the prescribed soft card shadow. Light card borders use `#e0e1da`. Shared radius is 16px; light Board card overrides become 16px and their heading corners become 15px. Light wizard/day shells share the card radius, light dialogs use 18px, ordinary buttons use 10px. Existing pills, row actions, circular controls, 16px menu cards and 8px habit/day-event controls retain their silhouettes. The Arrange dashed accent edge is explicitly preserved. Light selected tabs retain pale sage and ink during hover at every viewport. Existing frame geometry and corner SVG are reused with subtle light terracotta strokes, cream node fills and a quieter gold glow. No new motion or DOM.
- `index.html`: Own palette maps to cream/paper/ink/sage-dark, with sage decoration. Existing hero gradient alpha stops use cream RGB. Existing feature tiles, founders and benefits surfaces use paper and 16px corners; founders retains its existing shadow with the Bible value. Buttons use 10px corners. All photography, logo assets, decorative artwork and layout remain.
- `start/index.html`: Own palette matches the Bible; existing step/note surfaces use paper, card borders and the existing step shadow uses the Bible value. Existing 16px card corners remain; CTA uses 10px. No circuitry added.
- `help/index.html`: Own palette and secondary/nav surfaces match; existing helper/contents cards use 16px corners and card-border color. Existing darker supporting text and decorative gold traces remain. Board action uses 10px corners; Helper behavior is unchanged.
- `whats-new/index.html` and `roadmap/index.html`: Their own reading-page tokens match the same cream/paper/ink/sage-dark palette; existing text, gold traces and reading geometry remain. Board actions use 10px corners.
- `design.md`: Records Tre's Dec 10 ruling that Ketera's Figma Make draft supersedes the former Light and Airy light target. Her draft alone is the Bible, without adopting a competitor brand or trade dress. Records exact tokens, contrast exceptions, light/dark boundary, circuitry dosage and font/layout/walkthrough deferrals.
- `tools/verify/pass38.mjs`: Adds the pre-edit capture mode and final verification mode, one persisted fictional fixture, fixed Dec 10 time/timezone, sandboxed headless Mac Chrome, local-only request interception, paired viewport images, real navigation and wizard checks, computed palette/radius/border checks, selected-tab hover checks, Arrange edge assertion and raw HTML boundary proof.
- `tools/verify/pass34.mjs`: Narrow historical light-color expectation update described below, plus the harness-only activity refresh after the evening test-clock jump. No markup comparisons removed, no app behavior changed.
- `PASS38-CHANGES.md`: This record.

`wright-board-founders-edition.html` and `assets/og-card.html` were left untouched on purpose. Existing untracked dependencies and output artifacts were never staged.

## Token and contrast judgments

- `--ink` is used by headings, ordinary button/input text, small icons, selection outlines, PIN/pending dots and some coin/bar presentation. It maps to ink `#23332b`, as does body `--text`. Action/link accents and tag ink use sage-dark `#405947`.
- App `--ink2` uses sage `#566f5c`, giving 4.96:1 on cream and 5.44:1 on paper. This covers supporting labels, `.muted`, `.tiny`, `.sub`, calendar day labels, settings summaries, person/menu metadata and similar essential copy. Existing Board/list overrides that use `--text` remain ink. None adopts Bible muted `#778078`, which reaches only 3.68:1 on cream and 4.05:1 on paper.
- Help, What's New and Roadmap retain `--ink-soft:#5f6a58` for supporting text. Start retains its darker `#5a6656` verse/CTA/footer text and `#3c453b` step copy. Landing uses ink or sage-dark for readable copy and links. These are the deliberate muted-token exceptions across all six surfaces.
- Existing app `--sage` is a pale selected/control fill, so it becomes `#e4ece4`; Bible sage is named separately as `--bible-sage`. Ink on full sage would fail small-text contrast, so the selected tabs and Arrange grips retain pale fills. Ink on cream/paper reaches 11.99:1/13.17:1; sage-dark on cream reaches 6.92:1; paper on sage-dark reaches 7.60:1.
- Terracotta `#b37b52` appears only in light corner-SVG strokes and frame-border decoration. It never becomes text, a small functional icon, or a button fill. Gold brand traces remain decorative. App focus bronze remains `#8f6d32`; landing/start action variables use accessible sage-dark.
- Existing decorative palette variables adopt blue reward `#edf4f8`, peach reward `#fbf1e7`, and pale yellow `#f7f0d9`. Full reward/category assignments, event chip tone sets and 20px chip geometry are deferred because existing event structures derive their identities from person colors or generated inline values. No person record or data color changes. Existing pills remain pills.

## Circuitry and dark boundary

Higher-reasoning reviews advised zero circuitry inside the Figma masters. Tre explicitly requested the circuitry feel in the live app. This pass resolves that tension with a subtle, static, empty-space, readability-first live exception: existing side-lane frame and corner art only, clear of labels and icons. The light SVG stroke is terracotta at frame opacity `.48`; border alpha is `.22` before that opacity. Gold action-glow alphas are reduced to `.16`, `.12`, `.10`. Coordinates, side-lane width, pointer-events:none and reduced-motion rules remain intact. Existing public reading-page gold traces stay; landing/start gain none.

Pinned dark token declarations, dark conditional rules, shared original dark corner artwork, frame colors and glow are untouched. Shared `--radius` inheritance may affect dark section cards, as authorized. Explicit dark Board 14px/13px card/heading radii remain. Dark section headings retain their original 17px corners; the inherited 16px section card can have a minor curvature mismatch, deliberately left to preserve the dark styling boundary. The dark Board screenshot and full regression geometry pass.

## Measured results

The before capture completed from the unmodified HTML tree before the CSS edit script ran. After uses the same saved fixture and fixed browser clock. Both fixture files have SHA-256 `6033a365f5b9c141b89870ced9a9c4a2766d88e277c80a6d8ca30dab5774af84`.

| Dashboard | Document height before / after | Vertical overflow before / after | Scroll width before / after |
| --- | --- | --- | --- |
| app-dashboard-light-1180x820 | 1374 / 1374 px | 554 / 554 px | 1180 / 1180 px |
| app-dashboard-light-834x1112 | 2808 / 2808 px | 1696 / 1696 px | 834 / 834 px |
| app-dashboard-light-1920x1080 | 1080 / 1080 px | 0 / 0 px | 1920 / 1920 px |
| app-dashboard-light-390x844 | 4029 / 4029 px | 3185 / 3185 px | 390 / 390 px |
| app-dashboard-dark-1180x820 | 1374 / 1374 px | 554 / 554 px | 1180 / 1180 px |

At 1180x820 the complete Board still scrolls by **554px**. No one-screen fit is claimed. At 834x1112 it scrolls by 1696px. No grid rows, card minimum heights, overflow behavior, breakpoints or page-scroll rules changed.

All 22 before and 22 after captures have zero horizontal page overflow, including all requested tablet sections. Final computed light tokens are `#f6f3ec / #fffefa / #23332b / #405947`; the card surface is `rgb(255,254,250)`, card border `rgb(224,225,218)`, radius `16px`, and heading corner `15px`. Selected-tab hover uses ink on pale sage at 1180, 834, 1920 and 390px. Arrange retains `dashed rgb(64,89,71)`.

Both capture reports contain **zero page errors and zero outside requests sent**. The existing Help loader makes **one attempted external embed request**, intercepted and answered locally by the harness. This is reported as blocked, not mislabeled as zero attempted requests. The original capture assertion expected zero attempts and rejected this pre-existing loader; the harness now explicitly allows only that intercepted origin/path, reports it, and rejects unexpected service attempts. No application change was needed. Family Sync remains off in the visual fixture. Expired access is seeded fictionally without entering a code or clicking a payment action.

## Suite results and historical guard

| Suite | Final result | Evidence |
| --- | --- | --- |
| pass38 before capture | PASS | `tools/verify/out/pass38-before/verification.json` |
| pass38 after verification | PASS | `tools/verify/out/pass38-after/verification.json` |
| verify (direct script, local URL argv[2]) | PASS | `tools/verify/out/pass38-regression/verify.log` |
| verify-light (direct script, local URL argv[2]) | PASS | `tools/verify/out/pass38-regression/verify-light.log` |
| pass32 | PASS | `tools/verify/out/pass38-regression/pass32.log` |
| pass33 | PASS | `tools/verify/out/pass38-regression/pass33/verification.json` |
| pass34 | PASS | First battery failed `0 !== 1` from the idle overlay; after the harness-only activity refresh it passed twice, `tools/verify/out/pass38-final-20261210/pass34-first.log` and `pass34.log` |
| pass36 | PASS | `tools/verify/out/pass38-regression/pass36/verification.json` |
| pass37 | PASS | `tools/verify/out/pass38-regression/pass37/verification.json` |
| HTML outside-style byte comparison | PASS | `sourceBoundary` in final pass38 report |
| Inline application scripts and changed verifier syntax | PASS | Node vm.Script and node --check |
| git diff --check | PASS | Final precommit check |

Final direct-script commands, exit codes and log paths are also recorded in `tools/verify/out/pass38-regression/suite-results.json`. Browser suites use headless Chrome and intercepted optional services. The real Arrange, PIN, Helper, sync, messages, trial/license and household paths remain as covered by the unchanged application scripts and requested regressions.

**Historical guard changed deliberately:** Pass34 first failed because it pinned light selected navigation background `rgb(228,236,219)` to the old palette. Its narrowly updated expectations remap only that color to `rgb(228,236,228)` and old forest label `rgb(70,88,63)` to ink `rgb(35,51,43)`. Dark values remain exact. The same two explicit replacements apply to its historical phone-shell comparison; no fields are deleted, geometry remains exact, all original markup/icon comparisons remain. Pass33 needed no update.

One concurrent final Pass34 run completed every assertion and wrote its full report, then stalled in browser cleanup. Its task-owned orphan Chrome crash helper was identified by the exact connected stderr socket and stopped; the task-owned verifier process was then terminated (exit -15), without touching Arena or any unrelated process. That run is preserved as `pass34-cleanup-stall.log` and `suite-results-cleanup-stall.json`. The same direct script was rerun alone after cleanup and required exit 0. No browser lifecycle code or assertions were changed to bypass the stall.

The isolated retry then failed the final feelings count (`0 !== 1`). Temporary, untracked diagnostic instrumentation showed that the click hit `#displayOverlay`, closing it, rather than the feelings button. The historical harness jumps from 16:00Z to 23:00Z without refreshing `lastTouch`; the existing 20-second idle check sees seven hours of inactivity and may open the display during its evening fixture. A separate controlled probe reproduced the same open overlay and zero saved feelings in the exact Pass37 app and the current app. Evidence: `pass34-idle-click.log`, `pass34-diagnose.log`, `before-feeling-click.png` under its diagnose directory, `idle-time-jump.json`, and `suite-results-idle-click.json`, all under `tools/verify/out/pass38-regression/`. This is an existing test-clock interaction, not a CSS regression. No idle assertion or fixture guard was suppressed. The separate harness-only fix dispatches a pointerdown through the app's own activity listener right after the clock jump, because a person arriving in the evening would have touched the board. App behavior is unchanged. Pass34 then passed first and again inside the full battery, and verify, verify-light, pass32, pass33, pass36, pass37 and pass38 all passed with exit 0 under `tools/verify/out/pass38-final-20261210/`.

The review passes found and corrected two actual CSS state issues before completion: quiet card borders had overridden Arrange's accent edge, and the existing portrait/phone selected-tab hover used dark text on a dark fill. Focused computed assertions now protect both. Final suites were rerun after the corrections. No failure was waived.

## CSS-only proof

For each of the six HTML files, the verifier reads the exact Pass37 source from git, requires one existing style block, replaces only that block with a fixed marker, and compares the remaining raw bytes. All six compare identical, proving every script, markup, inline style attribute, copy string and link outside the style block is unchanged. The report includes the six SHA-256 hashes. A separate byte comparison confirms the two expressly excluded HTML assets are untouched. The pinned app dark-token block also compares byte-identical. No new @font-face or external font dependency exists. No new em dashes were introduced.

## Screenshots

Directories, with the same 22 names in each:

- `tools/verify/out/pass38-before/`
- `tools/verify/out/pass38-after/`

- `app-dashboard-light-1180x820.png`
- `app-dashboard-light-834x1112.png`
- `app-dashboard-light-1920x1080.png`
- `app-dashboard-light-390x844.png`
- `app-calendar-light-1180x820.png`
- `app-chores-light-1180x820.png`
- `app-rewards-light-1180x820.png`
- `app-messages-light-1180x820.png`
- `app-settings-light-1180x820.png`
- `app-calendar-light-834x1112.png`
- `app-chores-light-834x1112.png`
- `app-rewards-light-834x1112.png`
- `app-messages-light-834x1112.png`
- `app-settings-light-834x1112.png`
- `landing-light-1180x820.png`
- `start-light-1180x820.png`
- `help-light-1180x820.png`
- `whats-new-light-1180x820.png`
- `roadmap-light-1180x820.png`
- `app-wizard-light-1180x820.png`
- `app-dashboard-dark-1180x820.png`
- `app-trial-unlock-light-1180x820.png`

Both directories also contain `fixture.json` and `verification.json`. Screenshots are viewport captures; their reports carry the full document heights. Tablet, wall, phone, public-page, section, onboarding, unlock and dark captures were visually reviewed. Higher-reasoning read-only reviews from GPT-6 Astra and GPT-6.1 Sol inspected source and selected images; both approved the final scoped pass at 9/10. No review caused an external message or publication.

## Self-score and deferrals

**8.0/10 overall.** Token and radius measurements, raw source proof, paired fixture captures, real navigation and the full requested battery pass after the harness-only Pass34 activity fix. Independent scoped visual reviews scored 9/10. The restrained frame stays outside the reading lane, and review fixes preserve visible Arrange and hover states. This is a token/surface pass, not a complete reproduction of draft typography or layout.

Deferred: DM Sans/Fraunces and any font loading; request35 in-card scrolling and all layout changes; Ketera's walkthrough marks and detailed walkthrough; complete event/reward category styling and chip geometry. Preserved logo images retain their warmer background rectangles on cream, existing phone Calendar label wrapping remains, and physical hardware feel is still a human review item. No copy fixes, person-color changes or behavioral features were added.

Commit scope: six named HTML surfaces, `design.md`, this record, `tools/verify/pass38.mjs`, and the narrow `tools/verify/pass34.mjs` guard and harness update. No application JavaScript, markup or copy changes. The task-owned port8128 server was stopped; Arena was left running.
