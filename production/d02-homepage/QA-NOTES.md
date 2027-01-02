# JAN27 D02 S1 — "Your homepage in five seconds" — QA NOTES

Status: **RENDERED 2 Jan 2027 — owner review pending. Not published, not scheduled.**
Script v1 (`SCRIPT.md`) built from the calendar hook direction; owner approval of
hook/CTA still required before publication.

## Master
- File: `JAN27-D02-HOMEPAGE-1080.mp4` — 1080×1920, 30 fps, 41.51 s, 5,214,307 bytes
- Video H.264 High yuv420p 888 kb/s · Audio AAC LC 24 kHz mono 111 kb/s
- Full decode: **OK** · Loudness: mean −19.4 dB, max −3.2 dB
- Audio master (`d02-audio-master.wav`): VOICE RMS −20.5 dBFS, MUSIC RMS −25.4 dBFS
  (original procedural bed ducked under voice), SFX peak −7.9 dBFS,
  MASTER peak −3.2 / RMS −19.4 dBFS. Voice-00, nine clips measured into
  `timeline.json` (1244 frames, 12f gaps, 45f tail).

## Visual QA (stills in `stills/`: f20,90,180,310,450,590,720,860,980,1140,1220 + f860-safe)
- Silent first screen is honest: logo + menu + placeholder bars only. Unlit
  rebuilt rows render at opacity 0 (fixed after still review — faint ghost text
  and a wrong-length "WhatsApp" value overflowing the phone were removed).
- Five-second timer ring runs 5s→0s over the silent screen; visitor glyph taps
  and leaves in L6; presenter concerned/withdrawn beat before the fix.
- L4 question cards and L5 dashed answer rows unfold in sequence; pointing
  windows aligned to card settle times (f450/f590 re-checked).
- Rebuild (L7 tap → rows light in sequence; L8 gold-hot contact button with the
  owner's published number 0905 069 0837 on a SAMPLE-labelled homepage).
- L1/L9 kinetic text overlaps removed (first phrase exits before second enters).
- Footer-safe staging: kinetic y≈322–404, subtitle captionY 1580, props inside
  72px sides / 150px top / 240px bottom (safe-guide still checked).
- Small Happy New Year 2027 graphic in the close only.

## Render command
```
cd production/engine && npx tsx render.tsx --composition d02 --width 1080 \
  --no-sfx --audio ../d02-homepage/d02-audio-master.wav \
  --out ../d02-homepage/JAN27-D02-HOMEPAGE-1080.mp4
```
Composition: `src/scenes/d02-homepage.tsx` (registered `EasywurldD02Homepage`).

## Evidence honesty
Homepage is labelled SAMPLE/ILLUSTRATIVE; visitor behaviour is an abstract
glyph; no client, result, price or statistic is invented. "Five seconds" is a
viewer self-check, not measured data. Only verified fact used: published
WhatsApp/phone number.
