# MotherBoard Pass 10

Updated only root `index.html` and this report. No commit or deployment. Existing unrelated working-tree changes were preserved. Single static HTML page; no dependencies, JavaScript, or new image files added.

## Changes

- Nav and footer now load the production `assets/logo-a.svg`, replacing both inline approximations. Existing family photo and board image remain wired.
- Added a fine sage vine at the hero's left edge, an open-book ornament above Proverbs, a shallow SVG wave at the hero boundary, and soft gold rays over the photograph's upper corner. All ornaments are decorative, hidden from assistive technology, and ignore pointer input.
- Redrew all twelve feature icons with a shared 40-unit viewBox, 1.6-unit stroke, rounded caps and joins: eye, calendar, sun/checklist, people, cloche, coins, book, cross, linked nodes, house, heart/pulse, and tree.
- Enlarged and weighted the serif headline, repositioned the gold underline, tightened tablet verse/action spacing, refined pills, and added small rays beside the feature heading. Tablet retains six columns; phone retains two.
- Added a small botanical divider to the waitlist card and a soft sky strip gradient. Replaced the strip's four font symbols with consistent SVG device, family, adjustment, and growth illustrations. The form remains in its original section and DOM order; surrounding presentation changes are CSS and ornament markup outside the protected block.
- Text and feature/strip icons use charcoal. Interactive links, controls, and focus treatments use bronze. Sage and gold are decorative. Full Proverbs 31:27 wording and NIV attribution remain. No em dashes occur in the HTML.

## Light-mode screenshots and validation

Final local headless Chrome sweep, with GPU disabled and the Chrome sandbox retained:

- [834 × 1112 full page](/tmp/pass10-834x1112.png)
- [1180 × 820 full page](/tmp/pass10-1180x820.png)
- [1440 × 1000 full page](/tmp/pass10-1440x1000.png)
- [390 × 844 full page](/tmp/pass10-390x844.png)

Screenshots are outside the repository to honor the two-file boundary. Both requested tablet captures and the phone composition were visually inspected. At widths 834, 1180, 1440, and 390, document scrollWidth equals viewport width: zero horizontal overflow. All images load and all twelve feature tiles exist. `git diff --check` passes. No live waitlist submission was made.

## Brevo form verification

The complete protected block, including six leading spaces before `FORM_SLOT_START`, both marker comments, internal whitespace, and all form markup, is byte-identical to the pre-Pass-10 working-tree block. Its digest also equals the recorded Pass 8 digest.

- Length: **720 bytes**
- SHA-256: **`51f65d7894bca94362dea7718ca86bf4a2c186215d4aac0834126f6b9c240c03`**

The action, method, EMAIL field, honeypot, locale, subscription attribute, and button markup are unchanged. This is a byte-preservation check, not an external Brevo configuration audit.

## Fidelity and exact remaining gaps

**8.8/10 against Bible page 1. The owner's 9.5/10 bar is not yet met.** This is a visual judgment, not an independent review score. The requested ornament and icon gaps are addressed; the following differences remain:

1. The retained family photo is a different scene with different subjects, lighting, and crop. The reference's photo fills the right hero more densely and blends more naturally into its left copy area.
2. The retained real dashboard contains much more detail than the reference concept UI. Device frames, viewing angles, and screen content differ; the phone still crops the shared board image.
3. Feature descriptions and the required waitlist make the composition taller. The reference has shorter tiles and places its sky strip directly beneath them; this page retains the waitlist before that strip.
4. Georgia's letterforms and the heavier headline do not exactly match the reference serif. Tablet headline, verse, device overlap, and section heights are closer, but their proportions are not identical.
5. The new vine, wave, book, and rays are restrained vector interpretations. The reference has a fuller organic leaf border, a different wave contour, and brighter rays near the devices. The production Concept A mark also intentionally differs from the reference's thin gold house.
6. Feature subjects follow this job's explicit brief. Eye, cloche, linked nodes, pulse heart, and tree differ from the target's bullseye, cutlery, heart, sprout, and mountain/flag. The shared stroke style is consistent, but these are not traced reference glyphs.
