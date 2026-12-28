# Easywurld Brand Kit

Master reference for brand, voice, video house style, content rules, the
January 2027 calendar system, and the production pipeline. Everything an
Easywurld video, post or page needs lives here.

Last updated: 2026-12-28 — professor style made the mandatory house style for
every Easywurld video, motion upgraded to maximum, pidgin removed everywhere
(pure English only).

---

## 1. Brand identity

- **Name:** Easywurld
- **Domain:** easywurld.com.ng
- **Email:** info@easywurld.com.ng
- **Phone / WhatsApp:** +234 905 069 0837
- **Positioning:** marketing, websites, content and systems for Nigerian
  businesses — honest start, written standard, a handover that keeps working
  after we leave.
- **Logo assets:** `client/public/brand/` — `mark.png`, `mark-512.webp`,
  `mark-light.png`, `mark-ledger.svg`, `mark-ledger-light.svg`, `og.png`,
  `easywurld-logo.png`, `icon-32.png`, `icon-180.png`, `icon-512.png`.

## 2. Colours

| Token | Hex | Use |
|---|---|---|
| Paper | `#fbf9f4` | Page background |
| Cream | `#fbe7c5` | Video canvas, warm panels |
| Ink | `#14170f` | Default text, sketch lines |
| Green | `#144d3c` | Done / positive / progress complete |
| Green-deep | `#0a4937` | Deep brand green |
| Rust | `#9e4e2c` | Keyword accent, active progress, CTA line |
| Line | `#dbd3c4` | Hairlines, borders |

Rust is the keyword/CTA accent everywhere. Green means done. Ink on cream is
the default text pairing.

## 3. Typography

- **Display / headings:** Lora (SemiBold/Bold in video)
- **UI / body / captions:** Inter (Regular/SemiBold)
- **Labels / progress strips:** JetBrains Mono or Inter-SemiBold caps
- Site fonts are self-hosted (`client/src/index.css`); video fonts live in
  `tools/render/fonts/` (Inter-Regular/SemiBold, Lora-Regular/SemiBold/Bold,
  Naira-Regular/Bold).

## 4. Voice — every video, no exceptions

- Synthetic narrator **voice-01** (`en`). Locked for all Easywurld VO.
  voice-02 was rejected by the owner — never use it.
- **Tightening (mandatory):** silences longer than 0.45s in the raw VO are
  trimmed to 0.22s so pacing stays smooth with no dead pauses. Both professor
  renderers do this automatically (`*-tight.mp3`).

## 5. Video house style — PROFESSOR STYLE (mandatory for EVERY Easywurld video)

Easywurld videos copy the Dropbox `AhaTok_pro.glitch` professor format exactly.
Implemented in `tools/video-week1/render_prof.py` (Week 1 stories) and
`tools/video-week1/render_pack.py` (calendar pack posts). Full grammar detail:
`docs/cartoon-founder-style.md`.

- **Canvas:** 1080×1920, 25 fps, dotted cream paper background.
- **Top progress strip:** black strip across the top; completed segments green,
  the active segment rust, upcoming dim; segment labels in caps; brand wordmark.
- **Headline zone (eye-rest, upper area ≈ y300–500):** beat 1 is an oversized
  Inter title (76–82px); beats 2+ are Lora (60–62px) in the upper zone with
  rust keywords coloured mid-sentence. Captions never sit at the bottom.
- **Host:** founder bust anchored bottom-left, bleeding off the bottom edge.
  Poses: neutral / point / present
  (`tools/video-week1/images/host-{neutral,point,present}.jpg`, keyed to
  `images/sprites-host/*.png`). Pack pose pattern:
  `[neutral, point, present, point, neutral]`.
- **Mid-beat sketch builds:** jittered ink boxes, dashed rust boxes, black
  pills with rust keywords, arrows, green tick — illustrations that appear
  while the beat is spoken, timed to the voice.
- **End card (identical on every video):** dotted paper, big pointing host
  (×1.28), rust closing line, `easywurld.com.ng/free-review` held 2.5s,
  progress strip all-green.
- **Music:** Am7–F–C–G synth pad, sidechain-ducked under the VO, loudnorm
  −14 LUFS.

### Motion standard — MOTION MAX (2026-12-28)

No frozen frames. Every element moves in on a timer:

- **Sentence/caption entrance:** rise 40px + fade 0.22s.
- **Sketch element entrance:** rise 90px + fade 0.35s, cubic ease-out.
- **Timer scheduling:** builds are placed on a timed plan — minimum 0.22s
  between builds, and the last element of a beat is guaranteed ≥0.85s of dwell
  (`timer_clamp`).
- **Transitions:** gentle 0.12s cream fade at each beat head/tail — smooth and
  intentional, never flashy.
- **Beat starts snapped to the voice:** beat boundaries land on natural VO
  pauses (stories ≤1.3s search window, pack ≤2.2s), never mid-phrase.
- **Host idle bob:** continuous `sin(2π t / 1.8) × 6px` — subtle, so the frame breathes without
  bouncing. Motion is maximum only where it carries meaning (synced entrances,
  gestures, builds); idle motion stays gentle.

