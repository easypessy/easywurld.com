# Course 12 — Design Principles

**Name:** Course 12 — Design Principles
**Version:** EW-C12-1229-B (foundation status made true)
**Date:** 26 December 2026
**Owner:** Shocker
**Status:** **APPROVED** by the owner on 26 December 2026 (Owner Decisions ruling 16) — twelve modules, open to further amendment
**Depends on:** Core A · Brand Profile · Addendum B Part 3 (`addendum-b-part3-design-reference.md`) · Course 06 (copy)
**Does not depend on:** Course 09. This header called itself the foundation course while listing a production course as a dependency — a contradiction, and one half of a 09↔12 cycle. Production references design; design does not require production.
**Prerequisites:** None. This is the foundation course others cite.
**Type:** Cross-cutting. Never sold alone — it is what makes Courses 02, 03, 05, 06 and 09 land.
**Stage:** 2 (Academy M06 design, extended)
**Related:** Courses 02, 03, 05, 06, 09 — each links here

---

## How this course works

Twelve modules, each stating a principle, when to apply it, and when applying it makes the work worse.

Two rules sit above all twelve:

1. **A principle is not a template.** Nothing here is a layout to copy; it is a set of tests a layout must pass.
2. **Legibility beats taste.** Every choice is judged on whether a tired person on a cheap phone in daylight can read it, not on whether it would win a design award.

---

## M1 — Hierarchy: what the eye reads first

**Purpose.** Decide the order the eye moves in, instead of letting it wander.

**Knowledge.** A page or a slide has one first thing, one second, one third. Size, weight, contrast and position create that order. If everything is emphasised, nothing is.

**When to use.** Every piece, before colour or type is chosen.

**When not to use.** Never skipped. A layout without a deliberate order still has one — it is just the wrong one.

**Steps.**
1. Write down the order: what is read first, second, third.
2. Make the first thing biggest, boldest or most contrasted — one of those, not all three.
3. Reduce everything else by one step.
4. Squint at the piece. The first thing should still be obvious.
5. Delete any element that is neither first, second, third, nor needed to act.

**Checks.**
- Can you name the first, second and third thing without hesitating?
- Does the squint test agree with your list?
- Is any element competing with the first thing?

**Mistakes.** Three headlines of equal weight. A logo that is louder than the offer. Decoration read before the message.

**Output.** The stated order, and the layout that enforces it.

**Lagos notes.** Thumbnail size is the real viewing condition. If the hierarchy only works at full size, it does not work.

**Sources.** Addendum B Part 3 M1.

**Assessment.** Take a real piece and list its order, then rebuild it to match the intended order.

**Competency.** The stated order and the squint test agree, on a phone, at thumbnail size.

---

## M2 — Contrast: legibility in the real world

**Purpose.** Make text readable where it will actually be read — in sunlight, on a cheap screen, at arm's length.

**Knowledge.** Contrast is the difference in lightness between text and background. The recognised standard is **WCAG 2.1 level AA**: a contrast ratio of at least **4.5:1** for normal text and **3:1** for large text. That is the floor, not the target. Cream text on a green background can pass a checker and still be hard to read in the sun.

**Steps.**
1. Check every text/background pair against 4.5:1.
2. Test on a phone, outdoors or under a bright light.
3. Increase weight or size before increasing saturation.
4. Never put text over a photograph without a solid wash or a solid block behind it.

**Checks.**
- Does every pair meet 4.5:1?
- Is it readable in daylight on the cheapest screen available?
- Is any text sitting directly on a busy image?

**Mistakes.** Light grey body text "for elegance". Thin white type on a photo. Relying on a checker without looking.

**Output.** The contrast list, with the ratio and where it was tested.

**Sources.** WCAG 2.1 AA (public standard). Addendum B Part 3 M2.

**Assessment.** Audit five text/background pairs and fix the failures.

**Competency.** Every piece passes 4.5:1 and is read comfortably in daylight, evidenced by a photograph of the screen outdoors.

---

## M3 — Grid and alignment

**Purpose.** Make the piece look deliberate without decoration.

**Knowledge.** An invisible grid holds margins, columns and alignment. Misalignment reads as carelessness even when the viewer cannot say why.

**Steps.**
1. Set one left margin and one right margin and keep them.
2. Align every element to something.
3. Use no more than two alignments on one piece.
4. Check the piece at the edges, not only the centre.

**Checks.**
- Does every element align to another?
- Are the margins consistent?
- Would it look tidy with all colour removed?

**Mistakes.** Centred text mixed with left-aligned text. Elements "close enough". Margins that change slide to slide in a carousel.

**Output.** The layout with margins stated.

**Sources.** Addendum B Part 3 M3.

**Assessment.** Rebuild one piece on a stated grid and show the before and after.

**Competency.** With colour removed, the piece still reads as orderly.

---

## M4 — Spacing

**Purpose.** Use emptiness deliberately, so the eye can separate ideas.

