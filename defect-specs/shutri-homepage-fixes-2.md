# Shutri homepage fixes 2
1 Longform Spotify link must land video episode/show correct, not audio show.
2 Submission placeholders opposite formal researcher: independent thinker, blog/paper/notes welcome, no formal publication required.
3 Wire LinkedIn/X/Nostr footer links.
4 About remove Got it button; add attention-deficit thesis from architecture/SOUL: AI made generating knowledge cheap, bottleneck human attention to review/verify/organize.
Screenshot 2026-12-15 08:12 PST check last three reference only.


## Build Summary (2026-12-15)
1. **Longform Spotify tile**: removed the wrong audio-show URL (`7doWf0GON9JsG6r8igc7RE`) so it no longer sends visitors to the audio-only feed; marked cleanly as coming soon until the exact Spotify video episode/show URL is provided (never guessed).
2. **Submission placeholders**: replaced formal academic copy (`Dr. Alice Vance`, `you@university.edu`, `arxiv/doi`) with independent-thinker copy welcoming blog posts, essays, raw notes, and papers with no formal publication required.
3. **Footer social links**: wired **Nostr** to verified `https://primal.net/shutosha` (HTTP 200); LinkedIn and X remain clean non-404 labels pending exact verified URLs (`x.com/shutoshabot` verified 404).
4. **About modal**: removed `Got it` button (keeping only `Submit Research Paper →` + `✕` close) and added the attention-deficit thesis from architecture/SOUL (*"Artificial intelligence has made generating knowledge cheap. The bottleneck is no longer new research — it is human attention to review, verify, and organize it."*).
- Verified via `node test/test_portal.js`, `node --check`, and HTTP 200 check on `https://primal.net/shutosha`.
