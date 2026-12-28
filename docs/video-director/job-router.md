# JOB ROUTER — read this before any job (the anti-scratch rule)

Adopted 28 Dec 2026 after the Drive audit (`drive-audit-improvement-plan.md`)
found the cause of beginner output: the finished professional system already
existed in Drive, and work was started from scratch instead of from it. This
router makes reuse the default path, mechanically.

## Rule 0 — dispatch protocol (every job, no exceptions)

1. **Classify the job** using the table below.
2. **Open the routed files first** (the exact Drive IDs / repo paths listed).
3. **Say which files you are using** in chat (name + version) before building.
4. **Reuse the registered tool/asset** — a new build is allowed only when the
   routed file is missing or provably unfit; log the gap in the audit doc.
5. **Pass the QC gate** for that job type before calling anything "done".
   Rendered ≠ ready (Director skill). Owner approves; never self-approve.

Governing layer for all rows: AI Routing Index v2 EW-IDX-1226-A + Owner
Decisions rev B (Easywurld Brain Index folder) + `docs/brand-kit.md` §11.

## Dispatch table

### 1. Professor-style video (the S01 line — current production format)
- **Open first:** Director skill `docs/video-director/skill/SKILL.md` +
  `references/quality-scorecard.md` · Routing Index v2 §6 video rules
  (Drive `1KGezYaQ8M3AchrR-DD32Vn9pDM5dx2bp6kBzKjVrdN8`) · Edit Library
  (Drive `1zzyccu4QRUsoarfY83lwYtXeSKfwTedpcbxYsrXI3wM`) · Voice Direction
  Standard 01 (Drive `1jhf60P-5Tm6NPQThuvFFIg5Y2umaA3_D`) · brand kit §11 ·
  `docs/video-director/voice-analysis-dropbox-ref.md` (measured voice targets)
- **Use:** `tools/video-week1/render_prof.py` (needs `--voice-dir` + `--out`);
  script source `tools/video-week1/stories.json` / content-pack beats;
  reference frames `tmp/ref-professor-montage.jpg` (Drive
  `REFERENCE-professor-frames.jpg`)
- **Gate:** Director workflow Stages B→F; scorecard ≥22/24, zero blockers;
  rust-pixel scan on captions; owner approval. One film at a time.

### 2. Short/reel video from images or footage (the other tested lane)
- **Open first:** Video Pipeline process doc (Drive
  `1QEC8KFHTxh8ra_HhNAXse6HnHKXo5p7bb-SJd1nLqNI`) + test-result doc (Drive
  `1JWapvZ-zu9Zm0JtRx9iBHpjq6y4GS_2a4AYtZ4IFowE`) · Edit Library (as above)
- **Use:** `reel_builder.py` (Drive `1v1Zvc2WZhAnJQ46HyBw3l9M9mGYS-tyt` —
  tested end-to-end 14 Dec; copy into `tools/` when used, do not rewrite);
  shot list per phrase (Brain `00-START-HERE` format); drawtext captions, no
  apostrophes/colons in caption text, ≤4s static per shot, no two consecutive
  transitions alike
- **Gate:** same scorecard as row 1. Captions lower-third in this lane
  (professor lane keeps upper eye-rest zone).

### 3. Voiceover / narration (any video)
- **Open first:** Voice Direction Standard 01 (§§2–6: punctuation timing,
  write-for-ear, 7-second test, delivery notation, owner-recording tips) ·
  Routing Index audio chain · `voice-analysis-dropbox-ref.md` targets:
  **−14 LUFS / −1 dBTP measured; default gaps median ≈0.2s (scale, don't
  quantize); authored held beats 0.5–0.9s only where the script marks them;
  NO digital-zero gaps — bed (music/room tone) ≈−40 dBFS under speech, music
  12–18 dB under voice**
- **Use:** casting by owner ear (`add_voice` → `generate_speech`), or
  owner-recorded voice per Standard §6 (small soft room, phone 20cm
  off-axis, standing, 3 takes of line 1). voice-02 rejected — never use.
  Auto-assigned voices (voice-03, voice-04) are NOT owner picks.
- **Gate:** owner passes the 7-second opening test before full narration;
  loudness/gap report attached to QC.

### 4. Script / storyboard / story
- **Open first:** Addendum B storytelling + attention modules (Drive
  `1WfnixCd-_OHjDix0sSFSkQ9iNIIiMAuoh1AIY8IVyGU`) · Pain Sessions 01+02
  (Drive `1jP5aCG1Zsgq-j56Mai50MvBhoBNzhpbjHqWya1KbrjU`,
  `1UNWsS7YesodWOsDVnLSFjNPGBFoGKbhP7dDzhmnjQBM`) + Pain Index spreadsheet
  (Drive `14AVuNyKMUDWJFqZA3RSESD5OfyxhuA3oVmWcQYLkjwc`) · Director Stage B ·
  Brain shot-list format (phrase → caption → visual matching meaning →
  Edit Library pick)
