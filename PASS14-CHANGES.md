# Pass 14: Live Stripe payment links

## Changes
- Added built-in founding $23 and regular $38 Stripe URLs beside the license seed.
- Added the empty paymentLinkRegular seed field.
- Each unlock-screen Pay button now renders independently using its own link. The existing disabled fallback is unchanged when both links are empty.
- Settings has separate founding and regular seller fields. The existing save handler saves both trimmed values and retains "Payment link saved." The preview still uses the founding link.

## Load-fill rule
After board parsing/migration and the existing startup save, empty license.paymentLink and license.paymentLinkRegular values receive their respective built-in defaults in memory. Non-empty seller values are preserved independently. The fill adds no save, dirty flag, or sync push; ordinary later saves can persist the defaults. The existing startup save and sync subsystem are unchanged.

## Verification
Used tools/verify/verify.mjs as the basis of a temporary headless Chrome runner against the local app, with a dedicated profile, cleared localStorage between scenarios, and seeded sample-board state. The tracked harness was unchanged. Chrome ran headless with GPU disabled and browser sandbox enabled.

- Expired trial, empty founding field, missing regular field: both Pay buttons visible.
- Founding href: https://buy.stripe.com/7sY14mbt92w79AIdKZg7e03
- Regular href: https://buy.stripe.com/9B64gy40H7QrbIQ5etg7e04
- Settings: both fields prefilled with those exact URLs.
- Saving edited values: both persisted, with the original confirmation.
- Existing-board simulation: custom https://example.com/seller founding URL survived reload; absent regular URL received its default.
- Zero browser console errors or uncaught page errors in the payment verification scenarios.
- No horizontal overflow at 834px on the board, unlock screen, or Settings.
- Visually inspected both screenshots.
- git diff --check passed; no em dashes added.

An automated normalized byte comparison against 93aad1b passed: all bytes outside the exact authorized default declarations, license seed field, load-fill lines, pay area, Settings payment fields, and save handler are identical. Trial math, unlock code digests, sync code paths, wizard, and all markup outside the named areas are byte-identical.

Screenshots:
- ~/mb-pass14-shots/unlock.png
- ~/mb-pass14-shots/settings.png

## Functional score
10/10 for the requested functional wiring: exact distinct defaults, independent buttons, editable persisted fields, and preserved custom links. Verification did not purchase anything or exercise Stripe checkout; the live-link verification supplied in the brief is the checkout evidence.

Only app/index.html and this report are included in the local main commit. No push or deployment was performed.
