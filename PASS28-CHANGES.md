<!-- MotherBoard Pass 28 change record.
Major parts: per-file changes, reference comparison, verification, screenshot evidence, and self-score.
Review: serve the repository root on port 8128 and open /app/ with a fictional sample board.
QA: run tools/verify/pass28.mjs before and after; compare this commit with 6c2e049.
-->
# Pass 28: Warm Circuit board

## Per-file changes

- `app/index.html`: Added a clearly commented wide breakpoint, `@media(width > 1180px)`. The topbar, board wrap, sync notice, and fixed bottom navigation lose their 1180px cap above that boundary. Shell gutters are 28px, twice the existing 14px rhythm. Navigation is anchored at the left edge without a centering transform, spans the viewport, and retains five equal columns.
- The wide board uses auto-fit tracks with a named 320px basis and a four-column fallback immediately above the tablet boundary. At 1920px it has five 348px columns instead of four 282px columns. At 2560px it gains seven columns. Card content, order, and behavior are unchanged, including Messages after the original eight cards. Cards still size to content and align at the top.
- Added static gold edge rails with angled circuit routes and node dots in two opposing corners, using CSS and inline SVG backgrounds in the existing artwork language. Both layers sit behind the grid and ignore pointer events. The full frame and Deep Forest header band apply only above 1180px. **At tablet sizes the existing light header and trace dividers remain exactly as before; no additional tablet trace touch was added.** The verse card retains its original cream surface, text, size, and position. Wide header brand text, subtitle, and Show label use Warm White for contrast; the existing dark-surface logo variant is reused. Body text and icon colors are unchanged.
- Added one shared `--action-glow` with three champagne-family shadow layers to primary buttons, including wizard actions, and the active bottom tab. It changes light around the control, not fill or label color. No new animation, transition, or loop was added. Small icon-only controls do not carry the primary class and receive no glow. Other buttons retain their existing styling.
- Added the Device menu's **Sound alerts** button, with switch semantics, `aria-checked`, and a visible On/Off state. Details below describe its persistence and fullscreen behavior.
- `tools/verify/pass28.mjs`: Added repeatable baseline captures, deterministic fictional data, source preservation checks, tablet geometry comparisons, boundary-width checks, actual Web Audio scheduling observation, and fullscreen request/failure checks. All external service requests are intercepted.
- `PASS28-CHANGES.md`: Recorded this pass. Landing, start, help, whats-new, roadmap, data model, sync code, wizard steps/copy, and all other existing application handlers remain unchanged.

## Sound control before and after

Before this pass there was no user-facing sound preference. The Device menu contained trial status, sync, PIN lock when configured, Privacy mode, and Display. Family Messages created or resumed its AudioContext on pointerdown or keydown, and `messageChime()` scheduled its two tones whenever that context was running. There was no fullscreen request in the app.

The new switch defaults to On so existing devices keep their previous chime behavior. It stores `on` or `off` in the device-local `localStorage` key `wb-sound-alerts-v1`, using the same guarded browser-storage approach as device-local sync configuration. It deliberately stays outside the shared family document, so muting a wall screen does not mute every other screen or change the data model. Reload restores it; storage denial leaves the in-memory switch usable.

Every switch activation flips that preference, updates the accessible state, persists it, and synchronously attempts `document.documentElement.requestFullscreen()` within the click gesture. Both enabling and disabling attempt fullscreen. Missing APIs, synchronous exceptions, and rejected promises are swallowed without blocking the preference. No other action, boot, reload, render, or setting restore requests fullscreen.

`messageChime()` now returns false before scheduling any tones when alerts are Off. Its original oscillator frequencies, envelope, timing, and return behavior when On remain intact. Audio unlock listeners, announcement delivery, acknowledgment, history, note rotation, and urgent re-chime logic are unchanged.

## Reference render beside the built board

Read and visually inspected `/tmp/warm-circuit-board.jpg` and `/tmp/warm-circuit-hero.jpg` before implementation.

| Reference render | Built board | Deliberate difference and reason |
| --- | --- | --- |
| One forest header band over a light board | Full-width Deep Forest header on wide screens, cream verse card, readable cream brand | Kept the real MotherBoard name, subtitle, logo, and Proverbs 31:27 instead of the render's headline |
| Fine gold routes and nodes frame the card field | Double edge rails, angular routes, and node dots outside the cards | Concentrated routed branches in opposing corners to keep a quieter surface; preserved the existing header/footer trace dividers |
| Warm cream cards with restrained accents | Existing Warm White/cream cards and small pinned pastel header tints | Kept all real cards, order, photos, controls, and family content; did not copy invented names, garbled text, or the render's invented schedule |
| Cards occupy the wall canvas | Five columns across an 1864px grid at 1920px; navigation spans all 1920px | Kept responsive content-driven rows instead of copying the concept's three-column arrangement or stretching card heights |
| Hero's illuminated circuit hub | Static champagne light around primary actions and the selected tab | Reused the production logo; did not introduce a large competing hub, new graphics, or continuous motion |

## Verification

