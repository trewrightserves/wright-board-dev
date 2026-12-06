<!-- MotherBoard Pass 26 change record.
Major parts: per-file changes, capture and annotation QA, production isolation proof, mirror verification, and self-score.
Review: serve the repo locally and run node tools/verify/pass26.mjs against a localhost or 127.0.0.1 URL.
QA: /tmp/pass26-test.mjs and /tmp/pass26-annotation-test.mjs perform intercepted dev-host integration tests; images and results stay in /tmp/pass26-shots/.
Invariants: exact dev hostname only, no real test submissions, no production configuration changes, and no push or deployment.
-->
# Pass 26: add dev-only feedback widget

<!-- Per-file record.
Flow: identify each shipped addition and the six narrow include changes.
Invariants: no unrelated files or pre-existing verify leftovers enter the commit.
Tests: byte comparisons and the staged path review below.
-->
## Per-file changes

- `assets/dev-feedback.js`: Added the exact-host gate, an isolated shadow-DOM Feedback button with an inline SVG pencil, injected brand styles, native review dialog, real screenshot preview, the exact note placeholder, Submit, and Cancel. The button measures visible fixed `nav.tabs` height, adds a named 16px gap, and uses a named 16px fallback when there is no bottom navigation. A resize observer and window resize listener keep that clearance current. Dark styles follow `data-theme`; forest on warm white measures 7.45:1 contrast, and cream on the dark surface measures 12.01:1. Bronze is used for borders, with no gold or sage text/icons in the widget.
- `assets/dev-feedback.js` capture and delivery: Lazy-loads the committed capture library on the first tap, omits the entire widget and invisible subtrees, translates page content to the current scroll position, and composites measured fixed/sticky layers so bottom navigation stays in place. Submit encodes a JPEG with named limits of 1200px maximum width and 0.72 quality, preserves aspect ratio, and sends only the specified note, page, optional theme, viewport, and screenshot fields to `https://sync.mothering.app/v1/feedback`. A named request timeout permits retry after a stalled request. Non-2xx and network failures keep the sheet, note, and capture; success announces `Got it. Sent to Luna.` and closes the sheet. Cancel and Escape affect only widget state.
- `assets/vendor/html-to-image.js`: Added the minified UMD build of html-to-image 1.11.13 with a file provenance/testing header. The upstream bundle body is byte-identical to the npm package build.
- `assets/vendor/LICENSE-html-to-image.txt`: Added the library name, version, fetched source tarball URL, bundle path, and complete upstream MIT license.
- `index.html`: Added only `<script src="assets/dev-feedback.js"></script>` immediately before `</body>`.
- `start/index.html`, `help/index.html`, `whats-new/index.html`, `roadmap/index.html`, and `app/index.html`: Added only `<script src="../assets/dev-feedback.js"></script>` immediately before `</body>`.
- `tools/mirror-dev.sh`: Added an executable, fail-fast rsync/commit/push helper for a future sibling dev clone. It is syntax-checked only and has not been run.
- `tools/verify/pass26.mjs`: Added a repeatable local production-host assertion script, including isolated execution of negative-host branches without browser APIs.
- `PASS26-CHANGES.md`: Recorded this pass, validation results, capture limitations, and self-score. No separate CSS file was needed.

<!-- Capture provenance and integration QA.
Flow: download once, vendor locally, then inspect actual captured pixels in headless Chrome.
Invariants: no runtime CDN dependency, no real feedback delivery during tests, and no blank captures accepted.
Tests: /tmp/pass26-test.mjs, /tmp/pass26-shots/results.json, PNG metadata/pixel checks, and visual review.
-->
## Capture library and local verification

