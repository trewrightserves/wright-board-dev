# MotherBoard design system

The recipe every build and review works from. Source of record: Ketera's concept sheets (Dec 1-2, 2026) and the live Founders Edition build. If code and this file disagree, this file wins and the code gets fixed.

## Palette (pinned)

- Warm White #FDFBF7 (page background, light)
- Sky Blue #DCECF5 (card header band, quiet surfaces)
- Butter Yellow #FBE8A8 (warm highlights, trial pill)
- Soft Peach #F5D8C7 (soft accents)
- Champagne Gold #C5A46D (logo nodes, decorative fills and fine lines)
- Muted Sage #98B08C (decorative detail: traces, borders and fills)
- Deep Forest #46583F (headings, wordmark, action accent)
- Warm Charcoal #242923 (pinned text neutral: body copy, notes and lists)
- Interactive Gold / Bronze #8F6D32 (light-mode gold controls and focus indicators)

### Hard text-color rule

Champagne Gold #C5A46D and muted sage are decoration, traces, borders and fills only. Never use either for text or small icons. Readable light-mode labels use Deep Forest #46583F or Warm Charcoal #242923; long-form body copy, notes and lists use Warm Charcoal. Gold-colored interactive elements in light mode use Bronze #8F6D32; decorative gold stays #C5A46D. Verse words use readable ink; their traces stay gold. Dark text uses cream ink; dark primary labels use #1D2B16, never white.

Accent rule: sage is the detail accent, forest is the action accent. Primary buttons use the deep forest fill in light mode so white text clears contrast. Nothing else gets a new color without a design note.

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

Dark action text: #1D2B16; trial pill text: #241A02. Dark warning surfaces (tags, paused states, sample and trial banners): #4A3A10, text #FFD970, border #8A6D1F where present. Sabbath banner: #4D421F to #463A1A, text #F3DF9E. The active tab badge uses `--ink`. Shared logo and chart colors retain their existing values in both modes. Success uses teal #76B9A4, separated from the pale green #C4E0AA primary fill; completed controls also carry a check mark. Dark `--text` is cream #F4EFDC; light `--text` is charcoal #242923. `--interactive-gold` is #8F6D32 in light and cream #F4EFDC in dark. `--accent2` uses readable forest/cream ink; gold remains a decorative trace token.

## Type

- Display and headings: Georgia, serif. Body: system sans.
- Body text 16px. Useful supporting copy about 14px; tiny uppercase labels are for nonessential labels only.
- Card titles are real h2 headings, one size across all eight Board cards.
- No em dashes in user-facing copy.

## Layout

- Board grid (Pass 7, Bible page 2): 4 columns x 2 rows at 1000px and up, 2 columns on portrait tablet, single column on phone. TABLET IS THE PRIMARY SURFACE: verify 834x1112 and 1180x820 first, desktop second, phone as the fold-down. Tracks are minmax(0,1fr); cards size to their content (align-items:start), never stretch to the tallest neighbor.
- Cards: 16px padding, 18px radius, one subtle shared shadow. Card previews are bounded (about 3 routines or people, 4 events) with a "View all (N)" action.
- Phone header: compact brand row, Show viewer row, one Device menu for trial, sync, PIN, Privacy, and Display. The header scrolls away on phones. Tabs are 44px minimum, five predictable columns.
- Every interactive target is at least 44 by 44px. No sideways scrolling at any width: long words and URLs wrap (overflow-wrap:anywhere), flexible text slots carry min-width:0.

## Brand marks

- Logo is Concept A, Circuit Heart Home (logo of record, chosen Dec 4, 2026): sage house, gold circuit traces with exactly four nodes, converging on a solid gold heart. Lockup line: FAMILY OPERATING SYSTEM. Production file: assets/logo-a.svg. Header and lock screen.
- Proverbs 31:27 appears in the header (wide screens), the Faith card, the lock screen, and the Board foot. It is part of the design, not decoration to be pruned.
- The eight Board cards, in order: Family Vision, Daily Routines, Responsibilities, Meals, Calendar, Faith, Family Sync, Family Pulse. Family Sync is the card's name.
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

Warm White leads the light board. Pastels belong in quiet header tints, pills and small panels, never equally prominent stacks of large fields. Menus and vision tiles use neutral surfaces; personal tile colors remain small edge accents. Leaf ornament is faint, static and subordinate. Functional controls prefer words or simple marks; family-authored content and celebrations may retain emoji. Preserve logo, verse and circuit traces.

## Code standards (Tré, Dec 5, 2026: applies to ALL code, every pass)

Tré leads this team and walks the code himself; QA audits it. Code is written to be read by them, not just run by a browser.

- Every file opens with a header comment: what the file is, its major parts, and how to run or test it.
- Every module or section carries a header block: what it does, the flow or loop it implements, the invariants it must never break, and where its tests live.
- Every function carries a short purpose comment. Non-obvious parameters, return values, and side effects are named in it.
- Comments explain WHY, in plain language a learner can follow. The code itself shows what.
- Magic numbers (poll intervals, limits, sizes) become named constants, or carry a comment saying why that value.
- No commented-out dead code is left behind. No em dashes in comments or UI copy.
- A clarity-only pass proves behavior is unchanged: strip the comments from before and after and the remaining code must be identical, and the existing verification must still pass.
