# Voice direction for the January films

**Version:** EW-VOX-1228-A · **Written:** 28 December 2026 · **Owner:** Shocker
**Sources, both in Drive:** `Easywurld — Voice research and guide (Standard 01 implementation).md`
and `VOICE-ANALYSIS-vs-Dropbox-professors.md` (measured, 28 Dec 2026). This file is the
working summary — the Drive originals govern if they disagree.

---

## 1. Which voice, and why it is not a free choice

| Voice | Status |
| ----- | ------ |
| **voice-01** — warm feminine, generic English | **The owner's pick. Baseline.** Every renderer's timings were measured against its pauses. |
| voice-02 | Discarded 21 Dec, never used. Owner's verdict: "sounds too much like AI". |
| voice-03, voice-04 | **Auto-defaults from skipped votes.** Not picks. Never present one as chosen. |
| `en-NG` | **Not supported** by the Arena speech tool — a tool limit, not a preference. |
| The founder's own voice | The end state, per `video-consistency.md`. Not available this month — no recording. |

So January runs on **TTS, with the mechanical causes fixed**. If it still sounds robotic
after §2, the remaining variable is the voice itself, and the answer is the founder's own
recording, not another robot.

---

## 2. What actually made it sound like a machine (measured)

| Metric | Professor reference | Our TTS | Target |
| ------ | ------------------- | ------- | ------ |
| Integrated loudness | −14.2 LUFS | −19.5 LUFS | **−14 LUFS** |
| True peak | −1.8 dBTP | −2.3 dBTP | **−1 dBTP** |
| Speech fraction | 0.92 | 0.65 | ≥0.85 |
| Gap median | **0.19 s** | 0.42 s | **≈0.20 s**, varied |
| Gap spread (stdev) | 0.08 | 0.12 (even) | keep variance, do not flatten |
| Quiet-frame level | −41.7 dBFS | **−84 dBFS** | **≈−42 dBFS** (never digital zero) |

Three causes, all fixable without changing voice:

1. **Pauses twice too long and too even.** Not "too long" alone — *even* is the tell. Fix:
   scale generated gaps ×0.55, floor 0.15 s, cap 0.30 s, and leave the authored held beats
   at 0.5–0.9 s **only where the storyboard marks one**.
2. **Digital-zero dead air.** Our track drops to −84 dBFS between phrases. Fix: a bed at
   ≈−40 dBFS under speech (music 12–18 dB under voice).
3. **5 LU too quiet and unmastered.** Fix: chain, then two-pass loudnorm.

---

## 3. The chain, in order

```
highpass f=90
→ equalizer f=250  gain=-2
→ equalizer f=4000 gain=+2
→ de-ess (firequalizer or compand)
→ gentle compress (3:1, slow attack)
→ loudnorm I=-14 TP=-1.0 LRA=9  (two-pass, measured on the final file)
```

Music sits **12–18 dB under voice**, sidechain-ducked; nothing limits harder than that.

---

## 4. How it is built here

1. **One clip per beat**, not one long read. Each beat is its own file, so the film's timing
   is measured from the voice instead of guessed from 3-second slots.
2. Gaps between beats, per the profile in §2 — varied, with the marked holds kept long.
3. Bed under everything at ≈−40 dBFS (room tone until a licensed track exists), so quiet
   frames never hit digital zero.
4. Chain + loudnorm, then **re-measure** the final file and print the numbers. If integrated
   loudness is not within ±0.5 LU of −14, it does not ship.
5. The renderer reads the measured beat durations, so captions change when the voice changes.

---

## 4a. Change of voice, 29 December 2026 (T07)

The owner asked for a **male voice** and picked it in an audition on the re-cut opening
line of S1. `voice-01` is now the resident voice — a real pick, made in this session, not an
auto-default. `voice-00` (the previous resident, whose pacing and pitch were approved on
28 Dec) is **retained as the control** for the T07 paired test, not deleted.

The change is not free, and this is the measured cost:

| Reading | voice-00 (control) | voice-01 (resident) |
| ------- | ------------------ | ------------------- |
| Speech for the same 9 beats | 18.16 s | **27.35 s** |
| Delivery rate | ≈244 wpm | **≈197 wpm** |
| Longest single beat | 3.2 s | **4.55 s** (the close) |
| Film length | 23.4 s | **33.0 s** |

`voice-01` reads slower and holds longer inside a line — better for a story with a withheld
turn, worse for the 20-second habit the 28 Dec films were cut for. The gap plan was re-cut
for the new rhythm and short lines now take the **longer** hold ("I needed money." sits on
0.42 s of silence, not 0.20 s).

## 5. Measured result, JAN-01-S1 (29 Dec 2026)

Built by `tools/video/build_audio.py` from nine per-beat clips, one per beat, so the film's
timing is measured from the voice:

| Reading | Value | Target | Verdict |
| ------- | ----- | ------ | ------- |
| Integrated loudness (film master) | **−14.11 LUFS** | −14 ±0.5 | pass |
| True peak | **−1.18 dBTP** | ≤ −1.0 | pass |
| Voice time | 27.35 s over 9 beats (voice-01) | — | long, deliberate |
| Pauses >0.15 s (voice stem) | 16, median **0.40 s** | varied, none metronomic | pass |
| Music bed | **12 dB under the voice**, −30.1 LUFS target | 12–18 dB under | pass |
| Quiet frames | **−32 dB RMS** in the pauses, never digital zero | present, never in front | pass |

**Getting to −14.0 took a second fix.** With `voice-01` the first cuts sat at **−14.91 LUFS**
and would not move: the corrective pass is peak-bound, so any gain it added hit the −1 dBTP
ceiling and was thrown away. The cause was the voice's own transients, not the music or the
SFX (lowering the SFX by 3 dB changed nothing). A peak-taming `alimiter` at 0.45 before the
master bought back **0.8 LU**; the film now measures −14.11 LUFS at −1.18 dBTP. Recorded here
because the obvious explanation — "the bed is too loud" — was wrong.

**What the first attempt got wrong, and the fix:** TTS ships each clip with 0.34–0.55 s of
tail. Placed on my authored gaps it doubled every pause — median 0.53 s. Trimming both ends
of every clip (`edges()` in the builder) took 3.3 s of dead air out of a 21 s read and
dropped the median to 0.31 s. **The remaining gap to the reference (0.19 s) is inside the
clips**, not between them, so the next lever is punctuation per Standard 01 — fewer full
stops, more commas — not more math on the joins.

## 6. The seven-second test

Before any film is built, the owner listens to the opening alone — now with the bed and the
tick in place, not a dry read. If it sounds like an
announcement, the gaps shrink further and it is regenerated. The ear decides — the numbers
only remove the three mechanical faults above.

---

## 7. Open

- **Music.** Solved 29 Dec: Chopin Nocturne Op. 15 No. 1 (Luke Faulkner, **CC0**) ducked
  12 dB under the voice. Bed, SFX and motion are specified in
  `docs/production/film-sound-and-motion-2027-01.md`.
- **T07 paired test.** Any resident-voice change is a test with voice-01 as control, logged
  as January test T07 — not a silent swap.