- **Rules:** buyer is hero, Easywurld is guide; real moment with permission
  or labelled SAMPLE; mockups typeset only, never AI-rendered UI; open loops
  opened in first third must pay off on screen; subject-matched visuals, no
  plain-text-as-main-visual (Routing Index v2)
- **Gate:** owner approves storyboard before any render (paper stage first).

### 5. Content topic / research
- **Open first:** Routing Index §§3–4 routing table · Research Library
  (folder `1FdvXrtWAJqvOfrjS3tT1-m7oT7Hae8kw`; vol 00 Audience & Psychology
  `1a3wWRNCBKUxJS6sXS8a-XEOYMKf5pzbAk9LT4_rWOjw` first) · Pain Index
- **Rules:** never invent market facts, numbers, clients or results; read the
  routed volume before writing; report files used + version.

### 6. Carousel / static image post
- **Open first:** Content Intelligence Upgrade v2.1 (Drive
  `1NhhV8fHGHC4tKrlq_fUhXoC9_P3dGsqbkYKJ5bdLY_c`) · Carousel Audio Review
  rules (focal point, stable-crop state change, beat-2 payoff) · Visual
  Template Library (folder `105KWR6-r7Rr0EKsTF8SZsRnJsM3walk5`, 85 SVGs)
- **Holds (respect):** templates REVIEW ONLY — nothing approved for
  publication; fonts/licence unverified there. Gates G0–G5 in the Upgrade doc.

### 7. Publish / schedule / posting
- **Open first:** Social Kit, Offers & Phone Planner folder (Drive
  `1QNrhTHVcCIJGu_SpgSZ95K45c2D4qQv-`) — contains Facebook Zero-API
  Scheduler, Launch Content, Social Kit. **UNEXPLORED as of 28 Dec 2026 —
  read before promising any posting workflow.**
- **Open conflict:** cadence 5/day (current calendar) vs Routing Index
  12/day own pages + 36-topic pool — owner ruling required.

### 8. Offers / pricing / sales copy (site or post)
- **Open first:** Owner Decisions rev B (Drive
  `1DvCuC7bGyzJjMVKw7g7XhhPF2STouXKukcxTy_-jM7I`) · Offers material inside
  the Social Kit folder (row 7)
- **Rules:** price shown as range, exact price by direct contact; no
  guaranteed rankings/results; word "AI" only in The Everyday AI Prompt
  Desk; banned words: delve, testament, beacon, tapestry, revolutionize,
  unlock, game-changer, seamless, elevate.

### 9. Website work
- **Open first:** this repo `client/` · design tokens `client/src/index.css`
  · `docs/brand-kit.md` · Skill Ladders error list (12 named errors)
- **Gate:** typecheck + tests + sitemap check before push.

### 10. Adopting a new tool / skill
- **Open first:** Tools & Skills index EW-TOOL-1226-A rev B (Drive
  `1zMpSsNg9gHp2jx69XveFRV59nr2HiS-5ph7z-YSS7u0`) — 7 indexed repos, licences
  recorded, **none run yet** as of 26 Dec
- **Rules:** verify licence; test on one real job; log result in audit doc
  before adopting. No tool produces evidence or decides strategy.

## Reuse register (finished assets — use these, do not rebuild)
- `reel_builder.py` — tested pipeline core (Dec 14 TEST-reel PASS)
- Edit Library — 100 transitions/motions/grades + 10 assembly patterns
- Visual Template Library — 85 editable SVGs (holds in row 6)
- Director skill + 24-point scorecard — `docs/video-director/skill/`
- `render_prof.py` + content-pack (155 posts, status index) — production lane
- Voice Direction Standard 01 · Addendum B · Pain Intelligence (26 records)
- Reference frames from Dropbox professor videos (Drive
  `REFERENCE-professor-frames.jpg`) · Video 01 script spec (blocked at
  WhatsApp verification gate — row 3/7 to unblock)

## Standing bans (owner rulings)
Batch rendering (scrapped — professor lane, one film at a time) · pidgin on
camera · sprite-cartoon renderer (rejected) · invented claims/results/
clients/testimonials · "conglomerate"/"ecosystem" on camera · Iman Gadzhi
name-drop · voice-02 · approving any render without inspecting it · calling
an auto-assigned voice the owner's pick.

## Every video ends identically
Rust line + `easywurld.com.ng/free-review` held ≥2.5s (CTA grammar conflict
flagged in audit §4 — URL door is the shipped default until owner rules).
