<!-- MotherBoard design system.
Parts: palette, typography, responsive layout, branding, motion, states and code standards.
Use: apply these rules to app changes; verify Board geometry with tools/verify/pass32.mjs and tools/verify/pass33.mjs.
-->
# MotherBoard design system

The recipe every build and review works from. The December 15 Pass 47 override below governs palette and branding. Earlier palette and B-logo sections are historical; Pass 46 geometry and behavior remain the baseline. On Dec 10, 2026, Tre ruled that Ketera's Figma Make draft is the Bible for this light visual pass. It supersedes the former Light and Airy mock target and the earlier light palette. The source is her draft only, with no competitor brand or trade dress adopted. Existing behavior and layout remain the live Founders Edition baseline. If code and this file disagree, this file wins and the code gets fixed.

## December 15, 2026 override, Pass 47: Warm Paper + Forest and circuit house

Ketera chose A after rejecting the Pass 46 Easter palette. This ruling supersedes historical full-card tint, old member defaults and B-logo requirements everywhere below. Keep Pass 46 layout, navigation, weather, data, sync, access, payment and reward behavior.

- Ground `#F6F3EC`, paper `#FFFDF8`, row `#F7F2E8`, ink `#22322A`, supporting ink `#526357`, line `#DDD6C8`, selected `#E1E7DA`.
- Next Up and light primary actions `#2E4536`. Next Up cream `#FFF8E8`, eyebrow `#D8BE8A`, Today `#435B4B`. Gold `#C5A46D` is decorative; bronze `#8F6D32` supplies edges and focus.
- Bands/edges: stone `#E7E0D0 / #D8D0BF`, sage `#D8E0CD / #C4CEB6`, clay `#E3D2BE / #D8C3AE`, bronze `#E7D9BB / #D9C6A0`, slate `#DCE1DA / #CBD2CA`. Calendar/weather use slate, Vision/Pulse sage, Routines/Focus clay, Meals/Faith bronze, Messages stone.
- Cards stay paper in Minimal, Balanced and Colorful. Balanced uses exact A bands; Minimal blends bands toward paper; Colorful deepens bands toward muted category accents. Member color belongs in ownership rules, rings and dots. Calendar rows remain neutral. Dark keeps pine surfaces and readable cream, with grounded bands and the same forest Next Up.
- Member defaults in order: `#4F6B4F`, `#A85F3D`, `#7C4D62`, `#42657E`, `#675A7D`, `#8A6A2F`, `#3F6B66`, `#7A5A43`. Anyone `#6B6F6A`, light ring track `#E3DDCF`. A one-time `memberPaletteVersion:47` migration remaps only the eight exact prior shipped hex defaults, case-insensitively. Custom colors and subsequent choices survive. No records are removed; input objects are not mutated. Archives retain their old data behavior.

Tre's December 15 governing compact Nano Banana reference is the mark of record: champagne-gold LINE house, pitched roof, right chimney, large central HOLLOW heart, stem below the heart through the base, round circuit nodes, internal and echo traces. The primary hand-authored transparent SVG is `assets/motherboard-primary.svg`. A bronze rim and champagne core give clean illumination without blur or raster images. `motherboard-small.svg` simplifies to a bold house, gold heart, stem and three nodes for transparent ribbon/public headers. `motherboard-icon.svg` is the detailed primary geometry unchanged (hollow heart, chimney, stem, echo, traces, eleven nodes) in champagne gold on a deep forest `#2E4536` rounded tile, strokes moderately boldened for the dark ground; it serves every app icon (180, 192, 512, maskable). The solid-heart micro mark is favicon only (16, 24, 32, 48) and must never serve an app icon; the first Pass 47 build shipped it at 180 and 512 and lost the traces, so `pass47.mjs` now guards the split in source and in shipped pixels. No cream rectangle, red heart or text in icon assets.

The governing large brand supplies the serif MotherBoard wordmark and “Designed for mothers. Built for families.” tagline. The large transparent circuit artwork radiates traces around the compact primary in `motherboard-large.svg`, used on the cream/forest social card. Landing keeps its real sample-device cycle, original headline, copy and links, with the new primary and tagline. Do not invent a Finances feature or a static fake app home. Keep old B/legacy files for rollback, with no live references. Canonical favicon/PNG/ICO/OG files may be replaced; git history preserves their prior bytes. Cache stamps and app version use 47. PWA remains manifest-only, with no service worker.

Verification: `tools/verify/pass47.mjs` covers exact A tokens, intensity, remapping/custom colors/idempotence/no data loss, forest Next Up, native icon dimensions, links, transparent vector geometry, release entry, protected source and all required viewport overflow. Historical source comparisons validate exact hash-pinned Pass 47 byte deltas before restoring historical presentation bytes; functional and safety assertions remain active. All new suite output goes under `/Users/trewright/pass47-work`, never existing verify evidence.

## December 15, 2026 override, Pass 46

Tre requests a much stronger home hierarchy: room-readable time/date, optional real weather, a dominant wide Next Up card with truthful countdown, and member-colored chore progress. The layout reference supplies hierarchy only. MotherBoard keeps Ketera colors, DM Sans/Fraunces, the bottom ribbon, and its own content and identity.

