<!-- MotherBoard design system.
Parts: palette, typography, responsive layout, branding, motion, states and code standards.
Use: apply these rules to app changes; verify Board geometry with tools/verify/pass32.mjs and tools/verify/pass33.mjs.
-->
# MotherBoard design system

The recipe every build and review works from. Source of record: Ketera's concept sheets (Dec 1-2, 2026) and the live Founders Edition build. Pass 29 updates the app wall board to the headerless neutral direction requested by Tré and Ketera on Dec 7, 2026. If code and this file disagree, this file wins and the code gets fixed.

## Palette (pinned)

- Warm White #FDFBF7 (page background, light)
- Sky Blue #DCECF5 (legacy artwork and public-page decoration)
- Butter Yellow #FBE8A8 (legacy artwork and content highlights)
- Soft Peach #F5D8C7 (legacy artwork)
- Champagne Gold #C5A46D (logo nodes, decorative fills and fine lines)
- Muted Sage #98B08C (decorative detail: traces, borders and fills)
- Deep Forest #46583F (headings, wordmark, action accent)
- Warm Charcoal #242923 (pinned text neutral: body copy, notes and lists)
- Interactive Gold / Bronze #8F6D32 (light-mode gold controls and focus indicators)

### Hard text-color rule

Champagne Gold #C5A46D and muted sage are decoration, traces, borders and fills only. Never use either for text or small icons. Readable light-mode labels use Deep Forest #46583F or Warm Charcoal #242923; long-form body copy, notes and lists use Warm Charcoal. Gold-colored interactive elements in light mode use Bronze #8F6D32; decorative gold stays #C5A46D. Verse words use readable ink; their traces stay gold. Dark text uses cream ink; dark primary labels use #1D2B16, never white.

App accent rule: warm white cards use charcoal titles and forest or charcoal icons. Forest is the action accent. Category header bands share the card surface. Color identifies people through their existing avatars, dots, and event markers. Champagne remains in circuit traces, action glow, and the logo. Existing content photography and routine step icons keep their colors. Primary buttons use the deep forest fill in light mode so white text clears contrast. Nothing else gets a new color without a design note.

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

Dark action text: #1D2B16; the trial pill shares the neutral card surface and cream text. Dark warning surfaces (tags, paused states, sample and trial banners): #4A3A10, text #FFD970, border #8A6D1F where present. Sabbath banner: #4D421F to #463A1A, text #F3DF9E. The active tab badge uses `--ink`. Shared logo and chart colors retain their existing values in both modes. Success uses teal #76B9A4, separated from the pale green #C4E0AA primary fill; completed controls also carry a check mark. Dark `--text` is cream #F4EFDC; light `--text` is charcoal #242923. `--interactive-gold` is #8F6D32 in light and cream #F4EFDC in dark. `--accent2` uses readable forest/cream ink; gold remains a decorative trace token.

## Type

- Display and headings: Georgia, serif. Body: system sans.
- Body text 16px. Useful supporting copy about 14px; tiny uppercase labels are for nonessential labels only.
- Card titles are real h2 headings, one size across all Board cards.
- No em dashes in user-facing copy.

## Layout

- Board grid (Pass 33, built on Pass 32): retain four columns on landscape tablet, two on portrait tablet, one on phone, and the existing auto-fit wall grid. Pass 34 uses a 260px wall track basis after reserving the rail lane, retaining six columns at 1920px and eight at 2560px. At 760px and wider, cards stretch equally within each row. Wall rows share spare height evenly to the viewport bottom with a 14px final inset. Wide Boards place the preserved verse/data footer above the grid. Below 1180px, reserve the actual bottom menu and retain the Pass 33 footer flow. At 1000px and wider, tighten Board padding to 12px, keep actions at least 44px, use existing 14px secondary type, and cap the already bounded goal preview at two complete goals. Our Goals retains every goal. At 1920px and wider, the default evening check-in gains a two-track card and a 224px auto-fit basis under the rail; content-sized rows share spare height so every feeling action remains readable. Move existing auxiliary cards into the grid, notices and setup into Family Sync, and the extra compose action into Messages. The verse and data note share a compact footer. On phone and portrait tablet, those existing nodes return to their natural flow. Content remains the minimum: long data and expanded details grow the page instead of clipping. The complete default landscape tablet still scrolls; record the measured overflow in each pass. Section screens and setup retain their layouts.
- Cards: 16px padding, 18px radius, one subtle shared shadow. Card previews are bounded (about 3 routines or people, 4 events) with a "View all (N)" action.
- App shell: the Board and every section are headerless, with a standard top gutter. More contains Show, trial status, Family Sync, PIN lock, Privacy mode, Display, and Sound alerts. Setup retains its existing branded header. Below 1180px, tabs retain the five-column bottom bar and existing geometry. At 1180px and wider, the same five buttons form an 80px left icon rail with labels underneath and 72px minimum targets. The rail and every section sit inside the shared gold circuit frame. The content lane starts at 128px, uses the remaining width, and reserves no bottom menu height. Frame traces stay within the side lanes, clear of icons and labels. Active pills retain the saved palette, including during hover. Setup keeps its own shell. Pass 28 glow remains.
- Every interactive target is at least 44 by 44px. No sideways scrolling at any width: long words and URLs wrap (overflow-wrap:anywhere), flexible text slots carry min-width:0.

## Brand marks

- Logo is Concept A, Circuit Heart Home (logo of record, chosen Dec 4, 2026): sage house, gold circuit traces with exactly four nodes, converging on a solid gold heart. Lockup line: FAMILY OPERATING SYSTEM. Production file: assets/logo-a.svg. Header and lock screen.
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

## Restraint (Pass 6)

Warm White leads the light board. App card titles share the warm white surface in light mode and the pinned pine-slate card surface with cream type in dark mode. No category tint bands remain. Existing people colors and content art are preserved. Menus and vision tiles use neutral surfaces; personal tile colors remain small edge accents. Leaf ornament is faint, static and subordinate. Functional controls prefer words or simple marks; family-authored content and celebrations may retain emoji. Preserve logo, verse and circuit traces.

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