- Chose **html-to-image 1.11.13**, downloaded with curl from `https://registry.npmjs.org/html-to-image/-/html-to-image-1.11.13.tgz`; the shipped build comes from `package/dist/html-to-image.js`. Its license note is `assets/vendor/LICENSE-html-to-image.txt`. There are no CDN library links in any shipped page or script. No switch to html2canvas was necessary.
- Initial app capture exposed an invisible `#dispWall` image without a source. Excluding `display:none` subtrees resolved that error. Initial scroll experiments also showed that relative offsets on the capture root do not scroll an SVG foreignObject; the final implementation uses translation plus separately measured navigation layers. Final captures below all pass with the actual unmodified library implementation.
- Served the repo on the Mac with `python3 -m http.server 8126 --bind 127.0.0.1`. Used `puppeteer-core` from `tools/verify/node_modules` and `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, headless with `--disable-gpu` and the Chrome sandbox retained. Dev launches include `--host-resolver-rules=MAP dev.mothering.app 127.0.0.1` and begin navigation at `http://dev.mothering.app:8126/...`.
- Chrome's preloaded `.app` HSTS upgrades that URL to HTTPS. The test harness fulfills upgraded dev-origin requests with bytes fetched from the local HTTP server, preserving `location.hostname === "dev.mothering.app"`. No real dev server or production service is contacted. This workaround exists only under `/tmp`; the shipped guard is unchanged. The harness blocks other external requests, including the Help page's existing Studio embed.
- Dark mode was set through the app's own saved `wb-founders-v1` document with `settings.appearance = "dark"`, followed by reload. Tests use the app's fictional `seedData()` in fresh browser storage. No household data, secrets, or credentials are embedded in the changes.

| Actual capture | Dimensions | PNG bytes | Pixel and visual result | Observed degradation |
| --- | --- | ---: | --- | --- |
| `/tmp/pass26-shots/capture-app-light.png` | 834x1112 | 356353 | Real light Board, SVG logo, verse, cards, photos, avatars, and bottom tabs; widget absent. Fully opaque, RGB channel standard deviations 40.01 / 41.37 / 49.45. | Slight small-text glyph edge/size differences, visible in Meals labels and Calendar date pills, plus subpixel border rounding on the separately captured bottom tabs. No missing images or broken card colors. |
| `/tmp/pass26-shots/capture-app-dark.png` | 834x1112 | 356641 | Real dark Board with cream text, dark card surfaces, correct dark logo, photos, and bottom tabs; widget absent. Fully opaque, RGB channel standard deviations 45.02 / 38.34 / 33.58. | The same small-text glyph rasterization and bottom-tab border rounding differences. No missing images or incorrect light-mode surfaces. |
| `/tmp/pass26-shots/capture-landing.png` | 834x1112 | 744957 | Real landing screen with hero family photo, device montage, SVG logo, verse, feature tiles, and start of the CTA panel; widget absent. Fully opaque, RGB channel standard deviations 58.61 / 60.62 / 65.34. | Slight small-text glyph rasterization/size differences in navigation and feature labels. Hero imagery, gradients, shadows, and decorative artwork remain visible. |