**Knowledge.** Space groups things. Elements close together are read as related; distance separates. Cramped layouts are read as cheap because the viewer has to work.

**Steps.**
1. Space related things closer than unrelated things — the difference must be visible.
2. Increase margins on the edges.
3. Cut words before shrinking type.
4. Check the densest area on a phone.

**Checks.**
- Is related content visibly grouped?
- Is any area fighting for room?
- Did you cut words, or shrink type?

**Mistakes.** Shrinking type to fit a paragraph. Equal space everywhere, so nothing groups. No margin at the edges.

**Output.** The layout with stated spacing.

**Sources.** Addendum B Part 3 M4.

**Assessment.** Fit one over-long piece by cutting words, not type, and show what was cut.

**Competency.** No piece in the writer's care achieves fit by shrinking body text.

---

## M5 — Colour

**Purpose.** Use the brand palette for meaning, not decoration.

**Knowledge.** The Easywurld palette: **cream `#fbe7c5`**, **green `#144d3c`**, **white `#ffffff`**, **ink `#111111`**. Four colours are enough. Colour should carry hierarchy and contrast, not mood alone. *Note: the live site uses `#14170f` for ink rather than `#111111`; the discrepancy is flagged, and the Brand Profile is the authority until the owner rules.*

**Steps.**
1. Choose one dominant surface and one accent.
2. Check every text colour for contrast (M2).
3. Use the accent only where action or emphasis belongs.
4. Never introduce a fifth colour for convenience.

**Checks.**
- Is the piece recognisably Easywurld with the logo removed?
- Does the accent appear only where it should be acted on?
- Are all four colours from the palette?

**Mistakes.** An accent colour used for decoration, so the action button loses meaning. A pastel that fails contrast on cream.

**Sources.** Brand Profile. Addendum B Part 3 M5. Site evidence: `index.css` cream `#fbe7c5`, green `#144d3c`, ink `#14170f`.

**Assessment.** Build one piece from the palette only, with no added colour.

**Competency.** Every colour in the piece is from the palette, and the accent is reserved for action.

---

## M6 — Typography

**Purpose.** Choose type that is readable first and characteristic second.

**Knowledge.** **Lora** for headings and **Inter** for body text — **pending owner confirmation**, recorded as such in the Brand Profile. Beyond the palettes: line length of roughly 45–75 characters, line height generous enough to separate lines, and no more than two type families.

**Steps.**
1. Headings in Lora, body in Inter, until the owner confirms otherwise.
2. Body size large enough to read at arm's length on a phone.
3. Line length controlled by column width, not by hyphenation.
4. No all-caps body text. No letter-spacing on paragraphs.
5. Check the fallback: if the font fails to load, does the piece still work?

**Checks.**
- Two families at most?
- Is body text comfortable at arm's length?
- Does the line length sit in the readable band?
- Does it survive the font failing to load?

**Mistakes.** Three families. A decorative heading font the owner never approved. Tiny body text to fit a paragraph.

**Sources.** Brand Profile (fonts, pending confirmation). Addendum B Part 3 M6.

**Assessment.** Set one piece twice — once well, once badly — and list the differences.

**Competency.** No piece uses a font outside the two named, and none fails when the web font does not load.

---

## M7 — Imagery

**Purpose.** Use pictures that prove something.

**Knowledge.** An image either proves the claim, shows the product honestly, or sets the brand. Stock photography of generic strangers does none of these and quietly signals "no real business here".

**Steps.**
1. Ask what the image proves.
2. If nothing, remove it.
3. Prefer the client's own photograph, even if imperfect, over a stock scene.
4. Crop to the subject; no stock-photo framing conventions.
5. Alt text for every image (Course 09 M11).

**Checks.**
- Does the image prove a claim, or fill space?
- Is it the client's own work or product?
- Is the subject visible at thumbnail size?

**Mistakes.** Handshake photos. Stolen competitor images — which also fail the proof ladder. Images that contradict the copy.

**Sources.** Core A §9 D. Addendum B Part 3 M7.

**Assessment.** Replace three stock images with honest alternatives, or remove them and justify removal.

**Competency.** No unlicensed or borrowed image reaches a client piece, and every image has a reason.

---

## M8 — Safe zones and crops

**Purpose.** Design for the place the piece will actually be seen.

**Knowledge.** Platforms overlay their interface on the work. Text belongs in the middle band. The same piece is cropped into square and landscape previews — the centre must survive every crop.

**Steps.**
1. Keep text clear of the top and bottom quarter.
2. Check inside the app, not the editor.
3. View the square and landscape crops.
4. Move anything that collides.

**Checks.**
- Is text clear of platform controls?
- Does the message survive every crop?
- Is anything important at an edge?

**Sources.** Routing Index. Course 09 M9.

**Assessment.** Test one design in-app and mark every collision.

**Competency.** No design ships with text under a platform control, in any crop.

---

## M9 — Motion

**Purpose.** Use movement when it explains, not when it decorates.

