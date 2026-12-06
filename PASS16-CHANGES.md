# Pass 16: Focus & Calm

Built a Focus & Calm card in Play with the supplied artwork, Peace Under Pressure title, Lofi Nia credit, Guided (15 min) and Immersive (cues) mode chips. All 16 supplied MP3s and the WebP are included unchanged.

The player uses one audio element, sequential part playback, play/pause, previous and next part, stop/reset, part titles, and a session progress bar combining completed parts with progress within the current part. Mode changes pause and reset to that mode's first part. Finishing a session shows completion; Play starts it again. Media Session metadata and supported transport handlers provide device controls. New copy contains no em dashes; labels use existing readable ink tokens.

## Tab persistence

The single audio element is appended directly to document.body, outside the rendered tab container. Mode, part, and completion state live in script scope. Audio events update the card only when present; rendering Play reconstructs controls from the existing audio state. Switching views never replaces the audio element or its source.

## Verification

Used tools/verify/pass16.mjs with a fresh headless Chrome profile, seeded unlocked board, and a local HTTP server with byte-range support. The verification tool remains untracked with the existing tools directory.

- Guided starts with focus-peace-guided-1.mp3 and reaches playable readyState.
- Seeking near the end advances automatically to part 2 and updates Settling and Breath.
- Playback time advances while Board is rendered; returning to Play preserves the same audio element, part, and Pause state.
- Pause, previous, next, and stop/reset pass.
- Immersive starts with its first MP3; its final part ends at complete progress.
- Media Session metadata reports Lofi Nia.
- Zero page or console errors.
- No horizontal overflow at 834x1112 in light or dark.
- Light card and active part 2 screenshots visually reviewed and saved to ~/mb-pass16-shots/.
- git diff --check passes.

The initial seek check used Python's basic HTTP server and timed out without byte-range responses. It passed with a range-capable server. Real device lock-screen display was not manually tested.

Score: 9/10. Requested behavior passes browser verification; physical device playback and lock-screen review remain useful follow-up checks.

Only app/index.html, assets/focus/, and this report are committed. No push performed.
