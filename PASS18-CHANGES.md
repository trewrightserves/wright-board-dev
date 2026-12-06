# Pass 18: Family Messages

Self-score: **8.5/10**. The app behavior passes isolated two-profile browser verification and Luna’s independent code review. The Helper KB refresh is pending its admin connection or sync command. Production transport and physical speaker playback were not tested.

Family members can send a 140-character announcement or quiet note from the Board’s quick action or Messages card. The composer includes all five requested presets, uses the selected viewer as its default sender, and keeps sender selection separate from PIN-protected viewer changes. Urgent applies only to announcements.

Messages live in the household `messages` array. Older boards gain an empty array without replacing their existing data; new-household setup clears it. Messages travel with existing sync, JSON backup, and restore. No sync-service change, account, push notification, or screen setting was added.

Display mode shows the oldest unacknowledged announcement in a readable cream-and-sage overlay. WebAudio unlocks after a trusted tap or key press. Announcements chime once; urgent announcements re-chime about every 30 seconds. Got it acknowledges for the household, removes the overlay, and returns the receipt’s person or Family screen name and time to the sender. Remaining announcements appear in order. The Sabbath banner remains visible, and the trial gate takes priority.

Notes rotate every 10 seconds on the Messages card. Pending announcements remain visible there, and acknowledged announcements are kept in today’s expandable history. Display polling runs every 15 seconds while open and visible; normal polling stays at 60 seconds. Sends and acknowledgments request an immediate push. Pending failures retry on the polling cycle. New message and acknowledgment edits survive whole-board version conflicts; unrelated fields retain the existing backup-first conflict behavior. In-flight pushes preserve later local edits for the next push.

The desktop Device menu was anchored inside the viewport so its Display action can be tapped reliably. Other feature code is confined to `app/index.html`.

The manual now explains Family Messages, sync timing, audio unlock, acknowledgment names, history, and the closed/locked-phone notification limit. No Helper KB refresh configuration or admin connector was found in the workspace; the embedded Helper points to `studio.mothering.app`. Its KB refresh remains outstanding, and the required connection/command has been requested.

## Verification

`tools/verify/pass18.mjs` uses headless Chrome with separate browser contexts and an isolated, versioned Family Sync API mock. It exercises the existing GET/PUT paths, CORS, and version conflicts without writing production family data.

- A sends through the composer; B receives automatically within one actual 15-second Display poll.
- A running WebAudio context schedules the initial chime and a second urgent chime after the actual 30-second interval.
- Got it in B removes the overlay; A pulls a Seen receipt. No further chime is scheduled after acknowledgment.
- Conflicting sends from A and B both survive and reach the server document.
- Notes rotate after the actual 10-second interval.
- A pre-Pass-18 document gains an empty messages array and preserves its people.
- Sending preserves the active viewer; the composer enforces a 140-character limit and hides Urgent for notes.
- The expired trial gate wins over a pending announcement.
- No horizontal overflow at 1180×820 or 834×1112; no browser page errors.
- JavaScript parse and `git diff --check` pass.

Luna independently reviewed the implementation and confirmed fixes for viewer/PIN isolation, bounded retry behavior, and Sabbath boundary refresh. No significant issues remained in that review.

## Light-mode screenshots

Before is HEAD before Pass 18; after is the completed Board. Each source image uses the indicated viewport. Additional captures show the Messages card and history, composer, and Display overlay.

| Viewport | Before | After |
| --- | --- | --- |
| 1180×820 | ![Before desktop](assets/pass18/before-1180x820.png) | ![After desktop](assets/pass18/after-1180x820.png) |
| 834×1112 | ![Before tablet](assets/pass18/before-834x1112.png) | ![After tablet](assets/pass18/after-834x1112.png) |

[Desktop side-by-side](assets/pass18/comparison-1180x820.png) · [Tablet side-by-side](assets/pass18/comparison-834x1112.png)

| Messages and seen history, desktop | Messages and seen history, tablet |
| --- | --- |
| ![Desktop Messages](assets/pass18/messages-1180x820.png) | ![Tablet Messages](assets/pass18/messages-834x1112.png) |

| Composer, tablet | Announcement, desktop |
| --- | --- |
| ![Composer](assets/pass18/composer-834.png) | ![Display announcement](assets/pass18/display-1180.png) |

Machine-readable results: [verification.json](assets/pass18/verification.json). Changes are local; no commit, push, or deployment was performed.
