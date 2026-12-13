<!-- MotherBoard design system.
Parts: palette, typography, responsive layout, branding, motion, states and code standards.
Use: apply these rules to app changes; verify Board geometry with tools/verify/pass32.mjs and tools/verify/pass33.mjs.
-->
# MotherBoard design system

The recipe every build and review works from. On Dec 10, 2026, Tre ruled that Ketera's Figma Make draft is the Bible for this light visual pass. It supersedes the former Light and Airy mock target and the earlier light palette. The source is her draft only, with no competitor brand or trade dress adopted. Existing behavior and layout remain the live Founders Edition baseline. If code and this file disagree, this file wins and the code gets fixed.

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

- Board grid (Pass 42, Request 35): at 760px through 1279px, only the normal Board fits one viewport with zero page overflow. Retain four columns at 1000px and wider and two columns below 1000px. Measure the floating nav, footer, and top of the grid; divide the available height into bounded rows with 12px gaps and a 12px footer-to-nav clearance. Portrait gives the first row 1.5 shares and subsequent rows one share. Each card scrolls independently, retains its sticky heading and readable type, exposes a vertical scroll cue, and accepts keyboard focus. No body overflow lock is used. Saved order, hidden cards and conditional cards determine the actual row count; incomplete final rows span the remaining columns so no empty cell lane is left. Board notices/setup and auxiliary cards move into the existing Sync/card grid throughout the tablet lane. The verse/data footer remains present above the floating menu. Arrange intentionally uses natural page scrolling with the existing inert card contents, grips, arrows and Done; Done restores bounded Board geometry. Below 760px, phone page scrolling and natural card heights remain. At 1280px and wider, retain the existing rail, wall tracks, content-driven minimum heights, 14px wall inset, footer above the grid, and evening two-track check-in. Section screens retain their layouts.
- Cards: existing 16px section padding and 12px Board padding, 16px light radius, one subtle shared shadow. Card previews are bounded (about 3 routines or people, 4 events) with a "View all (N)" action.
- App shell (Pass 39): the Board and every section stay headerless, with the existing top gutter. Setup keeps its branded shell and hides all tabs. Six real tabs are Board, Calendar, Chores, Meals, Rewards and More; Rewards uses a star and opens the existing Coins & Rewards view. More retains the real settings, sync, PIN, messages, display, Helper and other doors; Vision stays in More. The duplicate Coins & Rewards entry in More is removed, so Rewards keeps its own active state and has no More back button. This deliberately adapts the sample's seven tabs because the product has no My Day view and needs More.
- Floating navigation: below 1280px, one centered six-column bottom bar has 14px of air plus the safe-area inset, a 640px maximum width, border and soft shadow. At 1280px and wider it becomes the existing 80px left rail, floating 34px from the left, 42px from the top and 28px from the bottom. Every tab is at least 44px in both dimensions. Data-tab selectors own icon artwork. The existing Board menu measurement includes the bottom gap; other sections, Arrange and toasts reserve the same named shell dimensions. The 1180-1279px lane uses the tablet grid without rail offsets. Wider wall grids and pinned dark tokens remain. Pass 42 bounds only the normal tablet Board; section screens and Arrange retain natural scrolling.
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
- Proverbs 31:27 appears on the Clock card under its full date, in the setup header, the Faith card, the lock screen, and the Board foot. It is part of the design, not decoration to be pruned.
- Default Board cards, in order: Clock, Calendar, Family Vision, Daily Routines, Responsibilities, Meals, Faith, Family Sync, This Week's Focus, Family Pulse, Messages. Focus defaults to shown through the same read-time display-card merge as Clock. Its four marks continue to derive from saved goals, ledger, events, chores and duties. Clock is display-only, uses device-local time, refreshes at least every thirty seconds, and defaults to shown in display-card preferences. Family Sync is the card's name.
- Gold circuit-trace divider under the header and above the footer.

## Motion (DesignCode rules, adopted Dec 3, 2026)

- Entrances stagger 40 to 90 ms apart, blur plus a small rise, about half a second per piece. Never bounce.
- One big moment only: the celebration overlay. Everything else stays quiet (Pulse rings easing to their value is the model).
- Every view gets at most one moving element, and it moves for a reason.
- prefers-reduced-motion is respected: motion off means everything simply appears.

## States

- Empty states distinguish three cases: not set up yet (offer the setup action), a filtered person's empty day, and a genuinely clear configured day (reassuring copy).
- Family Pulse rings with no basis that day show a neutral dash and "No data today," never a false 0% or 100%. Goals with nothing recorded say "No goals recorded."
- Cards filtered by the Show selector say so; household cards label themselves "Whole family."

## Restraint (Pass 38)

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

The household document stores the full sequence in `settings.cardOrder`. Seed defaults and the existing settings merge supply the shipped sequence without migration writes. Hidden and conditional ids retain positions; use-soon list previews have stable per-list ids. Explicit moves and Reset use the existing save and Family Sync paths. DOM order follows saved order on wall, tablet and phone. Default phone geometry remains unchanged; a custom phone order brings auxiliary cards into the same natural single-column grid. Existing cards, actions, the wide rail and the minimum-fill measurements remain in place. Shuffled evening layouts tighten only Family Sync notice margins when the two tallest cards fall in different rows.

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
