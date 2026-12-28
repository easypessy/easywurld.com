# S01 Brand Story — QC Report (Director Pilot)

Film: `tmp/prof-proof/s01-i-needed-money-prof.mp4` (professor style,
director's cut). Brief/storyboard: `s01-brand-story.md` in this folder.
Workflow: brief → storyboard → narration/production instructions → render →
frame inspection → defect fixes → re-render → re-inspection. **Generation
success alone was not treated as ready** — every claim below was checked
against extracted frames from the actual MP4 (12 sampled frames across
v1, 5 across v2), duration/silence probes, and a rust-pixel scan.

**Result: PASS after fixes. 4 defects found in v1, all corrected and
re-verified in v2.**

---

## Defects found in v1 frames (and fixes)

### D1 — MAJOR: no rust keywords in any beat caption
- **Evidence:** rust-pixel scan of caption zones at t=0.3 / 3.56 / 5.53 /
  8.22 / 11.61 returned **0 rust pixels in every caption**. The brand's
  keyword accent was silently missing from all story captions (element
  boxes/pills carried rust text, which masked the bug visually).
- **Root cause:** `sentence_element()` looked up `RUST_WORDS` with a bare
  integer key — `RUST_WORDS.get(0, set())` / `RUST_WORDS.get(idx, set())` —
  while the dictionary is keyed by `(story_id, idx)` tuples. Every lookup
  returned an empty set.
- **Fix:** both call sites now use `rust_set(story["id"], idx)`.
- **Re-verification (v2):** rust pixels per caption 948–2,006; visually
  confirmed — "money." (title), "backup. / salary / laptop.", "vision. /
  need.", "pay for.", "customers. / sales." all rust where storyboarded.
- **Blast radius:** the same bug sat in every previous professor story render
  (S01–S07). Fixed once in the shared renderer; S02–S07 must be re-rendered
  through this workflow when their turn comes. **Standing QC rule added:
  scan for rust pixels in caption zones on every render.**

### D2 — MAJOR (language): pidgin pill "na need."
- **Evidence:** beat-2 element #2 read `na need.` — a pidgin remnant in
  `beat_elements` that the earlier spot-check missed because it appears at
  frac 0.58, after the sampled frame.
- **Fix:** pill now reads "a **need.**" (matches the English caption
  "It was not a vision. It was a need."). Verified in v1 boundary frame
  t=6.42 and absent as pidgin anywhere in v2.

### D3 — Beat 6 was busy and repetitive
- **Evidence:** closing beat carried 4 builds including a repeated
  "honest start" box (already beat 5's pill) — presentation-like clutter on
  the one beat that should feel like a door opening.
- **Fix:** simplified to arrow → "something **bigger?**" → "that's the
  **next part**" pill. Frame t=18.79 confirms the calmer close.

### D4 — Beat 0 visual duplicated beat 1's words
- **Evidence:** beat 0's only element was a pill reading "no salary · one
  laptop" — a forward reference to beat 1, diagram-like.
- **Fix:** replaced with a hand-drawn laptop sketch (screen + document lines
  + base) appearing late-beat at frac 0.55 — a storytelling object for
  "one laptop business", no words. Verified at t=1.9: clean, well-placed,
  clear of headline and host.

## Verified passes (v2, against frames/probes)

- **Hook (improvement 1):** at t=0.3s the full title is already readable,
  "money." in rust, strip segment 1 active. Understandable instantly.
- **Captions word-exact:** every sampled caption matches the script verbatim;
  ≤2 lines at 62px Lora (title 82px Inter on beat 0); no overlap with host
  face or strip in any frame. Beat-4 stack sits right of the host as designed.
- **Gesture sync (improvements 3–4):** poses per storyboard in all frames —
  present (0) → neutral (1) → point (2) → present (3) → point (4) →
  present (5) → neutral (6) → point ×1.28 (end). Change lands on the beat
  boundary snapped to the voice pause.
- **Transitions (7):** boundary frames t=6.42 / 6.54 show the 0.12s cream
  fade actually softening the cut both ways — no banding, dots fade
  gracefully. Kept.
- **Dwell (8):** beat durations from snapped starts:
  2.55 / 2.02 / 1.91 / 3.49 / 3.28 / 4.13 / 2.82s + 2.5s end card.
  Total file 22.72s (probe) = VO 20.2s + end hold. Key line (beat 4) and
  end card are long holds as storyboarded.
- **Elements (6):** present after their timers, absent before (checked at
  mids vs fracs): beat-1 pill stack builds in rhythm; beat-4 boxes 1–2 +
  arrow visible at mid, box 3 timed later by design; beat-5 box/tick/pill
  sequence intact.
- **CTA (9):** end card — "Start with a free review." / rust rule /
  **easywurld.com.ng/free-review** / "Free 3-point review of your website."
  — legible at montage scale, strip all-green, consistent with the real
  free-review offer.
- **Narration facts (2):** tightened VO silence profile — no gap above
  0.42s anywhere (remaining 0.36–0.42s gaps are natural sentence pauses).
  Beat starts snapped to pauses: [0, 2.55, 4.57, 6.48, 9.97, 13.25, 17.38].
- **Language & claims:** pure English in every caption, pill, box, strip
  label and card; no invented achievements, figures or guarantees.

## Could NOT verify (honest limits)

1. **Voice naturalness** — whether voice-01 sounds human or robotic, and
   whether emphasis lands on the right words, cannot be judged from frames
   or silence stats. Needs a listen. (Verified only: timing, pause profile,
   duration.)
2. **Motion quality between sampled frames** — stills confirm endpoints of
   the rise/fade/bob/fade-transition animations, not easing smoothness.
   Dense-frame checks at one boundary looked clean; full judgement needs
   playback.
3. **Real phone readability** — captions are 62px on a 1080px canvas
   (≈5.7% of width) and the end-card URL is rust on cream; legible in
   frames, but not tested on a physical device.
4. **Audio mix by ear** — music ducking and −14 LUFS loudnorm are set in
   code; balance/levels not auditioned.
5. **Late-timed elements not sampled** — beat-4 box 3 ("3 · sales"), beat-5
   tick + "honest start" pill, and beat-6 pill fall after the sampled mids;
   verified by timer math (fracs × beat durations), not by frame. Recommend
   a full playback pass before posting.

## Production decisions executed with this pilot

- **Batch rendering scrapped:** batch-3 Drive zip trashed, index marks for
  JAN-03-S4…JAN-05-S3 reverted (catalogue back to 17/155 rendered). The
  index remains the source for later one-at-a-time production.
- **Motion refined (owner's "motion max" + Director's "intentional, not
  excessive"):** maximum purposeful motion — synced entrances, gestures and
  builds — with a subtle idle bob (±6px / 1.8s) and gentle cream fades.
  Recorded in `docs/brand-kit.md`.
- **Next films** (S02–S07, then index order) go through this same workflow,
  carrying each improvement forward: brief → storyboard → render → QC →
  fix → re-inspect → report.
