# Pass 35 Changes: Ketera's positioning copy on the landing page

Source: Ketera Wright's positioning copy, shared with Tre on Dec 7, 2026 and
forwarded to Luna the same day; Tre directed "Bring all of these things live."
Her wording is reproduced verbatim. Build note: Codex placed the copy and
wrote the verifier, then hit its ChatGPT usage limit before verifying or
committing. Luna reviewed the diff line by line, corrected one character
(below), ran the full battery, and completed the pass.

## Per-file changes

### index.html (landing page)
- Hero: Ketera's description now sits as the hero subhead directly under the
  headline "A Connected Home for Intentional Families" (headline and lockup
  unchanged): "MotherBoard is a vision-driven family operating system that
  brings your family's calendar, responsibilities, routines, meals, goals
  and faith together in one beautiful place."
- A new positioning band between the device preview and the features grid
  carries the triad as one display statement in Georgia with a gold rule
  under it (gold as decoration only): "Everything has a place. Everyone has
  a part. Every day has a purpose."
- Founders section: "Use the devices you already own. Pay once. No
  subscription required." now sits under the price line and above the trial
  button. No price figures added or changed.
- New styles are one scoped block (.hero-subhead, .positioning,
  .positioning-statement, .ownership-note) in Deep Forest on Warm White,
  matching the shipped type scale; the phone hero reserves its photo lane
  under the longer copy so the actions stay on Warm White.
- Luna's correction: the apostrophe in "family's" was set to the exact
  character in Ketera's text (U+2019) in both the page and the verifier;
  verified at the byte level.

### tools/verify/pass35.mjs (new)
- Pins all three elements verbatim against the served page, the headline
  and features heading unchanged, the other four public pages byte-identical
  to the pre-pass commit c6f7854, the trial link intact, Deep Forest on the
  new text, and no horizontal overflow at 1920x1080, 1180x820, and 390x844.

### tools/verify/pass29.mjs
- Its working-tree guard asserted no public page ever changes, which Pass 35
  intentionally supersedes for the landing page only. The guard now covers
  the remaining four public pages, with a comment recording that pass35.mjs
  pins the landing copy and guards the rest. No assertion was weakened for
  the app itself.

## Suite results (run by Luna, Dec 7, 2026)
pass18 PASS; pass26 PASS; pass29 before PASS; pass29 after PASS (first run
tripped the superseded guard above; rerun after the guard update passed with
pageErrors empty); pass30 PASS; pass31 PASS; pass32 PASS; pass33 PASS;
pass34 PASS; verify PASS; verify-light PASS; pass35 PASS.

## Measured results
- pass35 verifier: all three viewports report scrollWidth equal to the
  viewport width (no overflow); the subhead directly follows the headline;
  the statement follows the device preview; the ownership line follows the
  price and precedes the trial call to action.
- Screenshots in /Users/trewright/Applications/Custom_Apps/pass35-shots/:
  landing-hero-1920x1080.png, landing-full-1920x1080.png,
  landing-hero-390x844.png. Luna viewed the hero and full page: the copy
  reads native to the design, nothing overlaps, the features grid heading is
  unchanged.

## Score
9.3/10 (Luna's completion score; the builder's run was cut short by its
usage limit). Held back from higher because the pass needed a human finish:
one character correction and one superseded verifier guard.
