# SOP — the story sheet gate

**Why this exists.** Films were being rendered, rejected and rebuilt, over and over. The
cause was never the renderer. It was that visuals were built before anyone had agreed what
the story was. This SOP puts the agreement in front of the work, and makes it mechanical so
it cannot be skipped by accident.

**Rule.** No visuals, no voice, no render until the owner has replied **"approve"** to the
story sheet. A story sheet is one page. It is cheap. A finished film is not.

---

## 1. What gets shown, every time, before anything is built

```
FILM (id, slot, time)
Premise      — one sentence: who this is about, and what they want.
Turning point— one sentence: the moment the premise stops being true.
Six beats    — who / wanted / obstacle / tried / changed / means now. One line each.
Narration    — the lines as they will be spoken, one per beat, ≤68 characters each.
Visuals      — what is on screen against each beat. One visual per real beat, no filler.
Source line  — every number and where it comes from, with its geography.
Label        — "Illustrated scenes. Real story." held on screen.
Frame        — six-sentence / ABT / StoryBrand / PAS / cold open (pick one, say why).
Hook type    — the hook's mechanism, from the six in the skill file.
Hook line    — the first spoken line, ≤14 words, and it must be beat 1.
Loop         — the open question the first third plants.
Payoff at    — which beat delivers it, as a fraction of the film.
Interrupt    — the turn at roughly halfway that stops the scroll.
```

The last six fields are specified in `04_SPECIALIST_SKILLS/storytelling-and-hooks.md` §6.
They are not decoration: `build_pack_jan01.py` refuses to write the pack without them.

## 2. The checks, run before the sheet is sent

1. Does every visual match **one** real beat? If a visual has no beat, delete the visual.
2. Does every beat show only what the founder (or the sourced evidence) actually did? No
   invented clients, results, timelines or claims.
3. Can the whole film be retold in **one sentence**? Write that sentence in the sheet.
4. Is the hook the first line, and does the loop open in the first third? (Course 06 M9.)
5. Is the turn actually a turn — does something the viewer believed get reversed?
6. Is any number unlabelled or borrowed from another country's survey? Fix or cut.
7. Anything that fails is **listed in the sheet** as failing. It is not quietly fixed and
   re-presented as if it had always passed.

## 3. The gate

| State | What may happen |
| ----- | --------------- |
| Sheet sent, no reply | Nothing is built. Nothing is rendered. |
| "approve" | Voice, mix, frames, film, upload — the whole chain runs once. |
| Change requested | The sheet is re-cut and re-sent. Still no visuals. |

**In code:** every record carries `story.approved: false`. `build_pack_jan01.py` marks it
`BLOCKED — awaiting owner approval of the story sheet` and `render_prof.py` refuses to render
it. The gate is not a promise in a document; it is a check that fails.

## 4. The phone test — the owner's job, not Arena's

Arena cannot judge whether a story lands. It can measure loudness, sync and timing; it cannot
feel whether the opening earns the next ten seconds.

So, before publishing: **two or three people from the audience watch the finished film with
sound on, on a phone.** Not a laptop, not muted. Their reaction decides whether it goes out —
not the numbers, and not the model's opinion of its own script.

Record in the sheet: who watched, on what, and whether they watched to the end.

---

## 5. What this SOP does not do

It does not add new course material. The storytelling and hook structure already exist —
Course 06 M13 (story), M4 (headline), M9 (hook and loop), Course 09 M4 (video beats). What
was missing was a gate that forces them to be used before a single frame is drawn, and a
single page that writes down which frame and which hook each film is using. That page is
`04_SPECIALIST_SKILLS/storytelling-and-hooks.md`; it organises what the courses teach and
names its sources, splitting what was measured from what is industry lore.
