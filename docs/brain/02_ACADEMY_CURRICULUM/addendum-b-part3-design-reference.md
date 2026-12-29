# Addendum B — Storytelling, Engagement and Design
## Part 3 — Design reference (M1–M12)

**Status:** v2, 29 December 2026. **Reference document, not a course.** Course 12 owns design
principles. This part is the summary Course 12 cites, and where the two differ, **Course 12
wins**. Section numbering mirrors Course 12 M1–M12 deliberately, because Course 12's sources
already cite "Addendum B Part 3 M1…M12" — an earlier version of this file used its own §1–§9
numbering and those citations pointed at nothing. That is recorded in the cross-reference
check, `06_WORKFLOWS_AND_SOPS/curriculum-cross-reference-01-02-03-12.md`.

**Cited by:** Course 02 M4 · Course 03 · Course 05 · Course 09 · Course 12.
**Companions:** Part 1 — `04_SPECIALIST_SKILLS/storytelling-and-hooks.md` (frames, hooks,
retention). Part 2 — `addendum-b-part2-engagement-and-format.md`.

**The one constraint everything below serves.** The viewer is on a phone, in daylight,
muted, for two or three seconds, with one thumb moving. Every rule here follows from that
sentence. Where a rule cannot be traced to it, the rule is taste, and taste is the owner's.

**Alignment note.** Figures below match Course 12 rather than replacing it: WCAG 2.1 AA,
4.5:1 and 3:1; text clear of the top and bottom quarter; Lora and Inter (pending owner
confirmation); no fixed video lengths or slide counts anywhere.

---

## M1 — Hierarchy: what the eye reads first

**Reference.** One thing first, one thing second, everything else third. On a phone that is
decided in a glance, not a scan: the viewer does not read a layout, they find one object.

**The rule.** Every frame and every section has **one primary object** — a face, a number, a
line of type. If two things compete for first, the viewer takes neither.

**Delta from Course 12.** None. Course 12 M1 is the fuller treatment; this is the summary.

---

## M2 — Contrast: legibility in the real world

**Reference.** WCAG 2.1 AA: **4.5:1 for normal text, 3:1 for large text**. That is a floor,
not a target. Our working figure is 4.5:1 for both, because a caption on a phone in Lagos
sunlight is at the edge of what a ratio can promise.

**The test that matters.** Compress the frame to JPEG at 60%, open it on the cheapest phone
available, and look at it outdoors. Compression eats thin light type on mid-tone backgrounds
first; a checker will not tell you that.

**Never** white text directly on a mid-tone photograph. Use a scrim or a solid block.

**Delta from Course 12.** None. Course 12 M2 requires a photograph of the screen outdoors as
evidence; we adopt it.

---

## M3 — Grid and alignment

**Reference.** A visible grid is a promise of order; the viewer does not see the grid, they
feel the absence of one. Two columns maximum on a phone. Margins consistent across a series
so five posts look like one account.

**Delta from Course 12.** None.

---

## M4 — Spacing

**Reference.** Space is what makes the primary object primary (M1). Crowding is the most
common failure in small-business design, and it is almost always caused by trying to say
three things in the space of one.

**Practical floor for a 1080×1920 frame:** 90 px side margins, 40 px between the subject and
the caption block, never less than 32 px of clear space around the honesty label.

**Delta from Course 12.** The pixel figures are ours, derived from the renderer's own output
(`tools/video/render_prof.py`, M = 90). Course 12 states the principle; these are the numbers
the current renderer uses.

---

## M5 — Colour

**Reference.** One accent per piece, and the accent marks the one thing to look at. Brand
colours from `index.css`: cream `#fbe7c5`, green `#144d3c`, ink `#14170f`, rust as the accent.

**Accessibility.** Never carry information by colour alone — roughly one in twelve men has
some colour-vision deficiency. Red means bad needs a word or a shape beside it.

**Delta from Course 12.** None.

---

## M6 — Typography

**Reference.** **Lora** for headings, **Inter** for body — *pending owner confirmation*, as
recorded in the Brand Profile. Two families maximum. No all-caps paragraphs. Line length in
the readable band, controlled by column width rather than hyphenation.

**Type scale for 1080×1920 film frames** (this is where the film differs from the web):

| Role | Size | Lines |
| ---- | ---- | ----- |
| Caption, beat 1 (the hook) | 78 px, Inter SemiBold | 2 maximum |
| Caption, beats 2–9 | 60 px, Lora Bold | 2 maximum |
| Emphasis (number or single word) | 120–160 px | 1–3 words |
| Segment label, strip | 17 px | 1 |
| Honesty label | 32 px minimum | 1 |

