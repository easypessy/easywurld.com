# Production sheet — JAN-01-S1

**THE STORY** · 2027-01-01 · Friday · slot 1 · 07:30  
**Status: BLOCKED.** Framework approved with conditions 29 Dec 2026. **Content not approved. Not distributed, not published.**

---

## 1. Why this is blocked — the exact reasons

| # | Reason | Evidence | Who clears it |
| - | ------ | -------- | ------------- |
| 1 | The gate itself. `story.approved` is `false`, so the renderer refuses. | `python3 tools/video/render_prof.py JAN-01-S1` → exit 1, "JAN-01-S1 is BLOCKED: its story sheet has no owner approval." | Owner, by content approval — not framework approval |
| 2 | **Your approval of 29 Dec was of the framework (14 frames, 44 hooks, validation rules), and said so explicitly: "not approval of the actual content".** | Your message, 29 Dec | Owner |
| 3 | An open contradiction between the curriculum and the renderer: Course 12 M8 keeps text clear of the top quarter; the renderer draws captions at **y = 300 px** (inside it). | `render_prof.py:265` vs `course-12-design-principles.md` M8; cross-reference check F9 | Owner decides: move the band, or record an exception |
| 4 | The phone test — 2–3 audience people, sound on, on a phone — has not been run. | story-sheet-gate.md §4 | **Yours.** Arena cannot do it |
| 5 | No distribution permission exists. Nothing is uploaded or posted. | Your condition 6 | Owner |

**Also true, and stated so nobody assumes otherwise:** a film file exists at `docs/renders/JAN-01-S1.mp4` (33.07 s, 2.2 MB). It was rendered **before** the gate existed. It is a pre-gate artefact: it does not carry this approval, it is not to be distributed, and it will be re-voiced and re-rendered if and when content is approved.

---

## 2. The story on one page

**Premise.** A founder with no salary and one laptop, looking for the thing people always pay for.

**Turning point.** Getting customers was never the hard part. Being understood in ten seconds is.

**Retell in one sentence.** A broke founder looked for what people always pay for, found customers, and discovered the real shortage is being understood in ten seconds.

**Frame.** six-sentence — skill §2, frame 1 (causal-complete). Chosen because the founder's own admission is the cheapest true hook we own.

**Hook.** contradiction of self · family A (contradiction and tension) · 9 words, spoken as beat 1: “I started Easywurld for the least romantic reason possible.”

**Loop.** why would a founder admit that, and what did it teach him?

**Payoff at.** beat 9 of 9 (~83%) — “being understood in ten seconds is scarce”  
**Interrupt (the turn).** beat 6 of 9 (~50%) — “getting them was never the hard part”

**Micro-hooks.** cut at 4.7s (the laptop), customers at 11.4s, the two numbers at 18.5s, reversal at 22.7s, payoff at 25.3s

**Payload owed.** A: the reversal corrected — being seen is cheap, being understood is scarce

---

## 3. Beat sheet — narration, visual, pose, timing

| # | Start | Len | Narration (as spoken) | On screen | Pose | VO |
| - | ----- | --- | --------------------- | --------- | ---- | -- |
| 1 | 0.00s | 3.09s | I started Easywurld for the least romantic reason possible. | STARTED | neutral | `vo/s1-b1.mp3` (pre-gate) |
| 2 | 3.39s | 0.92s | I needed money. | NEEDED MONEY | neutral | `vo/s1-b2.mp3` (pre-gate) |
| 3 | 4.73s | 3.19s | No salary waiting. One laptop. Nothing else. | ONE LAPTOP | point | `vo/s1-b3.mp3` (pre-gate) |
| 4 | 8.18s | 2.96s | So I went looking for the thing people will always pay for. | THE QUESTION | present | `vo/s1-b4.mp3` (pre-gate) |
| 5 | 11.38s | 3.51s | Customers. Every single time, customers. | CUSTOMERS | point | `vo/s1-b5.mp3` (pre-gate) |
| 6 | 15.29s | 2.92s | Then I found out that getting them was never the hard part. | HARD PART | present | `vo/s1-b6.mp3` (pre-gate) |
| 7 | 18.51s | 3.92s | Forty million small businesses here. Six in ten on broadband. | 40 MILLION | neutral | `vo/s1-b7.mp3` (pre-gate) |
| 8 | 22.69s | 2.29s | Being seen is cheap now. You can buy it. | SEEN IS CHEAP | neutral | `vo/s1-b8.mp3` (pre-gate) |
| 9 | 25.32s | 4.55s | Being understood in ten seconds is scarce. That is all I work on. | UNDERSTOOD | point | `vo/s1-b9.mp3` (pre-gate) |

**Film length** 33.07 s · **audio** 30.57 s · **end hold** 2.5 s.

**On-screen numbers, with their sources burned in from the element plan:**

- `40,000,000 SMALL BUSINESSES · NBS/SMEDAN`
- `6 IN 10 ON BROADBAND · NCC OCT 2026`
- `SEEN IS CHEAP`
- `UNDERSTOOD IN 10 SECONDS`

So the source is on screen, not only in the caption: NBS/SMEDAN and NCC October 2026 are both drawn. That answers the earlier open item.

---

## 4. Audio

| Element | State | Detail |
| ------- | ----- | ------ |
| Voice | Male, `voice-01` | 9 beat files exist from the pre-gate render. Re-synthesised after content approval, not reused silently. |
| Music bed | **Done, licensed** | Chopin Nocturne Op. 15 No. 1, Luke Faulkner (Musopen), recording **CC0 1.0**, composition public domain. Proof: `video/music/CREDITS.md`. Ducked 12 dB under the voice. |
| SFX | 1 tick, 2 whooshes | Generated, not library samples. |
| Master | −14 LUFS integrated, −1 dBTP | Measured per render at −14.10 / −1.22 on the pre-gate master. |

---

## 5. Render and delivery

| Item | Value |
| ---- | ----- |
| Frame | 1080 × 1920, 25 fps, H.264 |
| Caption band | y = 300 px — **open conflict with Course 12 M8**, see reason 3 |
| Honesty label | “Illustrated scenes. Real story.” held on screen |
| Host assets | `host-neutral`, `host-point`, `host-present` in use. `host-*-m{1,2}` and `gen-strip-*` are unused, awaiting your approval to delete |
| Reading guide | `docs/production/story-sheets/JAN-01-S1-nine-beats.md` — why nine, what each beat does |
| Destination | Google Drive folder `1pQkQ7hUXOfYrvd_V9aROG9Ba2RCywkfp` — only after approval |
| Distribution | **None.** No upload, no scheduling, no link to anyone |

---

## 6. Checks against the ten

1 visual per beat — **pass** (9/9) · only what the founder did — **pass** · retold in one sentence — **pass** · hook is beat 1, 9 words, works muted — **pass** · frame matches length — **pass** · loop planted at beat 1, closed at beat 9 (83%), film stops after it — **pass** · payload matches family A — **pass** · something new every 6–8 s — **pass** (cuts at 4.7, 11.4, 18.5, 22.7, 25.3 s) · numbers labelled and local — **pass, on screen** · failures listed rather than hidden — **this section.**

**Still failing:** no retention data of our own; the founder is the only witness except beat 7's two figures; the phone test is not done; the caption-band question is open.


Full sign-off list: `docs/production/qc-checklist-jan01.md`.

---

**What clears this:** your word on the content of these nine beats. On that word: re-voice (male), re-mix, re-render, QC sheet run, and the file goes to Drive as a link. Nothing else happens.