- These are not blank or near-blank captures. Opened the images and comparison contact sheets for visual review. The upstream library rounds computed font sizes down by 0.1px when copying styles, which explains the slight text differences. No blend-mode loss, missing external image, or backdrop-blur regression was observed in these tested layouts; all three captured screens use local image assets.
- Captured and visually compared additional 400px-scrolled landing, light app, and dark app views, plus a 1180x820 scrolled app view. Content position matches the browser reference; fixed tabs remain at the viewport bottom. Comparisons are in `compare-*-scroll.png` under `/tmp/pass26-shots/`. Differences include the intentionally omitted Feedback control/status and the glyph/border rasterization differences above.
- Saved the required full-page review screenshots at viewport 834x1112: `/tmp/pass26-shots/widget-app-834x1112.png` and `/tmp/pass26-shots/widget-landing-834x1112.png`. Both show real previews, readable note fields, and visible Submit/Cancel controls. Also reviewed `widget-app-dark-834x1112.png`. All screenshots and the full integration harness remain outside Git.
- On each of app light, app dark, and landing, asserted zero library requests before the first tap, exactly one after the first tap, and no second library load during repeated captures. All four other included public routes render the launcher without fetching the library.
- Stubbed CORS preflight and feedback requests locally. For each primary screen, tested a 503 response, a network failure, then a 201 response: both failures preserve the exact note and screenshot with a retry message; the successful retry shows the exact success text and closes the sheet. Asserted payload field values, omission of unset theme on landing, and JPEG data URLs. No test feedback submission reached the real endpoint.
- Cancel and Escape close the sheet, restore the launcher, and leave app localStorage unchanged. No JavaScript page errors occurred on the three capture routes. Measured button height is 46px. At 834x1112, app tab height is 70.296875px, its top is 1041.703125px, and the launcher's bottom is 1025.703125px, leaving exactly 16px. At 390x844, tab top is 755.40625px and button bottom is 739.40625px, again a 16px gap.
- A 1600x1000 capture submits an intercepted 1200x750 JPEG, proving width capping and aspect ratio. The 834x1112 captures remain 834x1112 when encoded. Source inspection confirms `JPEG_QUALITY = 0.72` and `MAX_SCREENSHOT_WIDTH = 1200`.

<!-- Screenshot annotation proof.
Flow: retain mark geometry, render the exact preview overlay, and sample encoded submission pixels.
Invariants: annotation is optional; note copy, endpoint, payload fields, hostname gate, and lazy loading stay unchanged.
Tests: /tmp/pass26-annotation-test.mjs, /tmp/pass26-shots/annotation-results.json, and the existing integration harness.
-->
## Screenshot annotation and flattened JPEG proof

- Added exactly five text-labeled toolbar actions: **Circle, Arrow, Text, Undo, Clear**. Circle drags create ellipse outlines. Arrow drags create a shaft with two clear arrowhead branches. Text opens a small positioned input at the tapped location; Enter or blur commits a text mark without submitting the form. Empty text is ignored. Undo removes the last mark; Clear removes every mark. Closing with Cancel or Escape, and opening a fresh capture, reset the annotation draft.
- The screenshot image and absolutely positioned canvas share one relatively positioned wrapper. The wrapper fits the image aspect ratio, avoiding the empty letterbox area from an `object-fit` image box. On the 834x1112 test, image and canvas both measured exactly `[258.546875, 286.125, 316.90625, 422.53125]` for x, y, width, height; the backing canvas was 834x1112. All five toolbar buttons measured at least 95.59px wide and 46px high. The text input has a named 44px minimum height.
- Uses Pointer Events with pointer capture, one active pointer, clamped capture coordinates, and `touch-action: none`. The test drove trusted Chrome mouse events and CDP touch input, observed both `pointerType: mouse` and `pointerType: touch` with `isTrusted: true`, and proved a touch-drawn circle matched the mouse circle pixel for pixel without scrolling the sheet. No emoji or em dashes were added to UI copy or comments.
- `MARKUP_COLOR = '#E4572E'` is the sole markup color. This vivid warm red is a deliberate annotation color, separate from the site's brand text palette. `MARKUP_STROKE_PX = 4` and `MARKUP_TEXT_PX = 20` are multiplied by backing width / displayed width before drawing, so the preview and flattened output use the same stroke and text proportions. Arrowheads use named 16px length and angle constants. No gold or sage markup is used.
- `marks` stores objects with type and capture-pixel geometry or text. The transparent canvas is rebuilt from those objects on Undo, Clear, and wrapper resize, with a separate unfinished drag preview. Geometry remains in the original capture coordinates when the sheet changes size. Undo reduced overlay coverage from 20,674 to exactly the prior 18,953 nontransparent pixels. Committing the same text by blur restored exactly 20,674 pixels. Resizing to 1180x820 retained all expected red geometry; resizing back reproduced the original coverage exactly. Clear left zero nontransparent pixels, including after another resize.
- Submit commits pending text, draws the base capture into the existing width-capped output canvas, then draws the annotation canvas into that **same output rectangle**, and encodes the composite as JPEG at the unchanged quality **0.72**, maximum width **1200px**. Marking tools are disabled during delivery. The endpoint and all JSON fields remain unchanged. A zero-mark, empty-note submit succeeded and its JPEG was byte-for-byte identical to independently encoding the unmarked base capture at the existing quality.
- `/tmp/pass26-annotation-test.mjs` uses `puppeteer-core` from `tools/verify/node_modules` and headless system Chrome with its sandbox retained, `--disable-gpu`, and `--host-resolver-rules=MAP dev.mothering.app 127.0.0.1`. HSTS-upgraded dev requests are fulfilled from the local HTTP server, as in the original harness. Feedback `fetch` is stubbed, all other external requests are blocked, and no real feedback is sent. Through real pointer input it draws a circle, an arrow, and the word `Here`, then saves the intercepted JPEG as `/tmp/pass26-shots/annotated-submitted.jpg` and the complete visible review sheet as `/tmp/pass26-shots/widget-annotated-834x1112.png` (exactly 834x1112). Both files were opened for visual review and remain outside Git.
- Pixel proof decodes the **saved JPEG bytes**, not the live annotation canvas. The independent expected circle bounds are `(100.08, 189.04)` to `(525.42, 433.68)`; the arrow runs from `(150.12, 633.84)` to `(600.48, 800.64)`; text starts at `(100.08, 911.84)`. Each outline sample searches a 9x9 neighborhood, with a maximum per-channel JPEG tolerance of 45 around RGB `(228, 87, 46)`. All **10 of 10** expected regions passed, including both arrowhead branches and the text glyph region. Representative evidence follows; the full exact coordinates, RGB values, and counts are in `/tmp/pass26-shots/annotation-results.json`.

