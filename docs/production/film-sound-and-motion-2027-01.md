# Film sound and motion — January 2027

Everything the finished film does besides the voice: the music bed, the sound effects and
the animation in the frames. Written down so S2–S5 are the same film five times, not five
experiments.

---

## 1. Music bed — classical, free, with proof

| Item | Value |
| ---- | ----- |
| Piece | Chopin, Nocturne in F major, Op. 15 No. 1 (1833) |
| Performer | Luke Faulkner (Musopen) |
| Recording licence | **CC0 1.0** — no fee, no attribution required, commercial use allowed |
| Composition | Public domain (Chopin died 1849) |
| File | `video/music/chopin-nocturne-op15-no1.mp3` |
| Proof | `video/music/CREDITS.md`, sources linked to the Commons file page and Musopen |
| Spare | Satie, Gymnopédie No. 1 — Robin Alciatore, public domain, same folder |

**Why this one:** solo piano, no vocal, no percussion, no lyric to fight the copy. It sits
in the same room as a professor talking — it does not try to be a "track".

**What the mix does to it** (`tools/video/build_audio.py`):

1. Enters at **6.0 s** into the piece, past the settling bars, and loops if the film runs long.
2. Measured, then placed a fixed distance under the voice: **12 dB**, computed per render
   from the voice's own integrated loudness. Never a guessed slider.
3. **Sidechain duck** keyed by the voice: threshold 0.025, ratio 6:1, attack 25 ms,
   release 420 ms. The bed steps back the instant a word starts and comes up in the pauses,
   which is why the pauses breathe instead of sitting in dead air.
4. Fade in 1.2 s, fade out 2.0 s, high-passed at 70 Hz so it keeps the phone speaker free.

Measured on JAN-01-S1: voice −18.1 LUFS integrated, music −29.8 LUFS raw, gain −0.3 dB
→ bed target **−30.1 LUFS**, i.e. **12 dB under the voice**. In the quiet 0.2–0.3 s pauses
the bed measures **−32 dB RMS** against a voice of **−13 dB** — present, never in front.

Source files are mono 22.05 kHz / 40 kbps proxies of the Commons originals. That is ample
for a bed this far down; if a richer master is wanted later, drop the Commons original in
and keep `CREDITS.md` honest.

---

## 2. Sound effects

Generated in code with ffmpeg — sine and noise, so there is no licence to track at all.

| Effect | Made from | Where | Level |
| ------ | --------- | ----- | ----- |
| `tick` | 1180 Hz sine, 55 ms, fast decay | every beat start, 9 in S1 | 0.055 |
| `whoosh` | pink noise 600–4600 Hz, 0.6 s | under the open (0.0 s) and the end card | 0.075 |

Rules that keep it from sounding like a phone game:

1. **A mark, not a beat.** The tick is a pencil touching paper — it accents the cut, it does
   not count time. Nothing repeats on a musical grid.
2. **No SFX on builds.** Boxes and pills already animate; a sound on each would fight the
   voice's own rhythm.
3. **Two whooshes per film, maximum** — the open and the close.
4. Levels are written as constants (`SFX_LEVEL`) and mixed before the master chain, so the
   loudness pass hears them the way the viewer will.

---

## 3. Motion in the frames

Static captions that fade in read as a slide deck. Each element now has its own entrance,
all of it rendered from code in `tools/video/render_prof.py`.

| Element | Motion | Timing |
| ------- | ------ | ------ |
| Caption | words land **one at a time**, each fading up 10 px | 0.55 s for the line |
| Rust keyword | underline **draws itself** left to right as the word settles | follows the word |
| Sketch box | dashed border **drawn on** as a path, then the words fade inside | border 0.42 s, text from 0.30 s |
| Keyword pill | **pops** — starts at 84 %, overshoots ~6 %, settles at 100 % | 0.60 s |
| Host | 5 px breathing bob, pose swap per beat | 2.2 s period |
| Strip | segment fills green behind, rust on the live beat | per beat |

All motion starts **0.45 s before** the element's scripted arrival, so it has finished
settling by the time the voice reaches the line it illustrates. Motion leads, voice lands.

---

## 3a. Lip sync — generated, not drawn

The host's mouth is **AI-generated artwork**, not a shape drawn over the portrait.

**How the states are made.** Each pose is generated **once, as a strip of three copies**
of the same character in a single image — mouth closed, part-open, wide — on white, with
gaps between them. Generating the three states *together* is the whole trick: the model
holds the face identical inside one drawing. Generating them separately re-draws the head
every time (measured: 1 % scale drift, fuller lips, different beard edge), and swapping
those would morph him frame to frame.

`tools/video/build_host_strips.py` then cuts the strip into three states and aligns each to
the closed one, anchored on the **head box**, not on the whole panel. Whole-panel matching
left 2–6 px of lateral drift, which is invisible in a still and reads as a twitch at 25 fps.
After head-anchored alignment all three states share one head box exactly.

**How it is driven** (`tools/video/mouth.py`): the finished mix is decoded to mono PCM and
measured in windows exactly one frame long (40 ms at 25 fps), so frame *N* sees the sound at
frame *N*. Each window becomes an RMS level between a gate at **−30 dB** (below it is the
piano bed, so the mouth closes in pauses) and **−10 dB** (wide open). Three states, no
interpolation, no morph.

**Asset set:** `video/host/host-{neutral,point,present}-m{0,1,2}.png` — nine images, three
poses × three mouths, one character. Old single-state portraits remain as the fallback if a
strip is missing.

Measured on S1: **827 frames** driven, silent frames closed, all three states in use.

## 4. What is still not in the film

- **SRT captions** — the burns are in-frame, but muted autoplay needs a subtitle file.
- **Music per record** — S1 uses the Chopin. S2–S5 should either share it (a series sound)
  or take the Gymnopédie for desk records; decide once, then keep it.
- **No motion on the end card** — it holds the URL for 2.5 s, deliberately still.
