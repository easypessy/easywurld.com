# Easywurld video style — PROFESSOR STYLE (current, user-directed 2026-12-27)

User instruction: "just copy the professor style on dropbox". Studied
frame-by-frame from the two Dropbox `AhaTok_pro.glitch_*.mp4` videos
(5:48 AP-department tutorial + 2:48 jobs tutorial; landscape originals,
grammar adapted to our 9:16). Supersedes both the sprite-over-photo proof
(rejected) and the full-bleed illustrated-scene version.

## Grammar copied from the professor videos

1. **Dotted cream paper background** — plain warm cream with a subtle dot
   grid. No scenes, no photos.
2. **Anchor host, bottom-left, bust-up** — same cartoon character in every
   frame, mostly still, occasionally swapping pose (point / open-hands
   present). Ours: the Easywurld founder (short black hair, deep green tee)
   keyed from generated bust portraits (`host-{neutral,point,present}.jpg`
   → `sprites-host/*.png`).
3. **Progress strip on top** — black bar with numbered/labelled segments;
   done = green, active = rust, upcoming = dim. Ours carries per-beat labels
   (S01: MONEY · BACKUP · NA NEED · LOOKING · CUSTOMERS · START · NEXT).
4. **Big captions with rust keywords** — the spoken line in large type in the
   upper zone (where the eyes rest), key words picked out in rust #9E4E2C.
   Pidgin lines set entirely in rust. Beat 1 gets the oversized title
   treatment like the reference openings.
5. **Elements build piece-by-piece** — hand-drawn sketch boxes (jittered ink
   borders, dashed rust variant), black keyword pills, arrows and tick marks
   fade in mid-beat, timed to the narration phrase they illustrate
   (e.g. S01 beat 5 builds the professor's map: 1 customers → 2 marketing →
   3 sales). Screenshot-style inserts in the reference become our sketch
   boxes (no real screenshots — nothing fabricated).
6. **Close** — same dotted paper, host pointing, oversized close line, rust
   rule, `easywurld.com.ng/free-review`, held 2.5s. Progress strip shows all
   segments complete.

## Motion + timing (user feedback 2026-12-27: "it should move")

- **Element entrances animate**: slide-rise (56px, ease-out cubic) + fade over
  0.45s; caption sentence rises 24px + fades 0.3s at each beat start.
- **Host idle bob**: gentle ±5px sine sway (2.2s period) via overlay
  expression — frame is never fully static. Pose swaps still cut per beat.
- **Timer scheduling** (`timer_clamp`): builds appear on a timed plan —
  minimum 0.30s between builds, last element guaranteed ≥1.15s dwell on
  screen before the beat cuts.
- **Voice pacing**: VO silences >0.45s tightened to 0.22s (`S01-tight.mp3`,
  25.5s→22.7s), and beat starts snap to the nearest natural phrase pause in
  the voiceover (`snap_starts`) so text changes land with the speech.

## Production

- Renderer: `tools/video-week1/render_prof.py` — beat timings scaled from
  `stories.json` `at[]` to the actual voiceover; pad music sidechain-ducked;
  loudnorm −14 LUFS; H.264/AAC faststart (identical audio chain throughout).
- Per-story choreography lives in three dicts in the renderer:
  `STRIP_LABELS` (top strip words), `RUST_WORDS` (highlighted caption words),
  `beat_elements()` (mid-beat builds), `HOST_POSE` (gesture per beat).
  S01 is fully choreographed; S02–S07 and January posts need their dicts
  written per story (base frame works without elements, builds are the
  professor signature — budget for them).
- Proof: S01 professor-style rendered + frame-verified 2026-12-27
  (`tmp/prof-proof/s01-i-needed-money-prof.mp4`, Drive January folder).

## Notes / limits

- Reference videos are 16:9; ours is 9:16 — grammar copied, proportions
  re-laid-out (host bottom-left, captions upper third, builds centre).
- Host pose changes are cuts, not animation (matches the reference, where
  the host is near-static with occasional gesture swaps).
- The January calendar's `Cartoon_Action` column wording (older sprite era)
  gets refreshed per week at production time.
- Earlier styles (`render_cartoon.py` sprites, `render_2d.py` illustrated
  scenes, `illus-*.jpg`) remain in the repo for reference only.
