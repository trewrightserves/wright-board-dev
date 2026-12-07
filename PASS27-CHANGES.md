<!-- MotherBoard Pass 27 change record.
Major parts: per-file changes, verification results, screenshot evidence, and a design.md self-score.
Review: serve the repository root locally and open / and /app/ in a fresh browser profile.
QA: compare this three-file commit with 88366f2 and review the checks below.
-->
# Pass 27: Open your board relabel and welcome reorder

## Per-file changes

- `index.html`: Relabeled the navigation action from "Log In" to "Open your board". Its `/app/` destination and `button outline` classes are unchanged. Reversing that label substitution recovers the original file byte for byte.
- `app/index.html`: Added the returning-family path above the step-0 setup title: "Welcome back.", the supplied explanatory sentence, and "Enter your family code". Moved the single `suJoin` ID onto this primary button and removed the old skip-style button. Reused `wizard-note`, the same soft card used in step 5, and `primary`; no CSS was added or changed. The existing join handler and dialog are byte-identical. The original title, three-step pitch, Start action, and last-position `suExample` remain. A named `WELCOME_STEP` constant limits the added panel to step 0, and its comment explains why returning families come first.
- `PASS27-CHANGES.md`: Recorded the changes, verification, screenshot set, and self-score in the Pass 24 pattern.

## Verification

- Starting branch was `main`, HEAD `88366f2`, with no tracked changes. Pre-existing untracked files under `tools/verify/` were preserved.
- Before editing, `rg -n 'suJoin' app/index.html` found the render line, the handler binding, and a comment describing the nested `firstJoin` handler. There were no additional executable references in the app. Existing verification scripts also select `#suJoin`; keeping the ID preserves those selectors. There is exactly one rendered `suJoin` ID after the change, so no duplicate-button fallback was needed.
- `rg -n --glob '*.html' 'Log In' .` returned zero matches across all ten HTML files. `rg -n 'Open your board' index.html` found the new navigation label. No script under `tools/verify/` asserted the old label, so no verification assertion needed updating.
- Existing `tools/verify/pass26.mjs http://127.0.0.1:8127` passed its landing and app checks: no feedback widget, vendor requests, or vendor global on either local route.
- Existing `tools/verify/verify.mjs` completed for both `http://127.0.0.1:8127/` and `http://127.0.0.1:8127/app/`, reporting no horizontal overflow at 390x844 or 1440x900. Ran a byte-identical temporary copy in `/tmp/pass27-existing-verify/` so its generated screenshots would not overwrite pre-existing verification artifacts. The verifier does not itself assert the welcome hierarchy; the tablet checks below cover it directly.
- Headless Chrome, with its browser sandbox enabled, captured fresh light-mode profiles at 834x1112 and 1180x820 before and after the edit. Both routes retained the Warm White background, had no horizontal overflow, and emitted no JavaScript page errors.
- After-welcome layout assertions and visual review confirmed the full returning card is above the setup title with a 24px gap, no overlap, and no clipping. Its bounds were y=252.81 to 446.00 at 834x1112 and y=278.84 to 472.03 at 1180x820. The primary join button is 194.13x44px and fits inside the card at both sizes. The setup pitch follows in normal document flow; the shorter landscape viewport scrolls to its remaining content.
- At both tablet sizes, exercised Start and Back, example exploration and return, empty-code validation, and a successful join using fictional household data. The existing join dialog closed and the expected family board opened. All remote service requests were intercepted; no real family or signup data was used or sent.
- Compared rendered steps 1 through 5 before and after at both tablet sizes. Their DOM is identical after normalizing only the randomly generated family code. Source checks also confirmed unchanged wizard CSS, step content, setup pitch, and join handler/dialog.
- New source lines contain no em dashes. No account, password, or price language was added. `git diff --check` passed. Only the two HTML files and this record belong to the local commit. No push was performed.

## Screenshot evidence

Saved to `/Users/trewright/Applications/Custom_Apps/pass27-shots/`:

| Surface | 834x1112 | 1180x820 |
| --- | --- | --- |
| Landing before | `before-landing-834x1112.png` | `before-landing-1180x820.png` |
| Landing after | `after-landing-834x1112.png` | `after-landing-1180x820.png` |
| Welcome before | `before-welcome-834x1112.png` | `before-welcome-1180x820.png` |
| Welcome after | `after-welcome-834x1112.png` | `after-welcome-1180x820.png` |

All eight PNGs use the named viewport dimensions and show the page from the top. The landing captures include the full header area. `before-verification.json`, `after-verification.json`, and `journeys-verification.json` retain layout and behavior evidence alongside the screenshots.

## Self-score

10/10 against this brief and the applicable DesignCode rules in `design.md`. Deductions: none. The returning path is visible first at both primary tablet sizes, uses the established light card and forest primary action, and keeps readable body copy and a 44px button target. The setup pitch and later steps retain their content and behavior, the join flow is preserved, the landing edit is exactly one label substitution, and all requested screenshot and verification evidence is present.
