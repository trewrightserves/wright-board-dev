<!-- MotherBoard Pass 24 change record.
Major parts: per-file changes, verification results, and a design.md self-score.
Review: serve the repository root locally and open /whats-new/ and /roadmap/.
QA: compare the five-file commit with its parent and review the checks below.
-->
# Pass 24: What's New and Roadmap pages

## Per-file changes

- `whats-new/index.html`: Added the public What's New page with the supplied introduction and five entries under December 2026. Reused Help's metadata pattern, pinned light tokens, brand lockup with its fourteen-rem cap, board action, and both gold circuit dividers. The verse uses a parenthesized attribution. The footer links to Roadmap and Help.
- `roadmap/index.html`: Added the public Roadmap page with the supplied introduction, four entries under In the works, and three under Being explored. It shares the same public page treatment and links to What's New and Help. No calendar dates, month or year names, ETAs, prices, or subscription copy were added.
- `index.html`: Added only the What's New and Roadmap anchors beside the existing Help footer link, using the existing styling.
- `help/index.html`: Added only the What's New and Roadmap anchors alongside the existing Open your board footer link.
- `PASS24-CHANGES.md`: Recorded this pass, verification, and the design review.

## Verification

- Starting HEAD was `39c734e`, with a clean tracked tree. Pre-existing untracked items under `tools/verify/` were left alone.
- Fixed-string grep of both new pages for the literal em dash and both forbidden dash entities returned zero hits. Case-insensitive fixed-string grep for `$`, `price`, and `subscription` also returned zero hits.
- Compared rendered introductions, section headings, all twelve entry titles and paragraphs, footer notes, and link destinations with the supplied copy. Confirmed Roadmap has only its seven specified entries and no month or year names or ETA language.
- Headless Chrome passed 20 route, viewport, and device-theme checks: both new routes at 834x1112, 1180x820, 1440x1000, 390x844, and 320x700, each with light and dark device preferences. Both routes remained light with Warm White backgrounds, 16px body type, charcoal paragraphs and notes, and forest headings.
- Verified loaded lockup images and natural proportions, the fourteen-rem width cap, metadata, canonical URLs, two circuit dividers per page, no Helper or contents navigation, and 44px minimum link targets. Local footer destinations across all four public pages returned HTTP 200. No new-page JavaScript errors occurred.
- No horizontal overflow occurred at any tested size. Injected long unbroken words and URLs into the new pages' header, content, and footer text also wrapped without widening either page. `overflow-wrap: anywhere` and `min-width: 0` protect flexible text slots. Reviewed tablet and phone screenshots of both routes.
- Source checks confirmed the Help palette tokens, logo style, and divider SVG artwork match the template. Removing only the two added anchors from each existing page recovers its HEAD source byte for byte.
- Grepped `SYNC_API` in `app/index.html`: its declaration remains `https://sync.mothering.app`. The complete app source is byte-identical to HEAD, and `git diff HEAD -- app/index.html` is empty. No sync code or other forbidden files changed.
- `git diff --check` passed. Only the five requested paths were staged for the local commit. No push was performed.

## Self-score

10/10 against the applicable design.md rules: the pages preserve the public brand, verse, pinned light palette, and circuit traces; keep decoration out of text colors; use Georgia headings and readable 16px body copy; and remain usable on tablet and phone. Header and section comments explain structure, invariants, and checks. Shared target and supporting type sizes use named CSS properties. The supplied scope and copy are preserved, and source, browser, wrapping, and footer checks passed.
