# JAN27 D01 — REWORK RENDER (last generated script) — QA NOTES

Status: **RENDERED 2 Jan 2027 — owner review pending. Not published, not scheduled.**
Owner correction applied: *"Use the last script u generated now not this old one
before i gave u use that script and content and continue make it high quality."*
The old-Day-1-lines FILM 1 render (`production/day1-film1/`) is therefore
superseded for this slot and kept only as an archive draft.

## Script used (verbatim)
Last generated EIQE/STY rework, `production/month-plan/EIQE-STY-SCRIPT-REWORK.md` §C:
1. Your product post loaded. The offer did not.
2. The video hangs. The caption says: watch for details.
3. Someone on data closes it and looks for three things.
4. The offer. The conditions. A way to reach you.
5. In 2026, the ITU estimated 76% worldwide internet use.
6. Its Africa region: 42%. Not Nigeria. Not your buyers.
7. Those figures cannot tell you why one video stalled.
8. Put the real offer, conditions and contact route in text.
9. Open your own post with playback off. What can you read?

All nine lines ≤68 chars (44/53/53/46/54/53/52/57/56).

## Master
- File: `JAN27-D01-REWORK-1080.mp4` — 1080×1920, 30 fps, 48.71 s, 6,251,456 bytes
- Video H.264 High yuv420p 908 kb/s · Audio AAC LC 24 kHz mono 112 kb/s
- Full decode: **OK** · Loudness: mean −19.3 dB, max −3.4 dB
- Audio master (`d01-rework-audio-master.wav`): VOICE RMS −20.2 dBFS,
  MUSIC RMS −25.5 dBFS (original procedural bed, ducked under voice),
  SFX peak −10.6 dBFS, MASTER peak −3.3 / RMS −19.3 dBFS.
  Voice-00, nine clips measured into `timeline.json` (1460 frames).

## Visual QA (stills in `stills/`)
Footer-safe staging: kinetic text y≈322–402, subtitle band captionY 1580,
props within 72px sides / 150px top / 240px bottom (safe-guide still checked).
Presenter EW-PRESENTER-01 enters, plants, turns concerned→curious, points at
the stalled phone, the illustrative caption card, the three readable rows
(offer/conditions/contact appear in sequence), the two bounded ITU stat cards
(WORLD 76% / AFRICA REGION 42%, "Not Nigeria · Not buyers · not connection
quality" on screen), taps the phone so readable rows light up **while the video
panel stays "VIDEO MAY NOT LOAD"** (text is the fallback, not a magic fix),
then playback-off toggle + illustrative self-check ticks. Small Happy New Year
2027 graphic in the close only. No filler pacing; camera push-ins per beat,
wide zoom for the numbers, pull-back for the close.
Fixes after still review: three-row cards no longer clip off-screen during
their rise; kinetic phrase overlaps removed (L1/L9 timings aligned to speech);
L8 aiming corrected to the phone rows; toggle→checklist sequence separated so
the OFF state is seen before the checklist replaces it.

## Render command
```
cd production/engine && npx tsx render.tsx --composition d01rework --width 1080 \
  --no-sfx --audio ../d01-rework/d01-rework-audio-master.wav \
  --out ../d01-rework/JAN27-D01-REWORK-1080.mp4
```
Composition: `src/scenes/d01-rework.tsx` (+ Remotion registration `EasywurldD01Rework`).

## Evidence honesty
ITU figures are population estimates (world / ITU Africa region, 2026) — the
film says on screen they are not Nigeria and not buyers, and line 7 states they
cannot explain one stalled video. The product post, caption card and visitor
action are illustrative (labelled on screen); no client, result, price or
testimonial is invented. EIQE score 37/45 remains a provisional self-score;
release still needs owner approval of hook/CTA and a source re-check date.
