# Pass 48 changes, Dec 25 2026

Ketera's approved landing page (published v3) becomes the mothering.app front door.

## Shipped
- Root index.html replaced with her page: hero "Make room for what matters.",
  Proverbs 31:27 with rotating household examples, feature circuit with the
  interactive sample board, family avatar studio, story, devices, founding
  families pricing ($23, the only price on the page), and the #community
  "You speak. We listen." section.
- Her assets moved under assets/landing/ (37 files: page CSS, JS, fonts,
  photos and icons) so nothing collides with existing root assets.
- Trial path wired live: the hero "Start your free trial" and the pricing
  panel call to action link to /start, the existing trial creation flow.
  The preview sign-up dialog and its "private landing-page preview" text
  are removed.
- Head keeps the Pass 47 brand icon set unchanged: favicon.ico, favicon.svg,
  favicon-micro.svg, apple-touch-icon, icon-192/512/maskable and the manifest.

## Untouched
/app, /start, /help, /whats-new, /roadmap, the sync service and Stripe links
are byte-identical to Pass 47; each route was hash-compared after deploy.

## Verification
Production and dev byte-verified: the served root page and every landing
asset match the repository byte for byte. Light-mode screenshots at 1180x820
and 390x844 (top, pricing, community) confirm her page, the $23-only pricing
panel and the community section, with no preview dialog.

## Known limit
At phone widths her stylesheet's late hero override wins over her own mobile
media query, so the hero renders two-column and cramped at 390px. That is
her shipped CSS, left exactly as approved; a fix is a design change for a
later pass, not part of Pass 48.

## Rollback
Pass 47 production commit 826417a2b48b34163524e176fb71d4fcfa405d01.

## Fix, Dec 25 2026: em dashes removed (Tré's direction)
The 4 em dashes in the landing copy were replaced with normal punctuation,
in index.html only; no other wording changed:
- Title: "MotherBoard: Make room for what matters"
- Meta description: "MotherBoard, a connected home for intentional families."
- Story section: "what needs tending, all at a glance"
- Devices section: "screens you already own, no dedicated hardware to buy"
Grep of index.html and assets/landing/ confirms zero em dash characters
remain in the landing files.

## Addition, Dec 25 2026: Helper strip (Tre's direction)

A short advertisement section for the MotherBoard Helper was added to the
landing page between the Community section and the footer: eyebrow
"MOTHERBOARD HELPER", headline "Questions? Meet the MotherBoard Helper.",
one body line, and an "Ask the Helper" text link to /help. Link only; no
Pickaxe embed or script was added to the landing page. A small
.helper-strip padding rule was appended to assets/landing/style.css.
Nothing else changed; the landing still contains zero em dash characters.
