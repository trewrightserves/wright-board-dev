# MotherBoard Pass 8

Rebuilt the root landing page around Design Bible page 1: Concept A circuit-heart home mark, serif wordmark, navigation, photo hero, gold flourish, sky positioning pill, full Proverbs 31:27 in NIV, and both hero actions. Added overlapping tablet, laptop, and phone frames using the supplied board image, a six-column pastel feature grid, founders conversion section, four-point sky strip, and branded footer. Mobile uses two tile columns and a stacked photo hero. No dependencies or build step were added.

Feature descriptions distinguish dedicated features from uses of other cards: Finances references Bills & Debts, household upkeep references shared responsibilities, Learning references growth notes and privileges, and Legacy references long-term family vision. Log In points to /app/, Get Started and Templates to /start/, and help actions to /help/. Pricing links to the founders section.

## Verification and screenshots

Headless Chromium, light mode, checked in this order. These are full-page captures at the specified viewport sizes, so image heights include content below the viewport. Screenshots are outside the working tree to respect the two-file modification boundary.

- 834 × 1112: `/tmp/pass8-834x1112.png`
- 1180 × 820: `/tmp/pass8-1180x820.png`
- 1440 × 1000: `/tmp/pass8-1440x1000.png`
- 390 × 844: `/tmp/pass8-390x844.png`

At each viewport, document scrollWidth equals innerWidth (834, 1180, 1440, 390): zero horizontal overflow. All images loaded and all 12 tiles were present. Both tablet captures and the mobile capture were visually inspected. No new em dashes. Pricing is $23 one time, regular $38, no subscription. Gold and sage are decorative or background fills; text and small icons use charcoal, forest, or bronze.

## Brevo preservation

The entire form block, including FORM_SLOT_START and FORM_SLOT_END comments and original whitespace, is byte-identical to both the pre-edit root index.html and fetched origin main. Verified with Python byte equality assertions on all three blocks. Length: 720 bytes. SHA-256: `51f65d7894bca94362dea7718ca86bf4a2c186215d4aac0834126f6b9c240c03`.

The action URL, EMAIL field, email_address_check honeypot, locale, method, and subscription data attribute are unchanged. The original MotherBoard Founders Waitlist endpoint is preserved. No live subscription was submitted, and the external Brevo list configuration was not independently inspected. Form styling is CSS only.

## Gaps against Bible page 1

Fidelity score: **7.5/10**.

- The supplied family photograph differs from the Bible photograph and has a different crop, especially on portrait tablet.
- Devices display the supplied real board screenshot, rather than the Bible's simplified concept dashboard. The phone crops that same screenshot rather than claiming a distinct phone interface.
- Truthful tile descriptions and the required waitlist section make the page taller than the Bible composition. The sky strip remains below the conversion moment.
- Inline line icons approximate the Bible's icon subjects. The leaf border, book ornament, curved hero edge, and decorative sun rays are not reproduced.
- The mark is an inline circuit-heart-home rendering; its geometry differs slightly from the Bible's small logo.

## Source synchronization and scope

Fetched `main` from the requested HTTPS repository. Root index.html was identical to FETCH_HEAD:index.html before editing (`git diff FETCH_HEAD -- index.html` was empty). Automatic approval review rejected `git checkout -f FETCH_HEAD` because it would discard a pre-existing app/index.html modification and conflict with the no-app-changes boundary. The forced checkout was therefore not performed. The fetched landing content was used as the starting point, and unrelated changes were preserved.

Only index.html and this report were intentionally changed. No commit, deployment, or changes to app/, start/, help/, or design.md.
