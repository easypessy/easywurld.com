# The Easywurld cartoon founder — format spec (January 2027)

The format for every January video. Style reference: the illustrated
tutorial our Dropbox study already analysed (`AhaTok_pro.glitch_…mp4`,
file 5 of the Dropbox video reference study) — a consistent illustrated
host, a map that builds piece by piece, a progress strip, captions at
the bottom with key words coloured. We take the **grammar**, not their
character, footage or claims.

Our difference: **the founder moves around the screen.** He walks in,
crosses to the prop he is talking about, points at it, pulls the next
piece out, ticks it off, and walks off to the closing line.

## The character (canonical)

- Young Nigerian man, short black hair, dark brown skin, friendly,
  plainly dressed founder — not a guru, not a suit.
- Deep-green t-shirt `#144d3c`, dark ink trousers, dark shoes.
  (Canonical colours are from the pose sheet,
  `tools/video-week1/images/cartoon-founder-pose.jpg` — if a generated
  scene gives him beige trousers, regenerate or recolour; the outfit
  must not drift.)
- Flat vector cartoon, clean shapes, thick outlines, warm cream/
  beige world with deep green and rust `#9e4e2c` accents — the site
  palette, so video and website read as one brand.
- No text on his clothes, no logos. He never wears a suit in the
  story posts; authority comes from the work he points at.

Proof assets:

- `tools/video-week1/images/cartoon-founder-pose.jpg` — character
  pose sheet (pointing pose, plain cream ground).
- `tools/video-week1/images/cartoon-style-frame.jpg` — style frame:
  founder walking through a Lagos shop, pointing at a system map
  building on the wall. This is the target look.

Inspiration only — reusing the reference creator's character, footage
or claims is not permitted; every scene is our own invented drawing.

## Movement grammar (the five moves)

1. **Walk in** — enters from the left with a two-frame leg swing and
   a slight bob; stops centre-frame. First line lands as he stops.
2. **Stop and point** — turns to the prop for the beat (phone, page,
   contract, checklist) and points. The prop appears or highlights
   exactly where his finger lands. One idea, one visible action.
3. **Pull the prop** — takes the next object from behind the counter
   or from his pocket (card, keys, checklist). Maps and diagrams
   build piece by piece while he walks along them.
4. **Tick the list** — for receipts and checklists: one rust tick
   per beat, timed to the words. A mismatch/failure case is shown
   honestly where the script says so, not only successes.
5. **Walk off to the pill** — exits toward the closing URL pill
   (`easywurld.com.ng/free-review` unless the post's door is
   `/handover` or an offer), points down, pill holds two seconds.

He stays in the lower two-thirds; captions sit in a fixed bottom bar
above the progress strip, key words coloured rust/green, complete
sentences — never just dramatic fragments.

## Production route (renderer v3)

1. Generate the pose set on plain cream: walk-left, walk-right
   (2 frames each), point-left, point-right, hold-phone, hold-keys,
   clipboard, shrug. Key the cream out to transparent sprites.
2. Generate flat illustrated scene backgrounds in the same palette
   (shop, desk, street, office door) — no readable text in-scene.
3. Composite in FFmpeg: scene background → prop overlays timed to
   beats → character sprite animated across the screen (overlay
   `x`/`y` expressions following the five moves) → caption bar →
   progress strip → closing pill.
4. Voice: sample-1 synthetic narrator (as approved), music bed
   ducked under it, loudness −14 LUFS — same chain as v2.
5. Label every mock-up "illustrative mock" on screen; no invented
   clients, results, screenshots or numbers, ever.

Scripts are still the bottleneck: approve the week's 35 scripts on
Sunday evening, render the batch Monday morning.