The shared app branding header is retired on all tabs. The small approved B gold-heart mark and MotherBoard title live bottom right. Family/People and a user-gesture fullscreen toggle remain compact 44px controls in the ribbon. The exact Proverbs quotation remains readable at 12px or above. Setup, landing, help and lock branding remain unchanged.

Family Board fixes Clock, Next Up and member progress above arrangeable cards. Original clock/calendar/responsibilities/sync identities remain available in Arrange and saved preferences; normal view absorbs Clock into hero, Next Up out of Calendar, progress out of Responsibilities, and Responsibilities/Family Sync setup actions into expandable Pulse sections. No records or preference ids are deleted. Calendar retains the saved-week list. Member rings count today's existing chore due pairs only; routines remain separately tallied. Rings open person detail; Anyone appears only for real unassigned chores.

Weather is opt-in per device, US-only, using NWS public API with Zippopotam.us/GeoNames ZIP lookup. Store only public place label, coordinates rounded to three decimals, units and a 30-minute forecast/endpoint cache outside DB. Device geolocation runs only after a tap. Hourly forecast temperatures are labeled as forecasts. No household data goes to weather services. No Open-Meteo use. Failures do not block the Board.

At tablet and big sizes the hero and progress are fixed and the remaining cards scroll internally. Lists use 14px body where practical and 12px supporting labels; actions retain 44px touch targets. Dense interactive cards may need scrolling before six rows where 44px controls and one-screen layout cannot both fit. Phones keep natural vertical flow and a complete compact ribbon. No new relational selectors, color mixing, container queries, dynamic viewport units or service worker.

## Light palette (Ketera Bible, Pass 38)

- Cream `#f6f3ec`: page background.
- Paper `#fffefa`: cards and public surfaces.
- Ink `#23332b`: body copy, headings, ordinary controls and small icons.
- Sage `#566f5c`: supporting text and decorative sage detail.
- Sage-dark `#405947`: actions, links and accent labels.
- Line `#e4e4dc`: separators; card border `#e0e1da`.
- Nav `#f2f1eb`: secondary surface.
- Soft card shadow: `0 8px 26px rgba(54,62,54,0.045)` where card shadows already exist.
- Cards: 16px radius in light, heading corners 15px inside their one-pixel border. Existing small controls and pills keep their silhouettes. Ordinary light buttons use 10px corners; light dialogs use 18px. No target dimensions change.
- Terracotta `#b37b52` and champagne `#c5a46d`: decoration and restrained traces only.

App token judgment: `--ink` serves headings, ordinary button/input labels, small icons and selection indicators, so it maps to Bible ink, as does `--text`. `--ink2` uses sage, not Bible muted. `--accent`, `--accent-deep`, `--accent2` and `--tagink` use sage-dark. The existing `--sage` is a pale fill behind dark labels, so it uses `#e4ece4`; `--bible-sage` names the Bible sage without making those fills unreadable. Secondary surfaces use nav. Existing decorative pastel variables use blue reward `#edf4f8`, peach reward `#fbf1e7`, and pale yellow `#f7f0d9`; no person data colors or event assignments change. Further event chip and reward styling waits for existing structures that support it safely.

Bible event tones are reserved for existing event-chip structures that can adopt them without changing person colors or scripts:

| Tone | Surface | Border | Text |
| --- | --- | --- | --- |
| Blue | `#e5f0f8` | `#83afd1` | `#315b76` |
| Orange | `#f8ead7` | `#d7a461` | `#765126` |
| Purple | `#f1e5ef` | `#bf8fb3` | `#65465f` |
| Sage | `#e4ece4` | `#7e9e83` | `#48604d` |
| Yellow | `#f7f0d9` | `#d8bc62` | `#6c5b26` |

Reward surfaces: peach `#fbf1e7`, sage `#edf3eb`, blue `#edf4f8`. Full category assignments and chip geometry are deferred; existing pills remain pills in Pass 38.

### Hard text-color rule

Ink on cream is 11.99:1 and on paper 13.17:1. Sage-dark on cream is 6.92:1; sage is 4.96:1 on cream and 5.44:1 on paper. Paper on sage-dark is 7.60:1. Keep primary light actions sage-dark with light labels. Pale sage fills retain dark ink.

Bible muted `#778078` reaches only 3.68:1 on cream and 4.05:1 on paper, so do not use it for small essential text. App supporting copy uses sage or ink. Public reading pages retain darker `#5f6a58` supporting text; start retains its existing darker supporting colors. Terracotta reaches 3.23:1 on cream and 3.54:1 on paper: never body text, small icons, or a button fill under light text. Champagne stays decorative. App focus indicators retain accessible bronze `#8f6d32`; landing focus indicators use sage-dark through their existing accent variable. People colors, content photography, logo artwork and semantic status colors remain unchanged.

### Circuitry dosage

Higher-reasoning reviews advised zero circuitry inside the Figma masters. Tre explicitly requested the circuitry feel in the live app, so the live exception is subtle, static, empty-space and readability-first. Reuse the existing app frame and corner SVG only, with warm terracotta strokes at reduced opacity in the reserved side lanes, clear of icons and labels. Retain gold brand traces and a quieter gold action glow. No new DOM, motion or trace geometry; pointer-events remain none and reduced-motion rules stay intact. Landing receives one six-area illustrative circuit explorer with exactly one lit trace and node. Start receives no circuitry. Existing public reading-page traces stay decorative gold. The pinned dark artwork and frame stay unchanged.

