# S01 Brand Story — Video Production Director Brief

Pilot film for the Easywurld Video Production Director workflow. One video,
done properly: creative brief → storyboard → narration & production
instructions → render → frame inspection → defect fixes → re-inspection →
QC report. The learnings from this pilot are then folded into the brand kit
and applied to the rest of the professor-style catalogue, improving
step by step from beginner level to professional standard.

---

## 1. Creative brief

**Film:** S01 — "I started Easywurld because I needed money." (Week 1, Day 1
story post; the Easywurld origin/brand story.)

**Purpose:** The first story a new viewer meets. It must make a Nigerian
business owner feel: *this founder is honest, he started where I am, and he
understands what businesses actually pay for.*

**Audience:** Small business owners in Lagos/Nigeria watching on a phone,
likely with sound on, scrolling fast. The opening line must land in under
2 seconds or the swipe wins.

**Emotional arc:** Honest confession → quiet fact → the reframe ("not a
vision — a need") → the search → the answer → ownership → an open door
("that's the next part") → one clear invitation.

**Preserve (existing visual identity — do not change):**
- Cream/beige dotted background, dark green + rust (old-gold family) palette
- Minimal editorial typography (Inter title, Lora body, rust keywords)
- Existing illustrated male founder character (neutral / point / present)
- Calm, professional atmosphere; top progress strip; identical end card

**Improvements to apply on this pilot (the Director's nine):**
1. Opening emotionally engaging + instantly understandable.
2. Narration pacing: no awkward pauses, natural sentence breaks.
3. Character alive: subtle gestures/expressions, gentle idle motion.
4. Gestures synchronised to the narration lines that carry them.
5. Text hierarchy + mobile readability (size, line count, dwell).
6. Simple storytelling visuals (objects), not presentation diagrams.
7. Smooth, intentional transitions — no random animation.
8. Key statements get enough screen time to be understood.
9. Final CTA clear, readable, and true to the actual offer
   (free 3-point review at easywurld.com.ng/free-review).

**Hard rules carried over:** pure English (no pidgin anywhere); no invented
achievements, results or client stories; money first, mission second.

**Creative direction:** Premium, minimal, human, authentic — a founder
telling an honest story, not a company reading an advertisement. Motion is
maximal only where it carries meaning (entrances, gestures, builds synced to
phrases); idle motion stays subtle. No flashy effects.

---

## 2. Storyboard

| Beat | Narration | Visual / storytelling element | Host gesture | On-screen text | Transition in |
|---|---|---|---|---|---|
| 0 | I started Easywurld because I needed **money**. | Clean frame. Headline lands first; small hand-drawn **laptop sketch** fades in late-beat (the whole business starts here). | **Present** — open hand, honest opening | Oversized Inter title, "money" in rust | Fade in from cream |
| 1 | No backup. No salary waiting. **One laptop.** | Three short pills stack in rhythm with the three fragments; laptop sketch settles centre-right. | **Neutral** — still, matter-of-fact | Lora body, "laptop" rust | Soft cut on pause |
| 2 | It was not a vision. It was a **need**. | Pill: "not a **vision**" appears on "vision", holds through "need". | **Point** — emphasis lands on "need" | Lora body, "vision"/"need" rust | Soft cut on pause |
| 3 | So I went looking for what businesses actually **pay for**. | Single sketch box: "what businesses pay for" with a small arrow — a question being carried, not a diagram. | **Present** — searching, open | Lora body, "pay for" rust | Soft cut on pause |
| 4 | And the answer was the same every time: **customers. Marketing and sales.** | Two pills stack ("**customers**" then "**marketing and sales**") timed to the spoken reveal. The key line of the film. | **Point** — on "customers" | Lora body, "customers"/"sales" rust | Soft cut on pause |
| 5 | That's the business I entered. **Honest start.** | Pill: "**honest start**". Frame calms down. | **Present** — ownership | Lora body, "business"/"start" rust | Soft cut on pause |
| 6 | Whether it became something **bigger** — that's the **next part**. | Small arrow drawing toward the right edge (a door opening), no text box. | **Neutral** — quiet curiosity | Lora body, "bigger"/"next part" rust | Soft cut on pause |
| End | *(music only)* | Pointing host ×1.28, rust rule, URL. Held 2.5s. Strip all-green. | **Point** (end card) | "Start with a free review." + easywurld.com.ng/free-review + "Free 3-point review of your website." | Fade in from cream |

**Dwell targets:** every beat ≥2.0s on screen; beat 4 (the answer) and the
end card are the two longest holds. Last on-screen build in any beat keeps
≥0.85s before the cut.

---

## 3. Narration script & delivery notes

Exact VO text (voice-01, locked house voice), built verbatim from the beat
script so voice, captions and cards never drift apart:

> I started Easywurld because I needed money. No backup. No salary waiting.
> One laptop. It was not a vision. It was a need. So I went looking for what
> businesses actually pay for. And the answer was the same every time:
> customers. Marketing and sales. That's the business I entered. Honest
> start. Whether it became something bigger — that's the next part.

**Delivery/pacing notes:**
- Conversational, unhurried confidence — a founder talking, not presenting.
- Natural pauses only at full stops; awkward internal silences (>0.45s) are
  tightened to 0.22s automatically by the renderer.
- Emphasis words (rust on screen): money, laptop, vision, need, pay for,
  customers, sales, business, start, bigger, next part.
- "Easywurld" spoken as one word. Pure English throughout — no pidgin.
- Target length ≈ 21s of VO + 2.5s end card.

---

## 4. Production instructions

- **Renderer:** `tools/video-week1/render_prof.py` (professor style only).
  Command: `--voice-dir tmp/voice --out tmp/prof-proof --only S01`.
- **VO:** voice-01 → `tmp/voice/S01.mp3`; renderer auto-tightens to
  `S01-tight.mp3`. Beat starts snapped to VO pauses (≤1.3s search).
- **Canvas:** 1080×1920, 25 fps, dotted cream paper; top progress strip
  (done = green, active = rust), strip label for beat 2 = "A NEED".
- **Type:** beat 0 Inter-SemiBold 82px at y≈300; beats 1+ Lora-SemiBold
  62px at y≈310, max-width 920px (≤3 lines per caption), rust keywords.
- **Host poses (synced to narration):** `[present, neutral, point, present,
  point, present, neutral]`, end card point ×1.28.
- **Motion (purposeful, synced):** caption entrance rise 40px + fade 0.22s;
  element entrance rise 90px + fade 0.35s cubic ease-out; builds on a timer
  (min gap 0.22s, last build dwell ≥0.85s); idle bob subtle ±6px / 1.8s.
- **Transitions:** gentle 0.12s fade from flat cream at each segment head
  and tail (pilot test — kept only if frames show it reads smooth).
- **Elements:** beat 0 laptop sketch late-beat; beat 1 pill stack; beat 2
  "not a vision" pill; beat 3 single sketch box + arrow; beat 4 two-pill
  stack right of host; beat 5 "honest start" pill; beat 6 arrow only.
- **End card:** "Start with a free review." / rust rule /
  easywurld.com.ng/free-review / "Free 3-point review of your website." —
  held 2.5s, strip all-green.
- **Audio:** Am7–F–C–G pad, sidechain-ducked under VO, loudnorm −14 LUFS.
- **Output:** `tmp/prof-proof/s01-i-needed-money-prof.mp4`; copy to Drive
  January folder as the director's-cut pilot after QC passes.

## 5. QC checklist (verified against rendered frames, not assumed)

1. t≈0.3s: hook title fully readable; "money" rust; strip segment 1 active.
2. Every beat mid-frame: caption text matches script word-for-word; ≤3 lines;
   rust words correct; no overlap with host face or headline zone.
3. Gesture sync: host pose correct in each beat; pose change lands within
   ~0.3s of the triggering phrase (checked with dense frames at boundaries).
4. Elements: present where storyboarded, absent before their timer, no
   finished beat shows a missing or doubled build.
5. Transitions: boundary frames show the cream fade softening the cut
   (or falls back to clean hard cuts if the fade looks wrong).
6. End card: CTA + URL legible at phone size; hold ≥2.5s (duration probe);
   strip all-green.
7. Audio facts: VO duration, tightened pause profile (no mid-beat silence
   >0.3s), loudnorm applied. (Perceived "robotic vs human" quality cannot be
   verified from frames — flagged in the report.)
8. Language: pure English in every caption, pill, strip label and card.
9. Claims: no invented results, figures or guarantees anywhere on screen.

## 6. Batching decision (owner instruction, 2026-12-28)

Mass batch rendering from the index is **scrapped/paused**. Batch 3 outputs
(local renders + Drive zip) are deleted/trashed and its index marks reverted.
The index (`content-pack.json`) remains the catalogue for later; production
now proceeds one film at a time through this Director workflow, improving
from beginner to professional level, with each improvement folded back into
`docs/brand-kit.md`.
