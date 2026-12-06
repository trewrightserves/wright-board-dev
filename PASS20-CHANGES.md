# Pass 20: Light front door and Appearance

Implemented on `main` from `e51d3cf`, December 5, 2026. Fresh visitors get the light Bible palette throughout the front door, wizard, and first Board render. Settings now stores Light, Dark, or Follow device in the household document.

## Changes by file

- `app/index.html`: added a synchronous head script before styles. It reads `wb-founders-v1`, validates `settings.appearance`, resolves Follow device with `matchMedia`, and sets `html[data-theme]`. Unset, invalid, malformed, or inaccessible local state falls back to Light. Migration and saving normalize the preference. Rendering, saving, and server-document application apply it immediately. A device preference listener re-resolves the current choice without changing the stored value. Added the Appearance group using existing Settings disclosure, select, summary, search, persistence, and PIN-gating patterns.
- `app/index.html`, CSS: converted all six device dark-mode media blocks to theme selectors. `:where([data-theme="dark"])` keeps component specificity unchanged; the root selector retains its original specificity. Every app CSS declaration, including all colors, gradients, shadows, and ordering, remains identical to the baseline.
- `start/index.html`: removed the device dark overrides and declared a light native control scheme. Existing light styles, content, destinations, and layout remain unchanged. No toggle.
- `help/index.html`: removed both device dark overrides and pinned the metadata to Light. Existing light styles, content, destinations, and layout remain unchanged. No toggle.
- `design.md`: updated the theme-selection description to match the new behavior. Pinned palette values are unchanged.
- `tools/verify/pass20.mjs`: added the reproducible Puppeteer harness for source invariants, both device preferences and tablet sizes, actual wizard completion, first-frame and head-only boot probes, Settings changes, reloads, device changes, two-profile Family Sync, and baseline PNG comparisons.
- `assets/pass20/`: 74 viewport PNG captures and two JSON reports, including the existing feature regression run under `regression/`.
- `PASS20-CHANGES.md`: this handoff and verification record.

`index.html`, the demo seed generator, and the sync service were not changed. No dependencies were added. No photo, slideshow, or wizard typography changes were included.

## Mechanism

`DB.settings.appearance` accepts `light`, `dark`, or `device`. Light is the default for new and existing households without a prior choice. The head script resolves persisted state before CSS can paint; the main script does not need to run for that selection to work. CSS `color-scheme` follows the resolved palette for native controls.

Changing the Settings select uses the existing `save()` and `render()` paths, so the result applies immediately and participates in the existing whole-household sync. Incoming household documents apply Appearance as soon as they are accepted. Follow device resolves locally on each screen and listens for device changes while the app is open. Public entry and help pages remain Light regardless of household choice.

## Verification evidence

Run with the repository served on port 8118:

```sh
node --expose-internals tools/verify/pass20.mjs
```

All assertions passed. Detailed results: [verification.json](assets/pass20/verification.json).

| Check | Result |
| --- | --- |
| Dark and light device, 834x1112 and 1180x820 | Landing, start, help, wizard welcome, wizard step 1, completed household, and Board reload all Light |
| Actual wizard completion | Trial remains active; one entered adult and normal starter chores; stored Appearance defaults to Light |
| Settings: Dark, Follow device, Light | Immediate palette changes, correct row summaries and selected labels, Board and second-profile reloads persist each choice at both sizes |
| Follow device | Resolves Dark on dark emulation and Light on light emulation, including live device changes and reloads; saved value stays `device` |
| Explicit Light and Dark | Device preference changes do not override the household choice |
| Head-only boot, main script disabled | First frame correct for unset, legacy, invalid, malformed, denied-storage, explicit Dark, and both Follow device cases |
| Family Sync | Wizard-created family code joins a second isolated profile; all three choices travel through the existing versioned push/pull path and survive reload |
| App palette fidelity | Light and Dark Board PNGs byte-identical to `e51d3cf`, at both sizes; every flattened app CSS declaration identical |
| Public light fidelity | Landing, start, and help PNGs byte-identical to their baseline light render, at both sizes |
| Source invariants | Landing bytes and demo seed AST identical; original top-level code outside the six reviewed theme integration functions, storage-key binding, and added listener has identical AST |
| Browser failures | Zero page errors in both verification runs; no horizontal overflow in the asserted app views |

Representative captures:

- [Dark-device start, portrait](assets/pass20/dark-start-834x1112.png)
- [Dark-device wizard step 1, portrait](assets/pass20/dark-wizard-step1-834x1112.png)
- [Dark-device fresh Board, landscape](assets/pass20/dark-fresh-board-1180x820.png)
- [Settings Dark, landscape](assets/pass20/settings-dark-1180x820.png)
- [Settings Follow device, portrait](assets/pass20/settings-device-834x1112.png)
- [Dark Board after reload, landscape](assets/pass20/board-dark-reload-1180x820.png)
- [Light Board after reload, portrait](assets/pass20/board-light-reload-834x1112.png)

The existing `tools/verify/pass18.mjs` functional regression also passed. Its temporary runner changed only the Puppeteer import path and artifact output paths so existing Pass 18 evidence was preserved. [Regression report](assets/pass20/regression/verification.json) confirms migration, two-profile display polling, urgent rechimes, acknowledgment sync, chime stopping, conflicting sends, rotating notes, trial gating, viewer preservation, message length, and tablet overflow checks. Both runs used intercepted in-memory sync and fictional household details, with no production writes.

Headless Chrome required the runtime's narrow sandbox escalation to launch. Both browser instances closed in `finally` blocks. `git diff --check` passed.

## Remaining gaps and self-score

The requested live-test record was unavailable at `/Users/trewright/workspace/goals/fridgeboard-and-wright-board-household-setup/files/ux-review-tre-live-test-2026-12-05.md`; the enclosing workspace path is absent on this machine. I attempted to read it first and searched likely local locations without finding a copy. The supplied job card and verbatim ruling guided the implementation.

Verification used desktop Chrome device-preference emulation, not physical iPads or Safari. Production sync was deliberately not exercised; the existing client sync paths were tested against a versioned local mock. Palette pairs prove these Board fixtures and all app declarations, not every possible feature state. The existing regression covers its listed features, not every app action.

Self-score: **9/10**. All requested implementation and automated acceptance checks pass, with exact palette evidence. The missing source record and lack of physical-device verification keep this below a perfect score.

Local commit only, with the requested message: `Pass 20: light front door and appearance setting`. No push or deployment is part of this pass; Luna owns verification and pushing.