### Dark palette (pinned)

The app defaults to Light. Households can choose Light, Dark, or Follow device in Settings. The choice is stored in `DB.settings.appearance` and syncs with the family board; only Follow device uses the system dark preference. Public landing, setup entry, and help pages stay light. These warm pine-slate dark tokens are pinned (Pass 6):

- `--bg`: `#131e1e`
- `--bg2`: `#192827`
- `--card`: `#1e302e`
- `--card2`: `#263b36`
- `--ink`: `#f4efdc`
- `--ink2`: `#bccbb2`
- `--line`: `#3f554d`
- `--accent`: `#a9c98d`
- `--accent-deep`: `#c4e0aa`
- `--accent2`: `#f4efdc`
- `--good`: `#76b9a4`
- `--bad`: `#ffa183`
- `--gold`: `#e3c878`
- `--trace`: `#c5a46d`
- `--sage`: `#2b4530`
- `--sky`: `#263c3b`
- `--butter`: `#4d421f`
- `--peach`: `#51351f`
- `--rose`: `#4e2f26`
- `--tagink`: `#c4e0aa`
- `--shadow`: `0 2px 8px rgba(0,0,0,.18)`

Dark action text: #1D2B16; the trial pill shares the neutral card surface and cream text. Dark warning surfaces (tags, paused states, sample and trial banners): #4A3A10, text #FFD970, border #8A6D1F where present. Sabbath banner: #4D421F to #463A1A, text #F3DF9E. The active tab badge uses `--ink`. Shared logo and chart colors retain their existing values in both modes. Success uses teal #76B9A4, separated from the pale green #C4E0AA primary fill; completed controls also carry a check mark. Dark `--text` is cream #F4EFDC; light `--text` is ink #23332B. `--interactive-gold` is #8F6D32 in light and cream #F4EFDC in dark. `--accent2` uses readable sage-dark/cream ink; gold remains a decorative trace token.

## Type

- Display and serif headings across all six surfaces: self-hosted Fraunces, then Georgia/serif. Normal and italic variable WOFF2 files use `font-display:swap`; OFL 1.1 is retained under `assets/fonts/`. Normal is 194,708 bytes; italic is 235,432 bytes. App body uses self-hosted variable DM Sans (normal and italic TTF, weights 100 through 1000), with system fallbacks. Public and archived surfaces retain their existing sans typography. Both font families retain their OFL licenses; no Google Fonts or external font request ships. Pass 39 remeasures real card containment after fonts load; essential text is never shrunk to fit.
- App body text 16px; public pages retain their existing reading sizes. Useful supporting copy about 14px; tiny uppercase labels are for nonessential labels only.
- Card titles are real h2 headings, one size across all Board cards.
- No em dashes in user-facing copy.

## Layout

- Board grid (Pass 45, Tré Dec 13 override): every normal app area fits one screen from 760px upward. The Board fills the entire width, with 12px gutters and measured equal bounded rows to within 12px of the bottom ribbon. Four columns from 1000px, three on narrower tablets, preserve saved DOM order, hidden cards, conditional ids and the legacy preference merge. Cards scroll independently with sticky headings, keyboard focus and overflow cues. Compact Clock and empty states share the same short cells as other cards; no full-height empty columns. Calendar exposes Next Up and the saved week without a disclosure on these screens. Arrange retains natural page scrolling and restores measured fit on Done. Phones retain natural vertical scrolling and zero horizontal overflow.
- Cards: retain readable 16px body and 14px supporting text, existing theme surfaces, 16px corners and modest 12px gutters. Panels use their available space for real records only, never invented plans or household content. Family Pulse rings remain complete in the first portrait-tablet view where possible. Scrollable panels retain their real actions and visible leading content.
- App shell (Pass 45): a compact 60px header shows the approved B gold-heart mark and MotherBoard wordmark on Board, Calendar, Chores, Meals, Rewards, More and person detail. Setup and lock retain their existing branded surfaces. The six real tabs and destinations stay unchanged. Main area grids consume full screen width and available height; no centered max-width island. Calendar places the selected day beside the week/month; Chores places actual chores first with a secondary add panel; Meals puts today first; More groups existing tools in bounded panels. Person detail uses bounded greeting, bank, routines, chores and plans. No body overflow lock masks content.
- Universal bottom ribbon (Pass 45, replacing desktop left rail at every width): one fixed full-width bar owns the existing exact Proverbs 31:27 footer quotation, six labeled nav targets and truthful Founders Edition/device storage/sync/backup words. At 1280px upward the verse is left, navigation center, status right. Tablets retain the status words beside navigation, with the verse above both below 1000px. Phones wrap the complete verse above the nav and hide secondary status words. Navigation targets are at least 44px, normally 58px tall. No separate verse or data footer consumes content height. Clock and Faith refer to the ribbon rather than duplicating its verse. Setup and lock keep their existing verse. The real ribbon height determines content and Arrange/toast clearance, including wrapping and safe-area padding.
- Every interactive target is at least 44 by 44px. No sideways scrolling at any width: long words and URLs wrap (overflow-wrap:anywhere), flexible text slots carry min-width:0.

### Landing tablet presentation (Pass 40)

