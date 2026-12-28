# Voice Analysis — Dropbox professor reference vs ours (measured, 28 Dec 2026)

Method: extracted audio from `AhaTok_pro.glitch_70ae7120-..._.mp4` (Dropbox
root, 19,192,704 B) and from our S01 TTS files; 16kHz mono; 10ms RMS frames;
silence = below −38 dBFS for ≥0.15s; loudness via ffmpeg `loudnorm` first
pass. Same script both sides (`tmp/voice-analysis/analyze2.py`). I cannot
hear timbre the way you can — these are the measurable correlates of
"robotic", and they point the same way your ear does.

## Results

| Metric | Professor ref (Dropbox) | Ours raw TTS (voice-01) | Ours tightened |
|---|---:|---:|---:|
| Duration | 348.31s | 22.00s | 20.20s |
| Integrated loudness | **−14.2 LUFS** | −19.5 LUFS | −19.4 LUFS |
| True peak | −1.8 dBTP | −2.3 dBTP | −2.3 dBTP |
| Speech fraction | 0.92 | 0.65 | 0.71 |
| Gaps ≥0.15s (count) | 61 | 17 | 17 |
| Gap median | **0.19s** | 0.42s | 0.29s |
| Gap mean / stdev | 0.21 / 0.08 | 0.41 / 0.12 | 0.31 / ~0.09 |
| Gap range | 0.15–0.61s | 0.16–0.62s | 0.16–0.42s |
| Quiet-frame level (p50) | **−41.7 dBFS** | **−84.1 dBFS** | −84 dBFS |
| Voiced level p50 | −19.1 dBFS | −18.3 dBFS | −18.4 dBFS |

## Why ours sounds robotic (three measurable causes)

1. **Pauses >2× too long and too even.** The professor breathes in short
   0.15–0.25s gaps and only occasionally holds (0.3–0.6s at real beats).
   Our TTS inserts metronomic ~0.4s pauses at every punctuation mark, so
   the delivery drags like an announcement. My earlier "tightening"
   (cap everything to 0.22s) didn't fix this — it replaced long-even with
   short-even. Evenness is the robot tell, not length alone.
2. **Digital-zero dead air.** Between our phrases the level drops to
   −84 dBFS (absolute silence). The reference never drops below ≈−42:
   room tone and a low music bed keep the track alive under every breath.
   Dead air between phrases is what ears register as "machine".
3. **5 LU too quiet, unmastered.** Ours sits at −19.5 LUFS vs the
   reference −14.2 — exactly the Routing Index target (−14 LUFS /
   −1 dBTP). Quiet + flat on phone speakers reads as lifeless. No EQ
   chain (HP <90Hz, trim ~250Hz, lift ~4kHz, de-ess, gentle comp) was
   ever applied to the pilot; the Routing Index already required it.

## Targets for S01 v2 narration (add to QC gate)

- **Loudness:** −14 LUFS integrated, −1 dBTP, measured on the final file
  (two-pass loudnorm or gain-to-target verified by re-measure).
- **Gap profile:** default phrase gaps median ≈0.2s — *scale* generated
  gaps (×~0.55, floor 0.15s, cap 0.30s) to preserve natural variance;
  **authored held beats exempt**: only where the storyboard marks them
  ("vision —→ *need*", ellipsis before "customers"), held at 0.5–0.9s
  per Voice Direction Standard 01. This supersedes both earlier rules
  (cap-all-0.22 and cut-only->1.0s).
- **No digital zero:** music/room-tone bed under speech at ≈−40 dBFS in
  gaps (music 12–18 dB under voice per Routing Index), so quiet frames
  sit near −42 dBFS like the reference.
- **Audio chain:** Routing Index chain applied before loudness normalize.
- **7-second test:** owner listens to the opening alone; announcer-like =
  regenerate/shrink gaps further before building the film.
- **Casting:** owner ear decides. Options in order of human-ness:
  (a) founder records own voice (Standard 01 §6 tips — this is what the
  Dropbox creators do; note the ref is a 348s long-form lecture voice,
  human throughout); (b) best TTS voice from audition + the pacing fixes
  above. voice-03 and voice-04 are auto-defaults from skipped votes,
  **not** owner picks. Test file generated 28 Dec: `tmp/voice/test-v04-opening.mp3`
  (Standard-01-shaped opening, voice-04) uploaded to Drive for the ear test.

## Unverifiable by measurement
Timbre warmth, accent fit and "human-ness" beyond pause/loudness profile
need the owner's ear. The metrics above remove the three mechanical causes;
if it still sounds robotic after that, the remaining variable is the voice
itself → option (a) recording becomes the recommendation.
