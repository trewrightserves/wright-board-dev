<!-- Pass 21 handoff. Records file changes, exact metadata, hygiene findings, and verification.
Read with assets/pass21/verification.json. Repeat the local checks with tools/verify/pass21.mjs.
Keep this report aligned with the committed files and distinguish local checks from live checks. -->
# Pass 21: Technical SEO layer

Implemented on main from 5452b78. The four public page bodies, styles, and executable scripts are unchanged. All page edits are inside the head. No dependencies were added. The preview image is a separate sharing asset.

## Changes by file

| File | Change |
| --- | --- |
| `index.html` | Updated title and description, removed stale waitlist metadata, and added a self-canonical, Open Graph fields, Twitter large-image card fields, and JSON-LD. |
| `start/index.html` | Updated title and description; added a self-canonical and complete sharing metadata. |
| `app/index.html` | Head-only title, description, canonical, and sharing metadata. |
| `help/index.html` | Updated title; added description, self-canonical, and sharing metadata. |
| `sitemap.xml` | Valid XML containing exactly the four public canonical URLs. No fabricated modification dates. |
| `robots.txt` | Allows all crawlers and points to the absolute sitemap URL. |
| `llms.txt` | Public summary of the product, audience, home and homeschool use, features, browser access, family code, trial, prices, and four public pages. |
| `assets/og-card.html` | Editable 1200 by 630 preview source with the existing page-tier Concept A logo, product name, and exact requested tagline. |
| `assets/og-card.png` | Locally rendered 1200 by 630 PNG using Warm White #FDFBF7 and Deep Forest #46583F text. Logo colors remain those of the existing asset. |
| `tools/verify/pass21.mjs` | Repeatable local checks for source preservation, discovery files, metadata, XML, JSON-LD, headings, links, preview export, and baseline screenshots. Uses the existing installed browser tooling. |
| `assets/pass21/verification.json` | Verification evidence, source checks, page metadata and hygiene findings, and hashes for 12 matching full-page screenshot pairs. Its opening comment field documents the JSON artifact. |
| `PASS21-CHANGES.md` | This handoff, exact copy, findings, limits, and self-score. |

New text files include opening comments. The binary PNG is documented by its commented HTML source. The sync service, demo seed, application behavior, design system, and unrelated existing verification artifacts were untouched.

## Exact metadata

Each page's Open Graph and Twitter titles and descriptions exactly reuse its title and description below. All four use `og:type=website`, `twitter:card=summary_large_image`, and the absolute image URL `https://mothering.app/assets/og-card.png`. Each canonical, `og:url`, and `twitter:url` uses its own URL below. Image metadata includes PNG type, 1200 by 630 dimensions, and descriptive preview alt text.

### Landing: https://mothering.app/

Title: `MotherBoard | Family Command Center for Intentional Families`

Description: `Organize your household with MotherBoard: a browser-based family command center for vision, calendars, routines, chores, and meals. No subscription.`

### Start: https://mothering.app/start/

Title: `Start Your Family Command Center | MotherBoard`

Description: `Set up your family command center in about five minutes. Add your people, share a three-word family code, and start a free 5-day trial. No card needed.`

### App: https://mothering.app/app/

Title: `Family Organizer for Home and Homeschool | MotherBoard`

Description: `Bring family plans, routines, chores, and meals together in MotherBoard. Open your household board in a browser, with no app download or account.`

### Help: https://mothering.app/help/

Title: `Family Organizer Help and Setup Guide | MotherBoard`

Description: `Learn how to organize your household with MotherBoard. Get help with family setup, calendars, routines, chores, meals, screen sync, and one-time unlocking.`

Shared image alt text: `MotherBoard. A Connected Home for Intentional Families. Circuit Heart Home logo on Warm White.`

## Structured data

The landing page has one JSON-LD graph containing a WebApplication named MotherBoard and an Organization named One Cube Up, linked as publisher. Both use the public site URL. The application category is LifestyleApplication and the operating system is Web. Two named USD offers describe the published one-time founding unlock at $23 and regular unlock at $38, with no subscription. These match the rendered landing and start page prices. No ratings, reviews, audience counts, availability claims, or offer deadlines were added.

## Heading and image hygiene

H1 fixes: none. Alt fixes: none. No body markup was changed.

The rendered public pages each have exactly one H1:

- Landing: `MotherBoard`
- Start: `Let's set up your family.`
- App, fresh setup: `A little setup. A home that works together.`
- Help: `MotherBoard`

Visible heading order passes without skipped levels in these four public entry views. The app generates its H1 when it renders; counting literal H1 tags in its script templates would misrepresent the rendered page. Existing inner app views remain outside this head-only pass.

The landing hero photo already has meaningful alt text: `A mother and her children gathered around a laptop`. The three device screenshot children have empty alt because they are presented as one named image group: `MotherBoard on a tablet, laptop, and phone`. Repeating alt on its children would duplicate that description. The landing logos sit beside the visible MotherBoard name. The app logo sits beside its product name, and the hidden display wallpaper is decorative. Those empty alt values remain appropriate. The start and help pages have no raster content images needing alt fixes; their decorative marks use existing accessible treatment. The new preview source logo has alt `Circuit Heart Home logo`.

## Crawl and link checks

No noindex directive was found in tracked site HTML, scripts, XML, or text files. No crawler restriction was added. The report and verification script mention the check by name; those mentions are not indexing directives.

Existing links are clean and consistent after resolving root-relative and absolute URLs to the same public origin. Landing links to start, app, and help; start links to app and help; app links to help; help links back to app. All public-page destinations return 200 locally, and every existing local fragment target resolves. Existing absolute links already use HTTPS and trailing slashes, matching the canonicals. No links were changed and no navigation was added.

## Verification

Serve the repository root and run:

```sh
python3 -m http.server 8121 --bind 127.0.0.1
node tools/verify/pass21.mjs
```

All checks passed. Evidence: [verification.json](assets/pass21/verification.json).

- Read back `sitemap.xml`, `robots.txt`, and `llms.txt`; each served response matches its on-disk content and returns 200.
- Parsed the sitemap as XML, checked its namespace, and confirmed exactly the four requested URLs.
- Read llms.txt alongside the public feature, trial, and pricing copy; all four public links and required details are present.
- Inspected the original served landing head for title, description, canonical, sharing tags, and JSON-LD. Repeated metadata checks on all four original page responses.
- Parsed the landing JSON-LD as JSON and checked application, organization, and both USD prices.
- Compared all four page bodies, all CSS blocks, and all executable scripts against 5452b78: identical.
- Compared full-page baseline and current screenshots for all four public routes at 834x1112, 1180x820, and 390x844: all 12 pairs byte-identical.
- Checked one rendered H1, visible heading order, image alt attributes, public link status, and fragment targets. Manually reviewed the reasons for each empty alt.
- Rendered and visually inspected the preview PNG; exact dimensions, palette, logo source, tagline, and content bounds pass.
- Zero browser page errors. External requests were blocked during page comparisons; no production data was read or written.
- Checked changed and new text for em dashes and ran `git diff --check`: clean.

The local browser needed the runtime's narrow approval to launch headlessly. It closed after verification. The task-created local server was stopped after the final checks.

## Limits and self-score

Self-score: **9/10**. The requested technical layer is complete and local verification passes with exact visual preservation. Live crawler access and social preview caching remain unverified until the commit is pushed. Search indexing and AI search inclusion depend on the receiving services and cannot be proven locally. The app's page content remains browser-rendered, as required by the head-only scope.

Commit locally on main with `Pass 21: technical SEO layer`. No push or deployment was performed. Live URL verification remains with the publishing handoff.