The hero illustrative sample lives inside an original generic tablet. Its face is white paper `#fffefa`, with a slim 3px white-gold metallic rim using champagne `#c5a46d`, pale highlights `#faf0db` / `#f4e7c9`, and warm edge tones `#b89a68` / `#e9d7b2`. A centered 6px camera dot sits above the glass, with a 5px dot on phones. Large 38px outer corners, 28px on phones, and a soft layered shadow suggest a slim physical device. The screen has a thin sage-gray inner edge and its own smaller corner radius. No device photography, manufacturer logo, manufacturer name, product name or hardware claim appears. The decorative rim, face and camera are aria-hidden and ignore pointer events; the sample remains real accessible text.

Desktop and portrait tablet retain five responsibilities, three calendar examples and Family Vision. At 834x1112, the emblem sits beside the headline to keep the entire device inside the hero viewport. Phones keep the relief copy, then one complete device, then the trial action. The phone screen shows all five named responsibilities with assignees, Wednesday, the illustrative/sample labels, Mom: 1 of 5, and the decided dinner with its cook. Calendar and Family Vision stay in the markup but are hidden in the phone hero. The explanatory caption follows the offer on phones. This is a curated example, with no in-screen interactive controls or claim to reproduce the entire app. No sample is rasterized or scaled down.

Preserve the Pass 39 text scale: 10.5px section labels, 11px illustrative label, 11.5px assignment/share chips, 15px responsibility text and 14px dinner details. The 10px TODAY marker remains on larger screens; phone calendar text is hidden. The optional Show: Everyone chip remains 11px on phones where it fits. Keyboard focus, reduced motion, canonical copy, the B gold-heart logo, offer facts and real links stay intact. `tools/verify/pass40.mjs` requires five visible named tasks and assignees followed by dinner, compares visible task/dinner/label sizes against HEAD `324cb73c2cb822c8dc94108e01fb2f3eb5b73cb2`, checks every visible text range against the glass, checks date/event separation on larger screens, and measures tablet/CTA bounds with zero horizontal overflow. Real app layouts and behavior remain unchanged.


### Landing device cycle (Pass 41)

The Pass 40 primary tablet stays in normal flow and alone defines the stage height. Added illustrations are absolute siblings in that stage. Neither device selection nor its content changes the stage or CTA bounds. The modern device, typography and complete phone proof retain their approved geometry. The stage is a labeled, keyboard-focusable group with a sage focus ring; it has no arrows, dots or progress controls.

Order: modern white/white-gold tablet; older white tablet; sage tablet; warm neutral smart fridge door. The older tablet has thicker bezels, a larger centered camera, smaller corner radius, a deeper body edge and a generous bottom chin with a recessed round home button. Its focused sample shows Wednesday, all five original responsibilities with their assignees, Mom: 1 of 5, and the decided dinner. The sage tablet uses `#566f5c` hardware, three original calendar rows and the complete Family Vision sentence. A clean tablet edge replaces a stand. The fridge has a long vertical handle, door seam, top hinge line and dark inset glass; dinner and two original calendar rows stay readable at phone size. Part 2 adds the third original Movie night row and the existing Mom: 1 of 5 responsibilities summary on larger screens, with stronger handle mounts and shadow. Those extras are hidden on phones; stage and CTA geometry remain exact. No manufacturer branding, native status bars, photography or compatibility promise is added.

All states visibly retain ILLUSTRATIVE EXAMPLE, SAMPLE FAMILY. The original primary remains the sole semantic sample, including while it is visually faded with opacity. Alternatives are permanently aria-hidden and inert, and inactive alternatives use visibility:hidden. No duplicate IDs or live announcements are added. With JavaScript off, only the modern tablet is visible. The original caption and all canonical copy stay unchanged; no new support line is needed beside the existing device-ownership wording.

The named interval is 6000ms and the fade is 900ms, with only a 2px translation and .997 scale settling into place. Hover, focus within the stage and a hidden document cancel the single timeout. Resuming starts a full interval, without catch-up or duplicate timers. Reduced motion disables cycling and returns to modern. A valid `sample-device=modern|old|sage|fridge` query forces one state and disables the timer, including under reduced motion; unknown values are ignored. This is screenshot plumbing, not a product control.

Pass 41 verifies exact stage and CTA equality against the pinned Pass 40 HTML at 1440, 1180, 834, 390 and 360px. Original primary font floors are unchanged. Added sample labels are 11px, task names at least 15px, assignee/share chips 11.5px, dinner details at least 14px, and calendar details 13.5px. The only 10px text is the existing nonessential TODAY marker. Every visible text range and focused card must fit inside its glass. Tests use production timing, cover wrap and pauses, and intercept outside requests before they leave the local browser.

## Brand marks

