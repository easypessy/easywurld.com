# Addendum B — Storytelling, Engagement and Design
## Part 3 — Design reference

**Status:** v1, 29 December 2026. Written because Courses 02, 03, 05, 09 and 12 cite this
part and no file existed. **Reference document, not a course.** It does not replace Course 12
(design principles) or Course 02 M4 (visual system). When they disagree, the course wins and
this file is corrected.

**Cited by:** Course 02 M4 · Course 03 · Course 05 · Course 09 · Course 12.

**The one constraint everything below serves.** The viewer is on a phone, in daylight, muted,
for two to three seconds, with the sound off and one thumb moving. Design for that person.
Every rule here is a consequence of that sentence.

---

## 1. Type, and the only three sizes that matter

| Role | Size at 1080×1920 | Line length |
| ---- | ----------------- | ----------- |
| **Caption (burned in)** | 64–76 px, weight 600–700 | 2 lines maximum |
| **Emphasis** (the one number, the one word) | 120–160 px | 1–3 words |
| **Label** (source, "Illustrated scenes. Real story.") | 32–36 px, weight 500 | 1 line |

Rules:

1. **Never smaller than 32 px at 1080 wide.** That is the floor at which it survives
   compression and a cheap screen.
2. **Two lines maximum, then the text changes.** A caption that wraps to a third line is
   being read, not glanced at — and glancing is all we get.
3. **Sentence case, not capitals**, except a label or a single shouted word. All-caps
   paragraphs are slower to read, and speed is the whole budget.
4. **One typeface family.** Weight and size carry emphasis; a second typeface adds a voice
   nobody asked for.
5. **No text over a busy area without a scrim.** A 40–60% dark overlay, or a solid block.
   Text that fights the image is text that loses.

---

## 2. Contrast, checked rather than felt

- **Body text and captions: 4.5:1 minimum** against what is directly behind them. For large
  type (over 24 px bold / 32 px regular) 3:1 is the accessible floor, and we still use 4.5:1.
- **The test is not the design file.** Compress the frame to a JPEG at 60% and look at it on
  a phone in daylight. Compression eats thin light type on mid-tone backgrounds first.
- **Never white text on a mid-tone photograph.** White on a dark scrim, or dark on a light
  block. Pick one and hold it for the whole film.

---

## 3. Safe zones (9:16)

```
┌─────────────────────┐
│  top 10%  — nothing │   platform chrome / status
│ ┌─────────────────┐ │
│ │                 │ │
│ │   LIVE AREA     │ │   captions and the subject live here
│ │                 │ │
│ └─────────────────┘ │
│  bottom 15% — nothing│  caption UI, CTA button
│  right 12%  — nothing│  action rail (like / comment / share)
└─────────────────────┘
```

- **Subject centred, slightly above middle.** The face or the object sits in the upper
  third; captions sit below it, never across it.
- **Nothing essential in the bottom 15% or the right 12%.** This is where every platform
  puts its own furniture.
- **1:1 and 4:5 crops are designed, not cropped.** If a frame has to work in three ratios,
  the composition is built with margin at the edges so the crop does not behead anything.

---

## 4. Colour, and why it is a system rather than a palette

1. **One accent colour per film.** The accent marks the one thing to look at: a number, a
   word, a button.
2. **Background is a decision, not an accident.** Flat brand background, or a photograph with
   a scrim. Not a gradient someone liked.
3. **Motion gets the accent.** If the accent appears and then moves, the eye follows it, and
   the eye following it is the film working.
4. **Never colour-code information without a second signal.** Roughly one in twelve men has
   some colour-vision deficiency; "red means bad" needs a word or a shape beside it.

---

## 5. Motion

| Rule | Why |
| ---- | --- |
| **A change every 6–8 seconds** | The attention budget of a 30 s film is four or five changes |
| **Cut, do not dissolve** | A dissolve reads as "nothing is happening" on a phone |
| **No motion in the first 0.5 s that competes with the caption** | The caption is the hook when muted; motion underneath it splits the read |
| **The accent moves in the direction of reading** | Left to right, or up — never against it |
| **Nothing loops visibly** | A visible loop tells the viewer the film has nothing more to give |
| **Never animate text letter by letter** | It slows the read, and the read is the hook |

---

## 6. The honesty label

Every film that uses illustration or re-enactment for a real story carries, on screen:

> **Illustrated scenes. Real story.**

Rules:

- **Held on screen**, not flashed. At least 2 seconds, at 32 px, in the labelled position.
- **It is not a disclaimer to be minimised.** It is the reason the story can be believed at
  all. Putting it in 12 px grey in a corner is the same as not having it.
- **Never present generated imagery as a photograph of a real event.** If a frame could be
  mistaken for documentary footage of something that did not happen on camera, it does not
  ship.

---

## 7. Accessibility, as a design constraint rather than a checklist

- Captions are burned in — this is the largest accessibility win available and it is also
  the platform requirement.
- Contrast 4.5:1; type never below 32 px at 1080 wide.
- No information carried by colour alone.
- Flashing or rapid strobing is never used, for attention or otherwise.
- Alt text on every still image that is posted as an image, describing what the image shows,
  not what it sells.

---

## 8. What "good" looks like, in one test

Take the frame at second 3. Shrink it to 120 px wide. Put it on a phone in daylight, muted.

- Can you tell what the post is about? If no, rebuild the frame.
- Can you read the caption? If no, the type is too small or the contrast is too low.
- Is there one thing to look at? If there are three, there are none.

That is the whole design standard. Everything above is how to pass it.

---

## 9. Sources and status

- Platform UI safe zones and caption behaviour are observable on the platforms and were
  verified against the renderer's own output (1080×1920, 25 fps, caption band inside the live
  area).
- Contrast ratios follow WCAG 2.2 (4.5:1 body, 3:1 large text) — an external standard, not
  our invention.
- Motion and pacing rules derive from Part 1 §4, which is where the measured sources on
  retention live.
- Carousel-specific design (slide 1 as a standalone hook, one idea per slide) is in Part 2 §5.

**Gaps.** No eye-tracking or view-level data exists for our own frames; §8 is a standard, not
a measurement. The type scale was set for 1080×1920 and has not been tested at other
resolutions.
