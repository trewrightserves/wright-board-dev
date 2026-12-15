<!-- MotherBoard Pass 46 local change record.
Purpose: document the Dec 15 home hierarchy, local weather and compact app chrome.
Parts: layout, device behavior, preserved model, regression adaptations and evidence.
Invariants: uncommitted; no push, deployment, charge or message.
-->
# Pass 46: the day at a glance

The home Board now has a large DM Sans clock/date, an optional real-weather area and the widest card for Next Up. The countdown uses minutes below two hours, hours/minutes beyond, days for later saved plans, and Now only for an event with an explicit active duration. Saved owners, time ranges and locations remain factual. Calendar keeps its saved-week list, with its existing open action moved into the heading to make room for five rows.

Member-colored rings use today's existing chore due pairs, without routines or a second tally store. Anyone appears only when real unassigned pairs exist. Rings open person detail. Eight members plus Anyone fit at the requested display sizes. Per-person schedule columns are deferred to People Board so the main Board can retain its useful cards and readable touch controls.

Clock, Next Up and member progress are fixed summaries. Normal view absorbs Responsibilities and Family Sync/setup into expandable Pulse sections; every original id is still exposed in Arrange, and the full saved order/hidden preferences are retained. Remaining cards stay arrangeable. Important trial, sample and Sabbath notices remain outside collapsed summaries. Faith, Meals, Vision, Focus, Messages, sync controls and People Board remain available.

The app's branding header is removed from every tab. A small approved B gold-heart mark and MotherBoard title sit bottom right in the thinner ribbon. The exact verse remains. Family/People buttons and a 44px fullscreen toggle sit beside the brand. Fullscreen enters only on a gesture, follows fullscreenchange, supports detected webkit methods and gives honest installed-app guidance if unavailable. Landing, start, help and lock branding are unchanged apart from existing app asset stamp refreshes.

Weather uses NWS public API and Zippopotam.us/GeoNames ZIP lookup. Real localhost browser fetches of ZIP, points, hourly and daily forecasts all returned HTTP 200 with CORS responses. No custom User-Agent is set. Location is opt-in per device, coordinates are rounded to three decimals, Fahrenheit is default, Celsius converts locally, and a 30-minute cache includes forecast URLs. Explicit device-location taps are feature-detected. No shared household document or family code is sent. Legacy shared ZIP fields remain in the model but are not automatically used as weather consent. Current temperature is the current hourly forecast, explicitly labeled, rather than an observation. Setup states US only and credits both providers. Failure, stale and no-location states are compact and do not block the Board.

Calendar and routines now retain longer real lists inside their cards instead of truncating at three. Five simple calendar rows fit at 1180x820; longer lists scroll internally. Dense interactive routine rows keep 44px targets and can require scrolling sooner on small one-screen displays. Screenshots and measurements document the practical limits.

Removed or shortened copy includes the no-weather ZIP placeholder, weather fallback tutorial, empty Next Up reassurance, repeated calendar range caption, Pulse explanation, verbose no-data sentence, starter chore instructions, Messages tagline, repeated Focus readiness text, Rewards ledger explanation and ribbon storage/status wording. Records and warnings are preserved.

Version is 46, app asset stamps use v46, and What's New has one Pass 46 entry. No service worker, schema, trial, unlock, PIN, Stripe, sync protocol, message delivery, ledger or coin-animation change is intended.

Historical suites retain their data/safety assertions. Exact SHA-256-pinned Pass 46 byte ranges restore the pinned Pass 45 source before existing guards run. Directed presentation adaptations account for absorbed card ids/counts, compact 12px supporting labels, the weather module, v46 stamps and the requested HEAD. Saved Arrange ids are reconstructed in historical order assertions while visible grids continue to be measured directly. Full details, results, exceptions and the early verification-output mistake are in `/Users/trewright/pass46-evidence/BUILDER-REPORT.md`.