- Logo of record (Pass 39): Ketera's B house board, supplied Dec 11, geometry unchanged in `assets/motherboard-b-nav.svg` and `assets/motherboard-b-emblem.svg`. The detailed heart uses `#f7e3b8` to `#cda873` to `#a9824f`, with rim `#f0dcb0`; flat/nav/favicon heart is `#cda873`. Red is superseded. Detailed emblem has a calm five-second glow, opacity .72 to .95; reduced motion stays lit at .85 with no animation. Hero emblem is at least 96px. Public headers use the B nav mark plus real text. Pass 41 part 2 setup uses the approved detailed B emblem at 80px, 64px on phones, with the Family Operating System tagline. The expired-trial screen uses the detailed emblem at 96px. Both app logo URLs use ?v=41 to refresh the swapped asset. SVG favicon/micro, ICO, touch/192/512 rasters and OG card derive from the supplied B geometry. Old assets are retained without deletion and are unreferenced by active HTML. Pass 41 part 2 retires the two inline legacy marks on the archived founders page with the same detailed emblem, preserving its scripts.
- Proverbs 31:27 appears verbatim in the universal app ribbon, setup header and lock screen. Faith points to the ribbon. The verse stays present on every main area without a separate footer row.
- Default Board cards, in order: Clock, Calendar, Family Vision, Daily Routines, Responsibilities, Meals, Faith, Family Sync, This Week's Focus, Family Pulse, Messages. Focus defaults to shown through the same read-time display-card merge as Clock. Its four marks continue to derive from saved goals, ledger, events, chores and duties. Clock is display-only, uses device-local time, refreshes at least every thirty seconds, and defaults to shown in display-card preferences. Family Sync is the card's name.
- Subordinate gold circuit traces remain in the app frame; the ribbon border separates navigation from content.

## Motion (DesignCode rules, adopted Dec 3, 2026)

- Entrances stagger 40 to 90 ms apart, blur plus a small rise, about half a second per piece. Never bounce.
- One big moment only: the celebration overlay. Everything else stays quiet (Pulse rings easing to their value is the model).
- Every view gets at most one moving element, and it moves for a reason.
- prefers-reduced-motion is respected: motion off means everything simply appears.

## States

- Empty states distinguish three cases: not set up yet (offer the setup action), a filtered person's empty day, and a genuinely clear configured day (reassuring copy).
- Family Pulse rings with no basis that day show a neutral dash and "No data today," never a false 0% or 100%. Goals with nothing recorded say "No goals recorded."
- Cards filtered by the Show selector say so. Keep household labels only when they clarify a filter or an assignment; do not repeat "Whole family" on ordinary Board cards.

## Historical restraint (Pass 38, card surfaces superseded by Pass 45 round 2)

Cream leads the light board with paper cards, ink titles and readable icons. App card titles share the card surface in both palettes. No category tint bands return. Existing people colors and content art are preserved. Public feature tiles and setup cards use paper surfaces; personal tile colors remain small edge accents. The setup leaf ornament is retired in Pass 41 part 2 under Tré’s Dec 12 direction. It competed with the small flat mark and old tagline; use the detailed B emblem alone. Other static decorative traces stay subordinate. Functional controls prefer words or simple marks; family-authored content and celebrations may retain emoji. Preserve logo, verse and the restrained existing circuit traces. Dark colors remain pinned exactly; shared radius inheritance may affect dark cards, while their explicit Board radii remain intact.

Ketera walkthrough marks, the target-mother test and the real $23 purchase/refund remain open. Pass 39 is a local implementation for parent review, with no Ship Gate or maternal 9.5 claim. The landing uses visibly labeled illustrative panels with a fictional family, a plain header instead of a squeezed fake six-tab strip, real /start/ and /app/ doors, exact canonical positioning sentences, and current Family Sync/email limits. The optional real Board crop is skipped. Request 35 is implemented for the normal tablet Board in Pass 42; historical overflow remains recorded in PASS39-CHANGES.md.

## Code standards (Tré, Dec 5, 2026: applies to ALL code, every pass)

Tré leads this team and walks the code himself; QA audits it. Code is written to be read by them, not just run by a browser.

- Every file opens with a header comment: what the file is, its major parts, and how to run or test it.
- Every module or section carries a header block: what it does, the flow or loop it implements, the invariants it must never break, and where its tests live.
- Every function carries a short purpose comment. Non-obvious parameters, return values, and side effects are named in it.
- Comments explain WHY, in plain language a learner can follow. The code itself shows what.
- Magic numbers (poll intervals, limits, sizes) become named constants, or carry a comment saying why that value.
- No commented-out dead code is left behind. No em dashes in comments or UI copy.
- A clarity-only pass proves behavior is unchanged: strip the comments from before and after and the remaining code must be identical, and the existing verification must still pass.


## Card arrangement (Pass 36)

More > Screen & Settings > Display & idle screen exposes Arrange cards and Reset card order beside the visibility choices. Arrange mode replaces each card heading with a sage grip and 44px earlier/later buttons, uses dashed forest edges, and marks the current insertion destination with a gold outline and a before/after label. Normal card contents are inert until Done. The phone toolbar stays reachable while scrolling, and only grips capture touch gestures, preserving ordinary page scrolling elsewhere.

The household document stores the full sequence in `settings.cardOrder`. Seed defaults and the existing settings merge supply the shipped sequence without migration writes. Hidden and conditional ids retain positions; use-soon list previews have stable per-list ids. Explicit moves and Reset use the existing save and Family Sync paths. DOM order follows saved order on wall, tablet and phone. Default phone geometry remains unchanged; a custom phone order brings auxiliary cards into the same natural single-column grid. Existing cards and actions remain in place; Pass 45 replaces the wide rail and measures against the universal ribbon. Shuffled evening layouts tighten only Family Sync notice margins when the two tallest cards fall in different rows.

