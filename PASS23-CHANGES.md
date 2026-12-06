# Pass 23: new Gemini logo renders

## Per-file changes

- `index.html`: Replaced both `assets/logo-page.svg` references in the navigation and footer brand links with `assets/logo-lockup-light.jpg`. Removed the adjacent HTML `MotherBoard` wordmark from each link because it is included in the render. The full-image alt text is `MotherBoard, Family Operating System`. A named ten-rem width cap and automatic height preserve the tall image proportions. The hero heading and all surrounding marketing copy remain unchanged.
- `start/index.html`: Replaced the inline header mark with `/assets/logo-lockup-light.jpg`, centered with a named fourteen-rem width cap and automatic height. No text was duplicated by the render here, so the setup heading, supporting copy, and verse remain unchanged.
- `help/index.html`: Replaced the inline header mark and HTML `MotherBoard` wordmark with `/assets/logo-lockup-light.jpg` inside the existing h1. Kept the manual label and verse. A named fourteen-rem width cap and automatic height preserve the render proportions.
- `app/index.html`: Replaced the header SVG image reference with two JPG images, retaining the adjacent product name, subtitle, and existing responsive mark slots: 54 pixels on desktop, 46 on tablet, and 44 on phone. Empty image alt text preserves the existing decorative treatment beside the readable product name. No scripts changed.
- `assets/logo-lockup-light.jpg`, `assets/logo-icon-light.jpg`, `assets/logo-icon-dark.jpg`: Added the three supplied renders unchanged. No SVG assets were deleted or edited.
- `PASS23-CHANGES.md`: Recorded this pass and its verification.

## Header theme swap

The light image is visible by default. CSS keyed on `[data-theme="dark"]` hides it and displays the dark image. The existing appearance code continues to resolve Follow device to light or dark, so the mark follows that resolved theme without new JavaScript. `object-fit: contain` preserves the wider dark crop inside the existing square header slot.

## Verification

- Headless Chrome checked all four routes at 834x1112, 1180x820, and 390x844, with 21 route/theme checks passing. Public routes remained light under a dark device preference. The app passed explicit Light and Dark checks plus Follow device under both device preferences.
- Verified image loading, full lockup alt text, natural proportions, one visible app header mark, unchanged responsive mark heights, no horizontal overflow, and no page errors. Inspected phone screenshots of public routes and tablet screenshots of both app themes.
- Compared every script block byte for byte with HEAD, including `SYNC_API` and all sync code. Confirmed existing styles are byte-identical before the added logo-only rules, links and favicon declarations are unchanged, and visible copy differs only by the three duplicated wordmarks described above.
- `git diff --check` passed. The commit contains only the four page files, the three supplied JPGs, and this record. Existing untracked verification artifacts remain outside the commit. No push was performed.

## Self-score

10/10: The requested logo swaps are complete, unique content is preserved, and the theme and scope checks passed.