- Started on `main` at `6c2e049`, with no tracked changes. Preserved every pre-existing untracked artifact under `tools/verify/`.
- `node tools/verify/pass28.mjs before` passed against the exact `6c2e049:app/index.html` served through local request interception. `node tools/verify/pass28.mjs after` passed against the current local app. Both use the same fictional fixture, fixed December 7 date, light preference, settled fonts/images, and headless Chrome with its browser sandbox enabled.
- At **1920x1080**, `.topbar`, `.wrap`, and navigation measure 1920px wide; the shown sync notice also measures 1920px. The grid spans x=28 to x=1892. Its five card tracks measure 348px; all five navigation items measure 366px. The first card starts at x=62, with the trace frame in the surrounding gutter. All nine cards fit within the viewport above the navigation.
- At **1180x820**, all header, wrap, tab, grid, and individual card boxes match Pass 27 exactly, with four 282px tracks. At **834x1112**, those boxes also match exactly, with two 399px tracks. Grid HTML is byte-identical before/after at all three shot sizes, proving preserved card content and order. The permitted primary/active-tab glow is visible; tablet header colors and trace rendering are unchanged.
- No horizontal overflow and **zero JavaScript page errors** across all six required captures. Additional actual-board checks at widths 390, 1181, 1440, and 2560 also found no horizontal overflow; 1181 retains four columns.
- The source-preservation check removes only the new device-sound block and added chime guard and recovers the entire previous application script byte for byte. All previous CSS remains verbatim, with the new rules appended. This covers unchanged model, sync, wizard, and other Family Messages code directly.
- Exercised the real Sound alerts control in headless Chrome. On the first toggle: enabled=false, `messageChime()`=false, **zero oscillators**, **one fullscreen attempt**. Off persisted across reload, and reload made zero fullscreen requests. On the next toggle: enabled=true, `messageChime()`=true, **two real Web Audio oscillators**, **one fullscreen attempt targeting the document element**. Rejected, missing, and synchronously throwing fullscreen implementations all left the toggle and chime gate working, without page errors. This proves tone scheduling, not physical speaker output.
- Wizard Start retains its copy and receives the shared glow. With reduced motion enabled, the board reports zero running animations while retaining static glow. A wide dark-mode smoke check retains the pinned #131E1E background, #1D2B16 primary label, and no horizontal overflow.
- Existing **`tools/verify/pass18.mjs` passed**: migration, two-profile fast polling, urgent re-chime, acknowledgment sync, chime stopping, conflicting sends, note rotation, license gate, sender/viewer preservation, 140-character limit, tablet overflow, and zero page errors. Six mock GETs and six mock PUTs; no production writes. Used a temporary copy changing only output paths, preserving checked-in evidence.
- Existing **`tools/verify/pass26.mjs http://127.0.0.1:8128` passed** on landing and app: zero feedback widgets, vendor requests, or vendor globals.
- Existing **`tools/verify/verify.mjs`** and **`tools/verify/verify-light.mjs`**, each targeting `http://127.0.0.1:8128/app/`, completed with no overflow at 390x844 or 1440x900. Their legacy sample-family selector currently leaves them on the welcome screen; the new Pass 28 verifier explicitly seeds and tests the actual board. Temporary copies redirected output/profile paths; the light verifier's legacy `--no-sandbox` flag was replaced with `--disable-gpu` so Chrome kept its sandbox. No tracked verifier was modified.
- `node --check tools/verify/pass28.mjs` and `git diff --check` passed. The app is static HTML/CSS/JavaScript with no separate build step. No new em dashes appear in comments or UI copy. No push was performed.

## Screenshot evidence

Saved to `/Users/trewright/Applications/Custom_Apps/pass28-shots/`:

| Viewport | Before | After |
| --- | --- | --- |
| 1920x1080 | `before-1920x1080.png` | `after-1920x1080.png` |
| 1180x820 | `before-1180x820.png` | `after-1180x820.png` |
| 834x1112 | `before-834x1112.png` | `after-834x1112.png` |

All six PNGs are viewport-sized, light mode, and captured from the top. `after-device-1920x1080.png` additionally shows the open Device menu and visible Sound alerts state. `before-verification.json`, `after-verification.json`, and `fixture.json` retain the paired geometry, unchanged card markup, and behavior evidence. All capture browsers were closed after verification.

## Self-score

**9.5/10 against this brief and the applicable DesignCode rules in `design.md`.**

- Deducted 0.3: the unchanged nine-card collection occupies five columns then four, leaving one open slot on the last row at 1920px. The cards now fill the width, but the composition is less evenly filled than the concept's custom arrangement. Reordering or stretching cards would violate the content/behavior and content-height constraints.
- Deducted 0.2: routed node details sit mainly in two opposing corners rather than wrapping every corner with the concept's density. The connected edge rails still frame the grid, and the quieter treatment keeps family content dominant.

All four requested changes and required automated checks are complete. Actual Vibe hardware fullscreen entry remains for Luna's device verification; this pass proves a correctly targeted request on both toggle directions and silent failure handling. The local commit is ready for Luna to verify and push.