`tools/verify/pass36.mjs` exercises real mouse and touch pointers, cancellation, both fallback arrows, inert actions, Done, reload, hide/reshow, Reset, actual mocked Family Sync transport, responsive resize and complete shuffled card containment in light and dark. It captures the requested four light screenshots and numeric geometry.


## Pass 41 part 2: personal colors, board entry and trial gate

The landing section below the hero previews eight real starting person colors: Sage `#5f7f52`, Clay `#c07a4a`, Rose `#b85c7e`, Sky `#5b84ad`, Lavender `#8d76a8`, Honey `#b08d3e`, Eucalyptus `#5d7a72`, Champagne `#c5a46d`. Named native buttons select one person preview, task chip and calendar dot. Hexes are in accessible labels; pressed state, keyboard focus and WCAG luminance-selected black or white chip text make the selection readable. This is a preview only with no storage write. Setup and profile still use actual color inputs, so families can adjust beyond the eight. No whole-theme palette is claimed or implemented. Companion copy covers exactly Light / Dark / Follow device, drag-grip or arrow card arrangement with reset, and family-authored vision and mission. Hero content, CTA and stage bounds remain unchanged.

Route purpose stays explicit: `/` explains the product, `/start/` is the setup front door, and `/app/` is the actual board. Without a local board, app setup step 0 offers Open your family board through the existing code dialog, Start setup through the same advance handler, and quiet example exploration. A saved board still opens directly. The setup header pairs the detailed emblem and wordmark with the preserved Proverbs card in a balanced row, stacked on phones. The board and section screens remain headerless.

The trial gate keeps the approved B emblem, Proverbs verse, local-data safety copy, unlock entry, export, Help and a shared family-code join dialog. Vision occupies space only when present. Both price cards are full accessible links with separate founding and regular destinations, a visible focus ring and no nested controls. Approved Pass 14 constants are read-time fallbacks for missing or empty independent seller overrides. Settings edits both overrides through its existing save path. No seed, migration, license math, unlock digest, PIN or sync transport changes. The shared join handler additionally releases the old gate before rendering; the destination board's existing access check then applies. Start-over is deferred pending a sync-safe replacement flow with explicit export and confirmation, rather than exposing a casual trial reset.

The pending newer glowing circuit-house artwork and home-screen redesign are follow-on work. Use the approved B artwork until those assets arrive; do not trace a guessed replacement. Local checks and screenshots establish behavior and measured bounds only, without deployment or approval claims.

### Pass 41 part 3 palette audit

The person preview remains the exact eight `MEMBER_COLORS` above. Person Sage `#5f7f52` is distinct from Ketera's supporting-text sage `#566f5c`. The landing's older decorative `--gold:#c2a06d` now uses canonical champagne `#c5a46d`, matching app `--gold` and `--trace`. The circuit's center frame inherits this token through CSS; approved inline SVG bytes and logo art stay exact. Its dark ground `#26382d`, cream controls `#f6f3ec`, ink selected labels `#23332b` and paper preview `#fffefa` remain. Brand-node light gold `#f7e3b8` and gold-heart artwork remain the approved logo colors, separate from UI gold. App butter `#f7f0d9` is a pale fill with dark text; it is not a ninth person swatch. Gold stays decorative. Supporting sage text retains the documented readable contrast.


## Pass 42: truthful summaries and one-screen tablet Board

Next Up is the leading section of the existing Calendar card; the owner chore rings lead Responsibilities. They add no display-card ids, required fields or preferences. Clock retains its verse and gains a shared device-local morning/afternoon/evening greeting, without an invented current person. All three refresh-only summaries use the existing thirty-second clock cadence. Fraunces and system sans stay self-hosted/system; no logo change or extra route ships. The archived `wright-board-founders-edition.html` is not an app mirror: this design document contains no app-mirroring requirement, and it remains untouched.

Next Up reads today's saved `date`, `time`, `person`/`people`, and explicitly saved `mins`; connected occurrence fields also supply `location`, `feedName` and `allDay`. Notes never become a location. An explicit positive saved duration alone supports In progress. A timed event without duration says Just started for fifteen minutes after its start, never late or overdue. Otherwise select the next start today and show exact local minutes, or hours/minutes. Untimed events say Any time today; explicit all-day records say All day. With no remaining eligible event, say Nothing else scheduled. There is no travel field, travel estimate, leave instruction, invented end or inferred completion. The Today pill is factual. A compact weekly disclosure preserves the original preview and Open calendar action without increasing wall row heights.

Chores today uses the exact due pairs behind Family Pulse. Unassigned due chores now contribute an Anyone/all completion entry to both the counter and unique household tally; shared chores remain one household record while each participating owner's ring reflects it. Existing schedule semantics, including anytime chores in the daily tally, remain. Every displayed owner retains a name and done/total or neutral dash, with no false percentage for zero assignments. Assigned owners lead; all other visible people remain below. Initial avatars and member ring colors are preserved. Counter buttons open the real Chores tab. Family Pulse still has its three real rings and neutral no-data states.

