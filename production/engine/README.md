# Easywurld — Code-driven Video Production Engine

Governing spec: `EASYWURLD_VISUAL_STORYTELLING_SKILL.md` v1.0 (master) + Implementation Companion v1.1 (gates).
Canonical presenter: `EW-PRESENTER-01`, approved by owner on 31 Dec 2026; reference sheet in the shared Drive folder and `../d01/presenter-reference-sheet.png`.

## What is implemented
- `src/Presenter.tsx` — articulated 2D/2.5D vector presenter built from forward-kinematic joints (walk cycle with weight shift and arm counter-swing, idle breathing, point, pointLow, gesture/explain, tap, concerned, pleased) and five expressions. `pointAt={{x,y}}` aims the right arm, gaze and lean at a specific world-space object or UI element; `expressionOverride` sets the exact expression for a beat. Can be placed, scaled, flipped, and moved anywhere in the frame.
- `src/Environment.tsx` — beige studio, plinth, stalled-video phone with visible response to interaction, unfolding offer card, clearly labelled illustrative interface demo with a responsive button, kinetic typography, phone-safe subtitles, and a dolly/pan camera rig.
- `src/motion.ts`, `src/theme.ts` — deterministic easing, keyframe interpolation, brand palette and 9:16/30fps constants.
- `src/scenes/proof.tsx` — 10-second proof composition plus exported shot blueprint, SFX cues and subtitle cues.
- `src/Root.tsx` — Remotion `<Composition>` registration using the same components.
- `render.tsx` — headless render pipeline: React → static SVG → resvg (Lora + Inter woff2) → raw RGBA frames → static FFmpeg → H.264/AAC MP4; supports stills (`--still`), narration import (`--audio`), procedural SFX, and subtitle toggle.

## Exact render commands
```bash
cd production/engine
npm install                      # node_modules is not persisted between sandboxes
# Full D01 remake (6 scenes, 1650 frames / 55.0s, 1080x1920, 30fps):
npx tsx render.tsx --composition d01 --width 1080 --no-sfx \
  --audio ../d01/d01-audio-master.wav --out ../d01/JAN27-D01-FINAL-1080.mp4
# --no-sfx avoids doubling: d01-audio-master.wav already mixes voice-00 narration,
# the original restrained ambient pad, and quiet procedural SFX.
# Approved 10s proof:
npx tsx render.tsx --width 1080 --audio ../d01-proof-narration.mp3 --out ../d01-proof-1080-voiced.mp4
# single still for visual QC (add --safe-guides for 72/150/240px border check):
npx tsx render.tsx --composition d01 --still 1520 --width 1080 --safe-guides --out ../d01/check.png
```
Dependencies installed from npm: `react`, `react-dom`, `@resvg/resvg-js`, `@ffmpeg-installer/ffmpeg`, `remotion`, `@remotion/renderer`, `@sparticuz/chromium`, `tsx`, `typescript`, `@types/react`, `@types/react-dom`.

## Environment facts and honest limits
- FFmpeg (static, `N-47683-g0e8eb07980`, libx264 + native AAC) is bundled via `@ffmpeg-installer/ffmpeg`; no system FFmpeg was present.
- Remotion packages are installed, but Chromium from `@sparticuz/chromium` fails to start: `libnspr4.so: cannot open shared object file`. Therefore the tested render path is React → resvg → FFmpeg, not Remotion/Chrome. The Remotion entry point is included for an environment with the required system libraries.
- First encoded proof was caught with swapped RGBA/BGRA channels (beige rendered blue); fixed to `-pix_fmt rgba`, re-rendered and re-inspected from decoded MP4 frames.
- Gate 2 voice (`voice-00`) was approved by the owner. Full D01 audio (`../d01/d01-audio-master.wav`) mixes six separately generated narration clips, an original procedurally generated restrained ambient pad, and quiet procedural SFX; no third-party music license is claimed.

## QA of `../d01-proof-v1.mp4` and `../d01-proof-voiced.mp4`
- Proof v1 (SFX only): 720×1280 (9:16), 30 fps, 10.02 s, H.264 High yuv420p + AAC LC 44.1 kHz mono, 1,367,557 bytes.
- Proof voiced (voice-00 + SFX, 720p): 720×1280, 30 fps, 10.04 s, H.264 High yuv420p + AAC LC 24 kHz mono, 1,444,803 bytes; full decode check passed.
- Proof voiced 1080p (`../d01-proof-1080-voiced.mp4`, current): 1080×1920 (v1.0 default), 30 fps, 10.04 s, H.264 High yuv420p + AAC LC 24 kHz mono, 2,270,685 bytes; full decode check passed. Corrected target-aimed pointing, explicit plant/turn/concerned-curious beat, and verified safe-area borders (`--safe-guides`: 72px sides, 150px top, 240px bottom).
- Full decode check (`ffmpeg -v error -i ... -f null -`) passed with no errors.
- Decoded frames at 0.7 s, 2.3 s, 4.3 s, 6.5 s and 8.8 s were extracted and visually inspected: presenter enters with a walk cycle, points at the stalled video, taps it and the offer rows illuminate, camera transitions to the labelled illustrative interface while the presenter stays in scene and gestures toward it, then pulls back to the takeaway.
## Full D01 QA (`../d01/JAN27-D01-FINAL-1080.mp4`, FINAL v2)
- 1080×1920, 30 fps, 55.04 s, H.264 High yuv420p + AAC LC 24 kHz mono 114 kb/s, 6,996,626 bytes; full `ffmpeg -v error -i ... -f null -` decode OK; no black frames; audio mean -19.0 dB, peak -3.0 dB.
- Six scenes (`src/scenes/d01.tsx`, timing in `../d01/timeline.json`), motivated presenter movement only (entrance, card reveal, closing step), no idle bob while planted, target-aimed pointing, short sound-off readable phrases, short subtitle cues at `captionY 1580`, and a small restrained Happy New Year 2027 badge in the final scene.
- Audio master (`../d01/build-audio.mts`): original background music (warm pad + bass + muted pluck pulse, ducked 30% under narration; music RMS -25.5 dBFS vs voice RMS -19.8 dBFS) + procedural SFX (peak -11.8 dBFS) tied to steps, zoom-outs, taps, card floats, interface reveal, toggle, checklist ticks and New Year chime.
- Quiet beat in D01-2 (frames 123–230) is now a deliberate wide camera zoom-out with the presenter planted, followed by a push-in to inspect the dashed rows.
- Safe-area guides verified (72px sides, 150px top, 240px bottom); decoded MP4 frames inspected; no headline/badge or arm/interface copy overlap.
- Uploaded to shared Drive folder `15U5UX5SzQV4gbQE3hoWzDESDiit4h6qF` as FINAL v2 (`1XpvUPSu9NUbvxdvKJJqvyv-xqrgV31_t`); full script/storyboard/QA Doc and timed SRT also uploaded. Not published, scheduled, or monetised.
- Not yet verified: human playback of the audio on phone speakers.