| Saved tablet JPEG region | Expected sample center | Red pixel matches | Closest sampled RGB |
| --- | --- | ---: | --- |
| Circle top | (313, 189) | 81 | (228, 86, 46) |
| Circle right | (525, 311) | 81 | (229, 88, 45) |
| Circle bottom | (313, 434) | 81 | (228, 86, 48) |
| Circle left | (100, 311) | 81 | (229, 86, 46) |
| Arrow shaft midpoint | (375, 717) | 78 | (229, 86, 46) |
| Arrowhead first branch | (576, 805) | 81 | (229, 87, 47) |
| Arrowhead second branch | (584, 781) | 75 | (230, 88, 50) |
| Text `Here` glyph region | (153, 938), radius 27 | 644 | (229, 86, 46) |

- Repeated the full pointer workflow on a **1600x1000** app capture. The submitted `/tmp/pass26-shots/annotated-submitted-wide.jpg` is **1200x750**. Again **10 of 10** expected mark regions passed, with 70 to 77 matching pixels per outline neighborhood and 483 in the text region, proving both axes scale correctly during flattening. Only one lazy library request occurred across all annotation checks; no page exceptions occurred.
- Re-ran `/tmp/pass26-test.mjs` after adding annotation: real light app, dark app, landing captures, all page includes, 503/network retries, exact payload fields, repeated capture, Cancel/Escape, phone clearance, scrolled captures, and wide JPEG capping all passed. On **plain `http://localhost:8126` without any resolver rule**, `node tools/verify/pass26.mjs http://localhost:8126` passed for `/` and `/app/`: **0 widget nodes, 0 Feedback buttons, 0 vendor requests, library global undefined**. Output is retained in `/tmp/pass26-production-recheck.log`.

<!-- Production isolation proof.
Flow: prove the guard structurally, exercise non-dev hosts, then compare the exact page bytes.
Invariants: no widget execution on other hosts and no page edits beyond the includes.
Tests: tools/verify/pass26.mjs, /tmp/pass26-test.mjs, and byte comparisons with starting HEAD.
-->
## Production-unchanged proof