Summary text uses ink and supporting sage; the NEXT UP eyebrow uses sage-dark `--accent-deep` (6.92:1 on cream, 7.60:1 on paper). No terracotta essential text or new palette token is needed. Large numbers use ink (13.17:1 on paper); dark uses the pinned cream/pine tokens. New summary text is at least 14px, excluding inherited existing labels elsewhere. Small glyphs in sticky headings indicate in-card scrolling without shrinking content. Portrait owner rows keep names beside their rings. Wall owner rows use a 140px scrolling preview so all owners remain reachable without changing the established wall grid fit.

Phases B (V13 Rewards) and C (person page) are deferred. The real Rewards tab, balances, shop and parent approval flow remain unchanged. The six real tabs remain Board, Calendar, Chores, Meals, Rewards and More; no fake Vision/Finances/Faith route is introduced. Request 35 geometry is measured locally in tools/verify/pass42.mjs; physical iPad/Safari and human approval remain untested. No release claim is made.


## Pass 43: Rewards and person day

The existing coins route remains the real Rewards tab. Its exact headline is “Big wins start with little helpers.” Only the large “little helpers.” phrase uses canonical terracotta #b37b52; body copy stays ink/sage. The FAMILY REWARDS label and factual ledger subline lead two-column family banks, with non-pet children first and all other non-pet owners reachable by scrolling. Initial avatars replace photos in these views. Member colors tint bank surfaces behind readable theme ink. Exact balances come from balance(pid), including zero, negative and balances above 100. An original local SVG jar clamps its decorative coin count to COIN_JAR_VISUAL_CAP=100; that number is not a target. Only an existing pinnedReward resolving to DB.rewards produces pinnedProgressHTML and its real cost. Negative progress is visually clamped to zero while its numeric amount stays exact. No household streak is inferred.

The shop retains DB.rewards, actual costs, wireCoins, redeemDialog, append-only ledger, stale confirmation and parent PIN behavior. Parent adjustments remain inside History. Chores today reads choreDueState, extracted from the Pass 42 Board calculation. Its pairs and unique completion-key Map retain the Board and Pulse semantics, including anytime chores. Detail pages separately label Anytime and shared/unassigned work. Separate per-person checklists retain their owner and completion state.

Calendar Day column headers expose a dedicated 44px “View [name]’s day” button. It opens temporary person detail under the Calendar active tab; there is no persisted person field or seventh tab. Back restores the originating Calendar mode, date, cursor, filter, week, viewer, document position, schedule scroll and button focus. A removed member has a safe return screen. The page reads real local time for its greeting/date, exact member balance, due routines and logged steps, the shared chore helper, saved event assignments and cached connected occurrences. Saved events are single-date records with no repeat field, matching Calendar and Board; recurrence exists only in connected feeds and expands through feedOccurrences, proved with an earlier weekly start. Shared records are explicitly labeled. Routines without assignments are not claimed as personal routines. There is no Board/Arrange person entry because no isolated safe person card is present.

At 760 through 1279px, Rewards and person pages use bounded grids above the unchanged floating nav. Banks, shop, history, responsibilities, routines and plans scroll within focusable cards with sticky headings and scroll cues. No body overflow lock is used. Phones retain natural page scrolling and zero horizontal overflow. Board layout, Next Up, counter destinations and Arrange remain Pass 42 behavior and are remeasured with DM Sans.

The supplied cream raster logos have transparent extracted compact and traces candidates, plus bronze alternatives, in /Users/trewright/pass43-work/logo. Gold chroma keying, cream despill and restrained alpha glow remove the cream rectangle. Visual review found insufficient small-size clarity, especially for the trace expansion. B remains the live mark on every surface, including favicons; no brand replacement ships in this pass. Public pages remain unchanged apart from one factual What's New entry.

Verification: tools/verify/pass43.mjs uses fictional records, a fixed local clock, actual viewport measurements, blocked outside browser requests, exact protected-region hashes, font and logo alpha checks, real confirmation and Calendar keyboard/Back controls. Historical normalizers accept only exact SHA-256-pinned Pass 43 regions before the existing full JavaScript token proof; the Pass 33/34 DOM guard exempts no section, requiring the hash-pinned Coins source, exact headline and every historical control and ledger hook in order. No access, payment, sync, storage or role region is exempted.

## Pass 44: premium coin jars and earn animation

Flat SVG jars are replaced by Nano Banana glass jars with champagne rims and gold circuit house-heart etching, presented as an intentional cream paper medallion inside member-color and dark cards. Levels read the real ledger balance against the 100 coin visual cap, which is still not a goal: zero or negative empty, 1 to 33 low, 34 to 79 mid, 80 and above full. Exact text always comes from balance(pid), including above 100 and negative. Assets are local optimized WebP (jars 480x704, hero coin 256x258 with a clean circular transparent cutout), fixed aspect ratio, preloaded once.

Animation triggers only after a real ledger write in addCoins or a reversal, once per entry id, in ephemeral memory with no schema change. An earn drops up to five spinning hero coins into the correct jar rim with soft sparkles, a gentle settle and a balance count that ends on the exact ledger value. If the jar is not on screen, the event waits up to five minutes and plays when Rewards or that person page opens; it never replays on reload. Redeem and take-away lift one coin away calmly. Reduced motion gets the final state instantly. No sound is added, and animation never mutates data. Verification: tools/verify/pass44.mjs earns through a real chore control, captures a deterministic mid-flight frame, and checks boundaries, redeem, negative, reduced motion, dark and overflow. Historical normalizers accept only exact SHA-256-pinned Pass 44 regions.

