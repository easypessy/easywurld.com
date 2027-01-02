# EASYWURLD FILM-PRODUCTION SKILL — make a January film end-to-end
Repo skill v1.0 (2 Jan 2027). Source of truth for producing one 1080×1920 film
in this repo. Companion specs: `docs/brain/` (brand/evidence governance),
`production/month-plan/EIQE-STY-SCRIPT-REWORK.md` (script method),
`production/engine/README.md` (engine basics). When this skill and a newer
owner instruction conflict, the owner's latest instruction wins and this file
is updated in the same commit.

## 0. Non-negotiables (from the v1.0 production skill + owner corrections)
- 1080×1920, 30 fps, MP4/H.264 + AAC. Safe areas: 72px sides, 150px top,
  240px bottom; subtitle captionY = 1580. Footer-safe staging always.
- Presenter `EW-PRESENTER-01` (approved sheet `production/d01/presenter-reference-sheet.png`,
  Drive `1qYbcZvwTIAvUw8uic-514mfNOb3t3EDl`) enters, plants, turns, points at the
  *intended target*, taps for object response, returns to viewer. Never
  bottom-fixed, never static, never moves without a story reason.
- Approved voice: voice-00 adult male, calm/professional. Do not re-audition or swap.
- Meaningful unfolding action — no bullet dumps, no full narration as on-screen
  text (kinetic = short phrases only; subtitle band = short complementary line).
- Genuine or clearly labelled ILLUSTRATIVE/SAMPLE interfaces. Never invent
  clients, testimonials, results, prices, guarantees or statistics. Verify
  figures (e.g. ITU = population estimates, world/Africa region — never
  "Nigeria" or "buyers") and bound them on screen.
- Music bed (original/procedural, ducked under voice) + SFX tied to visible
  actions. Owner review before any publish/schedule. No spend.

## 1. Inputs before writing code
1. Calendar slot + hook direction: `production/month-plan/JAN27-5X-DAILY-CALENDAR.md`.
2. Script: nine lines, ≤68 chars each, tension → withhold → turn, ends on a
   check/question (no summary), one diagnostic CTA. Save as
   `production/<film>/SCRIPT.md` with char counts + evidence limits, status
   "owner approval pending" until the owner approves.
3. Verify every factual claim against `docs/brain/` site facts; label samples.

## 2. Voice + timeline (measured, never guessed)
1. Generate one `generate_speech` clip per line with `voice-00` → `<film>/vo/lineN.mp3`.
2. Measure each clip with the npm ffmpeg (`production/engine/node_modules/@ffmpeg-installer/linux-x64/ffmpeg`, Duration parse).
3. Build `<film>/timeline.json`: fps 30, scenes with `start`, `voiceEnd`,
   `end = voiceEnd+12`, `audio`, `text`, `durationSec`; totalFrames = last
   end − 12 + 45 tail. (Reference: `production/d01-rework/timeline.json`.)

## 3. Scene composition (React → SVG)
- New file `production/engine/src/scenes/<name>.tsx` exporting `*_LINES`
  (id/start/end/text copied from timeline.json), `*_TOTAL_FRAMES`, `*_TARGETS`
  (every pointing aim), `SUBTITLES` (short, complementary), and the Composition
  component following the `d01-rework.tsx` pattern:
  presenter keyframed X + walkPhase piecewise; pose state machine by frame;
  `pointAt` targets per beat; camera stages via `CameraRig.lerp`;
  kinetic texts timed *inside* their line (enter ~+8f, exit before next phrase —
  overlapping exit/enter ranges ghost; keep ≥6f gap).
- Reuse `Environment.tsx` components (Studio, Plinth, KineticText, Subtitle,
  VisitorGlyph, OfferCard, ChecklistCard, AutoplayToggle, NewYearGraphic,
  Camera/Rig). Local phone/card components go in the scene file.
- **Unlit states must be invisible**: rows/cards before their beat render at
  opacity 0 (not faint) — faint "future" text contradicts the story beat.
  Placeholder bars fade per-index as their row lights.
- Check every text fits its container (phone/card) in stills before rendering.
- Wire in: `Root.tsx` (composition `Easywurld…`) and `render.tsx`
  (`--composition <key>`, duration branch, facts line). Edit files with ONE
  atomic patch script (python replace with asserts) — never parallel edits to
  the same file (they clobber; caused a past `ReferenceError: sx`).

## 4. Audio master
- Copy the previous film's `build-audio.mts`, replace only: the cues array
  (steps at walk windows, clicks at taps/points, cards at card entrances,
  ticks at timer/checklist beats, reveal at rebuild/stat beats, zoom at camera
  stage starts, one chime at the close) and the output filename.
- Run: `cd production/engine && npx tsx ../<film>/build-audio.mts`
- Targets: VOICE RMS ≈ −20 dBFS, MUSIC ≈ −25 dBFS ducked, MASTER peak ≈ −3 dB,
  RMS ≈ −19 dBFS. The script prints all four; do not ship a master missing them.

## 5. Stills QA gate (before full render — mandatory)
Render 540px stills at every beat + one `--safe-guides` still, then *look*:
```
for f in <beats>; do npx tsx render.tsx --composition <key> --still $f --width 540 --out ../<film>/stills/f$f.png; done
```
Checklist: presenter aim lands on the intended object (not empty space);
no clipped/off-screen cards; no ghost kinetic overlaps; unlit UI invisible;
all text inside its phone/card; timer/checklist states match the narration;
safe guides clear. Fix with one atomic patch, re-render affected stills only.

## 6. Full render + technical QA
```
cd production/engine && npx tsx render.tsx --composition <key> --width 1080 \
  --no-sfx --audio ../<film>/<film>-audio-master.wav --out ../<film>/JAN27-<CODE>-1080.mp4
```
Then: ffprobe streams (1080×1920 h264, AAC), full decode (`-f null` → OK),
volumedetect (mean ≈ −19 dB, max ≈ −3 dB). Generate `<...>-captions.srt`
(9 cues at voice timings from timeline.json). Write `<film>/QA-NOTES.md`.

## 7. Package + notify
- Upload MP4 + SRT to shared Drive folder `15U5UX5SzQV4gbQE3hoWzDESDiit4h6qF`
  (label REVIEW; description states specs, evidence limits, not published).
- Append links/specs to START HERE `1KYV9pzr8bSjvUOi272Xq4691phNIGFV6sV0z6KiG6-k`.
- Commit SOURCE to this repo (engine scene + wiring, timeline, build-audio,
  vo clips, SCRIPT, QA-NOTES, SRT, skill/calendar updates). Binaries
  (MP4/WAV/stills) stay on Drive — do not bloat git. Push the current branch.
- Notify the owner (chat/Gmail) once, only after render + QA + upload succeed.
  Never claim "rendered" for an unrendered film; never publish/schedule.

## 8. Known pipeline facts
- Renderer: React → SVG → resvg → FFmpeg (Chromium unavailable: missing
  `libnspr4.so` libs — do not retry `@sparticuz/chromium`).
- `node_modules` is snapshot-excluded: rerun `npm install` in `production/engine` if missing.
- System ffmpeg absent: use the npm `@ffmpeg-installer/ffmpeg` binary via Node/python.
- One flagship produced film per calendar day in production order (D01 rework
  done; D02 homepage = `production/d02-homepage/`); the 5×/day calendar is
  planning/scripts — render slots in order unless the owner redirects.