**Knowledge.** Motion earns its place when it shows a change, a sequence or a relationship — before/after, cause/effect, step order. Motion that only attracts attention competes with the message it is meant to carry.

**Steps.**
1. State what the movement explains.
2. If it explains nothing, remove it.
3. Keep any movement short enough to be seen on a slow connection.
4. Provide a still version for anyone who cannot or will not see motion.
5. No flashing, ever (Course 09 M11).

**Checks.**
- Does the motion explain something?
- Is there a still version?
- Is there any flashing?

**Mistakes.** Animated text that delays reading. Motion that makes a page slower than the message is worth.

**Sources.** Addendum B Part 3 M9.

**Assessment.** Produce a still version of a moving piece and say what is lost.

**Competency.** Every motion piece has a stated purpose and a still alternative.

---

## M10 — Formats and dimensions

**Purpose.** Know which numbers are shapes and which are rules — because the rules were withdrawn.

**Knowledge.** Two sets of numbers exist. **Dimensions** are fixed: 1080×1350 for a carousel, 1080×1920 for vertical video, 9:16 frame. **Counts and durations are not fixed**: how many slides, how long a video, how many seconds before a hook lands. Those are set by the content (Amendment, 26 Dec 2026).

**Steps.**
1. Confirm the canvas dimension for the placement.
2. Design inside it from the start, not by resizing later.
3. Set length by the content, and record the reason.
4. Export at the placement's settings.

**Checks.**
- Is the canvas the right shape for where it will appear?
- Is any length or count being justified by a standard rather than the content?

**Mistakes.** Designing at one shape and cropping to another. Treating "six slides" as a design rule — it is withdrawn.

**Sources.** Amendment — Video Length and Slide Count. Routing Index.

**Assessment.** Produce one design for two placements from the same content.

**Competency.** No work cites a fixed count or duration as a design decision.

---

## M11 — Applying the brand

**Purpose.** Make any piece recognisably Easywurld with the logo covered.

**Knowledge.** Recognition comes from consistent colour, type, spacing and tone — not from a logo in the corner. A piece that needs the logo to be identified as Easywurld has not applied the brand.

**Steps.**
1. Cover the logo. Is it still recognisably Easywurld?
2. Check the four palette colours.
3. Check Lora/Inter.
4. Check tone against Core A §4: soft voice, sharp truth.
5. Check no banned words and no "AI" outside The Everyday AI Prompt Desk.

**Checks.**
- Identifiable with the logo covered?
- Palette and type correct?
- Tone consistent?
- No banned words, no stray "AI"?

**Sources.** Brand Profile. Core A §4 and §9. Owner ruling 3.

**Assessment.** Brand-check a piece with the logo hidden and list what gave it away.

**Competency.** Every piece is identifiable with the logo removed and free of banned words.

---

## M12 — Critique: reviewing work honestly

**Purpose.** Say what is wrong with a piece in a way that improves it, and accept the same.

**Knowledge.** Useful critique separates three things: what fails a test, what is a preference, and what is unknown. "I don't like it" is a preference and is allowed, but must be labelled. Failing contrast is a test, not a preference.

**Steps.**
1. Check against the tests in M1–M11 before offering an opinion.
2. State failures as failures, with the test named.
3. State preferences as preferences.
4. Say what is unknown — no data, no audience response.
5. Give the smallest change that fixes each failure.
6. When your own work is critiqued, apply the same three categories.

**Checks.**
- Is every criticism labelled as test, preference or unknown?
- Is each fix the smallest one that works?
- Did you resist "I would have done it differently"?

**Mistakes.** Tearing down a beginner's work to show expertise. Confusing taste with failure. Redesigning instead of fixing.

**Sources.** Addendum B Part 3 M12. Core A §4.

**Assessment.** Critique a real piece using the three categories, then be critiqued on your own and log the difference.

**Competency.** Every critique distinguishes test failures from preferences, and every fix proposed is the smallest that works.

---

## Course test

Given a real brief, the learner must produce: a stated hierarchy that survives the squint test; a contrast audit with ratios and an outdoor photograph; a layout on a grid; a spacing pass achieved by cutting words; a palette-only piece; a two-family typographic treatment with a working fallback; imagery with a stated reason each; a piece checked in-app for safe zones; a motion piece with a still alternative; two placements from the same content; a logo-covered brand check; and a critique that labels every remark.

Using an unlicensed image, a font outside the two named, or "AI" outside the AI offer fails the course.

## Sources for this course

Brand Profile (owner's). Addendum B Part 3 (draft). Core A §4, §9. Routing Index. Amendment — Video Length and Slide Count. WCAG 2.1 AA for the contrast figures, which are a published public standard.

## Open

1. **Fonts pending owner confirmation:** Lora headings, Inter body. The live site currently uses Inter throughout.
2. **Ink colour discrepancy:** Brand Profile says `#111111`, the site uses `#14170f`. Flagged, not changed.
3. No design has been tested with real readers, so every legibility claim in M1–M4 is a principle, not a measured result — **unverified**.