## Pass 45: full-space app and universal ribbon

Tré’s Dec 13 direction supersedes older references to headerless app areas, desktop rails, desktop page scrolling and separate Board verse/data footers in the historical pass notes above. All normal main areas use measured bounded panels at tablet and wall sizes. Phone pages and Arrange scroll naturally. Rewards uses four compact banks per row on wide screens so eight people are visible at 1920, with shop, chores and history in the same screen; smaller sizes bound the bank grid with in-panel scrolling. Jar assets, earn triggers, ledger truth, approval and PIN behavior remain Pass 44.

The Board reads a nonblank mission first, otherwise the independently saved vision statement, otherwise its invitation. This is a read-time presentation fallback, with no migration or data writes. All new shell CSS avoids relational selectors, color mixing, container queries and dynamic viewport units. Local headless Chromium measurements do not establish physical Vibe, iPad or Safari compatibility.


## Pass 45 round 2: photo-frame appliance and color in cards

Tré and Ketera’s Dec 13 ruling makes tablet/photo-frame behavior primary at every size. The Vibe is the same family appliance scaled up. There is no desktop website mode. Start verification at 1180x820, 834x1112, 1024x768 and 800x1280, then check 1920 and 1280. Main areas fill the screen to the universal bottom ribbon; longer records scroll within their panels. Phones and Arrange retain natural scrolling. Preserve saved card ids/order/hidden preferences and snapped rows rather than introducing unsafe priority spans.

The cream ground remains `#f6f3ec`, with ink `#23332b`, forest `#405947`, supporting sage `#566f5c`, terracotta `#b37b52`, champagne `#c5a46d`, and the eight unchanged member colors. Original pale utility tokens remain sage `#e4ece4`, butter `#f7f0d9`, peach `#fbf1e7` and sky `#edf4f8`. Clearly visible category surfaces replace white cards. Richer blend targets are butter `#f1dfa0`, sage `#d2e1c9`, sky `#c8dfe9`, peach `#edc6ad`, soft gold `#ead6a2`, and terracotta tint `#e6b69e`. Light blends start from paper `#fffefa`; dark blends start from pine `#1e302e` using existing deep butter `#4d421f`, sage `#2b4530`, sky `#263c3b`, peach `#51351f`, rose `#4e2f26`, plus soft gold `#463c24`. Root dark palette tokens remain pinned.

Three levels establish depth: cream/pine app ground, tinted card surface, deeper header band/chips/progress/edge. Clock and Meals use butter; Calendar and Messages sky; Vision, Responsibilities, Sync and Pulse sage; Routines peach; Faith soft gold; Focus terracotta. All main areas carry visible color. People, event assignments, single-owner chores, avatars, counters and banks emphasize member-colored fills rather than thin outlines. People Board uses one member-colored panel per real person. Body and supporting text on tinted panels use theme ink, never decorative gold or low-contrast sage. Numeric contrast must reach 4.5:1 at all intensities and in both themes.

More contains “Color on this screen”: Minimal, Balanced (default), Colorful. CSS `--tint-strength` and `--member-strength` drive safe precomputed sRGB fills, with no new color-mix or relational selector dependency. Preferences use independent device-local keys `motherboard-device-color-v45` and `motherboard-device-board-v45`; neither enters the family DB, schema, sync, export or migrations. The household Light/Dark/Follow device setting remains unchanged.

The compact Family Board / People Board header choice has 44px targets. Family Board retains the existing cards and Arrange behavior. People Board reads the existing due-chore pairs, routines/logged steps, saved/cached plans and exact balances. Eight panels use four columns by two rows on wide/landscape tablet, two columns by four rows on portrait tablet, and scroll within each panel when needed. A name button opens the existing person page; Back restores People Board and keeps Board active. Calendar person entry still restores Calendar. Resizing recalculates panel rows without changing household data.

Family Sync is status-forward, with real household name/member count and the existing setup door. Technical sync detail stays in Settings. Trial, Sabbath and sample notices remain available. Ordinary cards no longer repeat household context. Arrange handles stay exclusive to Arrange. Header scroll glyphs are removed; a soft 18px bottom fade appears only while more content remains, with native scrolling and keyboard entry. Family Pulse’s first visible ring label is “Chores”, reading the unchanged responsibility tally, so the word never clips or collides. Rewards bank rows stretch into their available panel height instead of leaving a bottom void.

Installable basics are manifest-only: existing approved B 192/512 PNGs and SVG, standalone display, `/app/` start, cream background and forest theme. No service worker or offline HTML cache is added. This avoids trapping older Android boards on stale versions; install affordances depend on the browser.

The landing places Proverbs 31:27 directly after the hero. Verse wording stays exact. Rotating household examples in parentheses are styled separately, explicitly described as reflection, aria-hidden, and allocated a fixed-width slot to prevent layout jumps. Reduced motion is static. Self-hosted DM Sans remains the app body, with Fraunces brand and Scripture typography. Georgia stays a fallback only; no Manrope or replacement font is introduced. No photos, weather source, offer or price changes are part of round 2.

Rollback baseline is named Pass 44, `aee75519165e1b1b58a2d12797c2e209640fc3a2`. Local screenshots and browser measurements remain review evidence, with no physical Vibe/iPad/Safari or human approval claim.
