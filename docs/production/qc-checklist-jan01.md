# Final quality-control checklist — January pack (JAN-01)

**Created:** 29 December 2026. **Applies to:** every film in the January pack, starting with
JAN-01-S1. **Who runs it:** Arena runs every row marked **A**; the owner signs every row marked
**O**. A film ships only when **every row is PASS and every O row is signed**. A row that
cannot be run is marked **NOT RUN**, which is not a pass.

This checklist does not replace the story sheet gate
(`06_WORKFLOWS_AND_SOPS/story-sheet-gate.md`) — it is what is run *after* the gate opens.

---

## Stage 0 — Permission

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 0.1 | Owner has approved **the content** of this film — not the framework, not the format | O | **Not signed** |
| 0.2 | `story.approved: true` set in `build_pack_jan01.py`, pack rebuilt | A | **false** — gate holds |
| 0.3 | Distribution permission for this film exists, in words | O | **Not given** |
| 0.4 | If the film uses a client, written permission is on file | O | n/a for S1 (founder's own story) |

**If any Stage 0 row is not PASS, stop. Nothing below is run.**

---

## Stage 1 — Story (the ten checks, skill §7)

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 1.1 | Every visual maps to exactly one real beat; no filler | A | PASS (9/9) |
| 1.2 | Only what the founder or the sourced evidence actually did | A | PASS |
| 1.3 | The film is retold in one sentence, and it is written on the sheet | A | PASS |
| 1.4 | Hook is beat 1, ≤14 words, and lands with the sound off | A | PASS (9 words) |
| 1.5 | Frame matches length (one of the 14; PASTOR never in 30 s) | A | PASS (six-sentence) |
| 1.6 | Loop planted in the first third, closed at the payoff, film stops there | A | PASS (beat 6 of 9) |
| 1.7 | Payload matches the hook family | A | PASS (A — reversal corrected) |
| 1.8 | Something new every 6–8 seconds | A | PASS |
| 1.9 | Numbers labelled, local, sourced **on screen** | A | PASS (NBS/SMEDAN, NCC Oct 2026) |
| 1.10 | Anything failing is listed, not hidden | A | PASS — list carried on the sheet |

---

## Stage 2 — Honesty

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 2.1 | No invented client, result, timeline, quote or statistic | A | PASS |
| 2.2 | No guaranteed outcome (sales, rankings, leads) | A | PASS |
| 2.3 | Data from another country not stated as ours | A | PASS |
| 2.4 | Vendor datasets not presented as universal truth — limitations kept in the same document | A | PASS (skill §8) |
| 2.5 | “Illustrated scenes. Real story.” held on screen ≥2 s | A | To verify on the approved render |
| 2.6 | No generated image presented as a photograph of a real event | A | PASS (illustration only) |

---

## Stage 3 — Audio

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 3.1 | Voice is **male** (`voice-01`) | A | PASS |
| 3.2 | Voice regenerated **after** content approval — no pre-gate take reused | A | **Pending approval** |
| 3.3 | No lip sync, no mouth movement of any kind | A | PASS (removed, never returns) |
| 3.4 | Music licence proof filed (`video/music/CREDITS.md`) | A | PASS (Chopin, CC0 1.0) |
| 3.5 | Bed ducked ~12 dB under the voice, measured not assumed | A | PASS |
| 3.6 | Master −14 LUFS integrated, ≤ −1 dBTP | A | PASS (−14.10 / −1.22 on pre-gate master, to re-measure) |
| 3.7 | Watched with headphones once, end to end, for clicks and cut-offs | O | **Not run** |

---

## Stage 4 — Picture and legibility

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 4.1 | 1080×1920, 25 fps, H.264, plays natively on LinkedIn | A | PASS |
| 4.2 | Captions burned in, large, from frame one | A | PASS |
| 4.3 | Caption band position agrees with Course 12 M8 (top quarter) | O | **OPEN — y=300 px, conflict F9** |
| 4.4 | Type ≥32 px; contrast ≥4.5:1, checked compressed and on a cheap phone | A | To verify on approved render |
| 4.5 | Nothing essential in the bottom 25% or right 12% | A | To verify on approved render |
| 4.6 | The 120 px second-3 test: can you tell what it is about? | O | **Not run** |

---

## Stage 5 — The phone test (the owner's, and only the owner's)

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 5.1 | 2–3 people from the audience watch, **sound on, on a phone** | O | **Not run** |
| 5.2 | Recorded: who watched, on what, whether they watched to the end | O | **Not recorded** |
| 5.3 | Their reaction decides — not the numbers, not Arena's opinion | O | — |

---

## Stage 6 — Delivery

| # | Check | Who | State |
| - | ----- | --- | ----- |
| 6.1 | File uploaded to the Drive folder and the link returned | A | **Not done** (blocked) |
| 6.2 | Timings JSON and production sheet filed beside it | A | Sheet exists; timings from pre-gate render only |
| 6.3 | Caption, first comment and CTA approved with the film | O | **Not approved** |
| 6.4 | Nothing published, scheduled or sent to anyone | A | Held |
| 6.5 | Acceptance numbers recorded after 7 days (3-second hold, completion) | A | After publication |

---

## Sign-off

```
Film:            JAN-01-S1
Arena stages 1–4:  PASS except 2.5, 4.4, 4.5 (verifiable only on an approved render)
Open items:        4.3 caption band (owner), 3.7 headphone listen (owner)
Owner stage 0:     NOT SIGNED
Owner stage 5:     NOT RUN
Verdict:           BLOCKED — not approved, not published
```

**One rule above all the rows:** a checklist that is filled in from memory is worse than no
checklist, because it looks like evidence. Every PASS above was produced by running something.
Where nothing was run, the row says NOT RUN.