### Retired renderers — do not use

`render.py` (v1 text / v2 photo formats), `render_2d.py` (full-2D), and
`render_cartoon.py` (sprite-over-photo) are history only. New videos are
professor-style renders from `render_prof.py` / `render_pack.py` only.

## 6. Content & language rules (hard rules)

- **Pure English only.** No pidgin in any script, caption, on-screen text or
  post copy. (Pidgin was removed from all Easywurld content on 2026-12-28;
  S01 and S05 were re-scripted and re-rendered in English.)
- **Money first, mission second.** Week 1 arc: origin → opportunity → first
  service → honesty → refusal → handover standard → direction. The mission
  arrives as an end surprise, never as the opening claim.
- **End every video identically:** rust line + `easywurld.com.ng/free-review`
  held 2.5s.
- **Never on camera:** "conglomerate" / "ecosystem"; income, sales or ranking
  promises; "number one on Google" guarantees; "we've helped N businesses";
  client names or logos without permission; Iman Gadzhi name-drop.
- **Honesty labelling:** fictional/mock-ups labelled on screen ("Fictional
  business, labelled on screen"); the 49 builds labelled concept; one-of-the-49
  only from Week 3, labelled concept.
- **CTA doors:** `/free-review` (default), `/handover` (handover-standard
  posts), `/offers` (the ₦5,000 guides).
- **Ownership standard:** domain and hosting in the client's name, logins and
  documents in their hand — the nine-point handover on `/handover`.

## 7. January 2027 calendar system

- **155 posts = 5/day × 31 days**, 7 days/week including weekends.
- **Slot 1 (07:30):** daily Easywurld STORY chapter (31 chapters; days 1–7 are
  the Week 1 S01–S07 scripts).
- **Slots 2–5 (10:00 / 13:00 / 16:30 / 20:00):** weekday segment bundles
  continuing the December master calendar's responsibilities
  (Mon 2,4,5,12 · Tue 3,6,8,9 · Wed 2,10,7,5 · Thu 4,11,9,5 · Fri 6,8,10,12 ·
  Sat 3,7,11,5 · Sun 2,4,6,12), each using that day's December topic.
- **Phases:** Week 1 Recognition → Week 2 Education → Week 3 Demonstration →
  Week 4 Conversion.
- **Source of truth:** `tools/calendar-january/content-pack.json` — all 155
  posts with beat scripts, captions, first comments, strip labels, rust words,
  element plans and `render_status`.
- **Builders (rebuild in this order):**
  1. `tools/calendar-january/build_calendar.py` →
     `docs/january-2027-content-calendar.csv/.md`
  2. `tools/calendar-january/build_content.py` → pack +
     `docs/january-2027-full-content.csv/.md`
  Render statuses survive rebuilds automatically.

## 8. Production pipeline (how every video gets made)

1. **Take the next posts from the index** — `content-pack.json` order is the
   render order; `render_status` tracks what is done.
2. **Generate VO** per post with voice-01 → `tmp/voice-pack/{ID}.mp3`
   (Week 1 stories: `tmp/voice/`). Voice text = the post's beat texts joined,
   verbatim.
3. **Render:**
   - Pack posts: `.venv-video/bin/python tools/video-week1/render_pack.py --next 10`
     (or `--ids JAN-03-S4,...`) → MP4 + SRT in `tmp/rendered/`
   - Week 1 stories: `.venv-video/bin/python tools/video-week1/render_prof.py --only S01,S05`
     → `tmp/prof-proof/*-prof.mp4`
4. **Spot-check frames** (beat mids + end card) before shipping.
5. **Package:** zip of MP4s + SRTs + captions file + schedule.
6. **Deliver:** upload to the Drive January folder
   (`1pQkQ7hUXOfYrvd_V9aROG9Ba2RCywkfp`); overwrite the Dropbox
   `/Easywurld January 2027 Calendar/` copies when calendar docs change.
7. **Commit** sources + pack status; push the session branch.

### Environment notes

- Python env: `.venv-video` at repo root (`pip install pillow imageio-ffmpeg
  numpy`). Fonts: `tools/render/fonts/`. Host sprites:
  `tools/video-week1/images/sprites-host/`.
- Sandbox resets can wipe `tmp/` and `.venv-video` — recreate the venv and
  regenerate VO when missing; committed sources are the recovery point.
- Git: work only on `arena/a79e78f4-easywurld-com`. If local falls behind
  origin: back up edited files, `git reset --hard
  origin/arena/a79e78f4-easywurld-com`, restore backups, commit, push.
- Merge the branch live before posting S06 (Day 6) — its caption links to
  `/handover`.

## 9. Key files

| File | What it is |
|---|---|
| `tools/video-week1/stories.json` | Week 1 S01–S07 scripts + captions (source of truth) |
| `tools/video-week1/render_prof.py` | Professor renderer (stories) |
| `tools/video-week1/render_pack.py` | Professor renderer (pack posts, from index) |
| `tools/calendar-january/content-pack.json` | 155-post index + render status |
| `tools/calendar-january/build_calendar.py` / `build_content.py` | Calendar + pack builders |
| `docs/cartoon-founder-style.md` | Full professor grammar + motion spec |
| `docs/january-2027-full-content.md` / `.csv` | Full-month posting pack |
| `docs/january-2027-content-calendar.md` / `.csv` | 155-slot calendar |
| `client/src/index.css` | Site brand tokens |
| `client/public/brand/` | Logo assets |

## 10. Status log

- 2026-12-28: Professor style adopted as mandatory house style for every
  Easywurld video. Motion upgraded to MOTION MAX (rise 90px elements, 40px
  captions, host bob ×8px/1.6s, timer gaps 0.22s, last-element dwell ≥0.85s).
  Pidgin removed from S01/S05 scripts, captions, the January pack and both
  builders; S01/S05 re-rendered in pure English. Renders continue from the
  index (`content-pack.json`): 17/155 done at adoption.
- 2026-12-28 (later): **Batch rendering scrapped/paused by owner.** Production now
  follows the Video Production Director workflow (`docs/video-director/`): creative
  brief + storyboard → narration/production instructions → render → frame QC →
  defect fixes → re-inspection → QC report — never "ready because it rendered".
  Pilot S01 director's cut passed QC after fixes: caption rust-keyword lookup bug
  (story captions rendered with NO rust keywords — now `rust_set(story_id, idx)`;
  standing rule: scan caption zones for rust pixels on every render), pidgin pill
  remnant ("na need." → "a need."), beat-6 clutter simplified, beat-0 pill replaced
  with a hand-drawn laptop sketch, narration-synced host poses, cream beat fades,
  idle bob refined to ±6px/1.8s (purposeful motion). Index marks reverted to 17/155;
  catalogue preserved for one-film-at-a-time production, beginner → professional.

## 11. Director skill & routing rules (adopted 2026-12-28)

- **Governing skill:** `docs/video-director/skill/SKILL.md` with the 24-point
  quality scorecard (`references/quality-scorecard.md`). Statuses: DRAFT /
  REVISION REQUIRED / READY FOR USER REVIEW / APPROVED (owner approval only,
  never self-approved). Every render is scored; blockers (invented claims,
  misleading CTA, unintelligible narration, unreadable text, uninspected
  final render) stop release regardless of score.
- **Routing Index v2 (EW-IDX-1226-A):** read the routed file per task (§3
  routing table) before inventing anything. The word "AI" appears in public
  copy only in The Everyday AI Prompt Desk (owner ruling 3). Banned words:
  delve, testament, beacon, tapestry, revolutionize, unlock, game-changer,
  seamless, elevate. Never invent results, clients, testimonials or numbers;
  demos labelled concept/sample.
- **Audio chain:** cut rumble below ~90 Hz, trim boxiness near 250 Hz, lift
  clarity near 4 kHz, de-ess, gentle compression; music 12–18 dB under
  speech; −14 LUFS, −1 dBTP. AI disclosure and sample labels ON.
- **Voice Direction Standard 01:** punctuation is a timing control (em-dash
  ≈0.7s held beat before reveals, ellipsis ≈0.5s); write for the ear —
  contractions, sentences under 12 words, one idea per sentence; 7-second
  opening test (announcer-like = regenerate); delivery notation
  Line/Pace/Direction per line. Renderer tightening revised: only silences
  >1.0s are cut (to ~0.6s) so deliberate held beats survive.
- **Skill Ladders governance:** L1 Basic → L2 Intermediate → L3 Advanced →
  L4 Expert per course, owner gate tests, AI never self-rates. Course 09
  (production) current level: L1 — evidence task = S01 v2 full cycle under
  owner review. Known L1 errors to remove first: text-only visuals, repeated
  scenes, unmastered audio, approving because it rendered.
- **Open owner decisions (flagged 2026-12-28):** accent palette (site rust
  #9e4e2c vs Director-skill old gold #D4AF37 vs Routing Index palette without
  accent); body font confirmation (Inter per ruling 4 vs Nunito Sans per
  Routing Index); CTA grammar (URL door vs WhatsApp-first per Video 01);
  January cadence (current 5/day vs Routing 12/day + 36-topic pool);
  Video A vs B reference (Routing Index: none approved yet).

## 12. BRAIN keyword protocol (adopted 2026-12-28)

- **"brain"** (owner, any chat) → open `docs/video-director/job-router.md`
  (the BRAIN master routing) first, then the routed files for the job, and
  name what was opened before starting.
- **"check the drive"** → search Drive first (Dropbox too when footage or
  references live there) before writing/building; report findings.
- **Voice work:** governed by the Voice Performance Director skill
  (`docs/video-director/skill-voice/SKILL.md` + references; Drive zip
  `1nNP2326ByJSGMFkT-9fhc7ael5EUhpg3`) together with Voice Direction
  Standard 01 and the measured targets in
  `docs/video-director/voice-analysis-dropbox-ref.md` (−14 LUFS, scaled
  gaps median ≈0.2s, held beats only where mapped, bed ≈−40 dBFS).
  Performance map per line before generation; engine identified before any
  markup; never claim a voice fix without listening.