- Starting HEAD was `983d94d` (Pass 25). In `assets/dev-feedback.js`, the first executable statement, directly after the file comment at line 6, is `if (location.hostname !== "dev.mothering.app")`. Its negative branch is empty except for an explanatory comment and exits the script; **all** declarations, DOM work, listeners, observers, styles, and library loading are inside its `else` block. There is no executable code after that block.
- `tools/verify/pass26.mjs` asserts that exact first statement and successfully runs the script without any DOM/listener/network APIs for `mothering.app`, `localhost`, `127.0.0.1`, `www.dev.mothering.app`, and `dev.mothering.app.example`. Any attempt to use an unavailable browser API would fail those runs.
- Ran both harnesses against `http://127.0.0.1:8126/` and `/app/` with **no host resolver rule**. Both routes returned HTTP 200. Each asserted **0 widget nodes**, **0 Feedback buttons**, **0 vendor requests**, and `typeof window.htmlToImage === "undefined"`: all passed. The committed check prints the zero counts for each route.
- Independently removed only the added script tag (and its inserted line where applicable) from each working page and compared with the starting Git blob: all six were byte-identical. The landing page was already compressed onto a single final line, so its include appears as a one-line replacement in Git. No other copy, styles, metadata, or scripts changed.

```text
git diff --numstat -- <the six pages>
1  0  app/index.html
1  0  help/index.html
1  1  index.html
1  0  roadmap/index.html
1  0  start/index.html
1  0  whats-new/index.html
```

- `CNAME`, `wright-board-founders-edition.html`, and `design.md` match their starting Git blobs byte for byte. The app source still contains exactly `const SYNC_API='https://sync.mothering.app';`. No DNS, GitHub settings, CNAME contents, deployment, or remote push was changed or performed.
- `node --check assets/dev-feedback.js`, `node --check tools/verify/pass26.mjs`, and `git diff --check` pass. Compared the vendored implementation body and complete license text to the downloaded package: exact matches. Authored code/comments contain no em dashes or emoji. Staging is limited to the twelve intended files; pre-existing `tools/verify/node_modules`, output files/directories, and `pass25-nav-shot.mjs` are excluded.

<!-- Mirror verification.
Flow: inspect the future copy/commit/push sequence, then parse it without executing it.
Invariants: preserve the dev CNAME and both clones' Git metadata; never invoke this helper during Pass 26.
Tests: bash -n tools/mirror-dev.sh only.
-->
## Mirror script

- `tools/mirror-dev.sh` uses `set -euo pipefail`, quoted paths, runtime source-root discovery, and `git rev-parse --short HEAD`. It requires an existing sibling Git clone at `../wright-board-dev` before copying.
- `rsync -av --delete` mirrors site files while protecting `.git`, root `CNAME`, `tools/verify/node_modules/`, `tools/verify/out*`, and the known untracked `tools/verify/pass25-nav-shot.mjs` leftover. It then enters the dev clone, stages the mirror, commits changes as `Mirror mothering.app @ <source short hash>`, and pushes the dev clone. If the staged mirror has no changes, it skips the duplicate commit and push.
- `bash -n tools/mirror-dev.sh`: **passed**. The helper was not run; the sibling dev clone does not exist yet. The invariant in the header is that dev site files must never drift from production except the dev CNAME, with generated verification leftovers excluded.

<!-- Self-assessment.
Flow: score the completed implementation against the brief and design rules.
Invariants: distinguish tested browser behavior from intentionally untested real endpoint delivery.
Tests: evidence in the sections above.
-->
## Self-score

Kept 9/10: annotation and flattened JPEG pixel proofs pass; slight capture-library rasterization differences remain, and real endpoint delivery stays untested because submissions are intercepted.