**Never below 32 px at 1080 wide.** That is the floor at which type survives compression and
a cheap screen.

**Delta from Course 12, and a real conflict — not resolved by me.** Course 12 M8 requires
text to stay clear of the top and bottom quarter. The current renderer places the caption
block at **y = 300 px**, which is inside the top quarter (0–480). Either the renderer moves
its caption band below 480 px, or Course 12 records a written exception for film frames.
That decision is the owner's, because it changes how every film looks. Film 1 is blocked, so
nothing has been re-rendered while the question is open.

---

## M7 — Imagery

**Reference.** An image earns its place by carrying information the words cannot. Stock
photography of a handshake carries none. A photograph of the actual shopfront carries all of
it.

**The honesty label.** Every film built on illustration or re-enactment for a real story
carries, on screen, held for at least two seconds:

> **Illustrated scenes. Real story.**

It is not a disclaimer to be minimised. Generated imagery is never presented as a photograph
of an event that did not happen on camera.

**Delta from Course 12.** The label is ours and belongs to film and carousel production; it is
referenced from Part 1 §2 and the story-sheet gate.

---

## M8 — Safe zones and crops

**Reference.** Course 12: keep text clear of the **top and bottom quarter**. Platforms overlay
their interface on the work, and the same piece is cropped into square and landscape
previews, so the centre must survive every crop.

**Additive detail for 9:16 film**, consistent with the quarter rule: nothing essential in the
bottom 25% (caption UI, CTA) or the right 12% (action rail). Check inside the app, not the
editor.

**Delta from Course 12.** None on the rule; the right-rail figure is additive detail.

---

## M9 — Motion

**Reference.** Motion earns its place when it shows a change, a sequence or a relationship.
Motion that only attracts attention competes with the message.

**Film-specific, from Part 1 §4:**

- A change every 6–8 seconds in a short film — a cut, a number, a prop, a turn.
- The accent moves in the direction of reading. Nothing loops visibly.
- Never animate text letter by letter: it delays the read, and the read is the hook.
- No motion in the first half-second that competes with the caption.
- **No flashing, ever** (Course 09 M11). A still version exists for every moving piece.

**Delta from Course 12.** The 6–8 second figure is film pacing, not web motion; it comes from
Part 1, where the measured retention sources are listed.

---

## M10 — Formats and dimensions

**Reference.** **No fixed video lengths, no default slide counts.** The owner's ruling of
26 December 2026 withdrew them, and `10_RESEARCH_AND_UPDATES/amendment-length-and-slide-count.md`
is authoritative over anything in Part 2 that still implies a default.

**Frame figures retained** (shapes, not durations): 9:16 = 1080×1920 · 4:5 = 1080×1350 ·
1:1 = 1080×1080. Film render: 1080×1920, 25 fps.

**Delta from Course 12.** None; both point at the Amendment.

---

## M11 — Applying the brand

**Reference.** The brand is a set of decisions, not a logo placement. Consistency across a
series is what makes five posts read as one voice: same margins, same two typefaces, same
accent discipline, same label position.

**Delta from Course 12.** None. Core A §4 is the source of the brand decisions.

---

## M12 — Critique: reviewing work honestly

**Reference (Course 12 M12).** Review against the brief, not against taste. Name what fails
and why, in that order, and do not mix a preference with a defect.

**The film version — the 120 px test.** Take the frame at second 3, shrink it to 120 px wide,
put it on a phone in daylight, muted:

1. Can you tell what the post is about? If no, rebuild the frame.
2. Can you read the caption? If no, the type is too small or the contrast too low.
3. Is there one thing to look at? If there are three, there are none.

**Delta from Course 12.** None in principle; the test is the film-specific instrument for
applying it.

---

## Sources and status

- Course 12 — design principles (M1–M12), the owning document.
- WCAG 2.1 AA — published public standard for contrast (4.5:1 / 3:1).
- Brand colours and type — `index.css` and the Brand Profile (fonts **pending owner
  confirmation**).
- Pacing, hooks and retention — Part 1 §4 and §8, where measured sources and limitations are
  kept apart.
- The renderer's figures (margins, type sizes, caption band) were read from
  `tools/video/render_prof.py`, not invented.

**Gaps, stated.** No eye-tracking or view-level data exists for our own frames; M12 is a
standard, not a measurement. The type scale was set for 1080×1920 and has not been tested at
other resolutions. The caption-band conflict in M6 is open and is the owner's call.
