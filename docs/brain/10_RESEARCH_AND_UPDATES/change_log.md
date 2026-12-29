# Change Log

Newest first. One entry per change, with the reason.

## 28 December 2026 — LinkedIn: funnel researched, 12 posts written

- `docs/linkedin-funnel-2027.md` created (EW-LI-1227-A). **Owner's request: "short form for LinkedIn… research the repo, the Drive and the web for a good marketing funnel."**
  - **Sources named:** this repo, the Drive (`easywurld-brand-kit.md`, `Professor-style-spec.md`, `START-HERE.md`, `AUDIT-and-improvement-plan.md`, the 155-post calendar) and six 2026 LinkedIn sources cited inline. Published benchmarks are cited; every Easywurld rate is marked **ASSUMPTION**.
  - **The finding that shapes it:** LinkedIn buys by conversation, not checkout. So the funnel is film → profile → DM → free review → call → written quote, not post → landing page → form.
  - **Resolves the CTA-grammar conflict the Drive audit flagged (§4.3):** the professor end card keeps `easywurld.com.ng/free-review`; the post asks for one keyword; the DM carries the conversation. One grammar, three surfaces, no film re-rendered.
  - **Stated plainly:** 12 posts a month from a standing start produces roughly two calls and four reviews, not a project a month. LinkedIn's January job is conversations and proof material.
  - **Delivery detail:** export a 1080×1350 variant of each professor film for the feed (4:5 is the LinkedIn sweet spot); upload natively; no URL in the post body.
- `docs/linkedin-january-2027.md` — **12 posts ready to schedule** (Tue film · Wed text/document · Thu film), each with on-screen hook, professor beat script (strip labels, rust words, host poses, builds), finished caption, first comment, keyword and DM script. Plus the five DM templates, the day-14 stop rule, and the asset list still to build (8 films, 2 six-slide PDFs).
- `docs/linkedin-january-2027.csv` and a **LinkedIn Jan 2027** tab in the published sheet — 12 dated rows, the rules block and the weekly metric targets.
- `docs/content-calendar-2027-01.md` — header now points at the Drive's 155-post (5/day) system and says what this file is: the substance layer under that cadence, not a competing calendar.

## 28 December 2026 — Marketing structure and funnel audited

- `docs/marketing-structure-and-funnel.md` created (EW-MSF-1227-A). **The owner's request: "make research, let's know our marketing structure and our funnel."**
  - **Method:** every claim read out of the repo, with the file named. Counted: 7 services, 49 concept builds, 17 answers, 9 packs, **0 client projects**. No invented statistics anywhere in the document.
  - **Five engines identified** — found (search), feed (social), direct WhatsApp, direct email, repeat/referral — with status each: 1 built and unindexed, 2 material-ready, 3–4 written but not running, **5 not built**.
  - **Funnel mapped against the code**, stage by stage (`/api/lead` → sheet → reply → free review → call → quote → paid → proof). Finding: **the plumbing is complete and the instrumentation is absent.** No time-to-reply, no review-sent flag, no close reason, no pack-sale row, no UTM tags on published links. Three columns and two conventions fix it.
  - **The open loop:** `clients.ts` is empty, so nothing returns to Attention. That is why the proof loop matters more than more pages.
  - **5-a-day answered with arithmetic:** 150 posts/month is 50 hours of making at 20 minutes each. The only sustainable shape is one new idea a day and four reformats — 45 minutes, three channels. "The cap is a ceiling, not a target."
  - **Funnel model:** 3 projects ← 9 quotes ← 13 calls ← 26 reviews ← 2,600 visitors. Every rate marked **ASSUMPTION**; the recommendation is to replace each with a measured figure after 30 days.
- `docs/content-calendar-2027-01.md` — new §2b adds the 5-a-day format layer on top of the four hero posts. The calendar does not become 150 posts; it gains two small posts a day, and only from a diagnosis.
- Google Sheet extended with two tabs: **Daily slots (5x)** and **Funnel model** (live formulas; the assumption cells are the only inputs).

## 28 December 2026 — January 2027 content calendar

- `docs/content-calendar-2027-01.md` created (EW-CAL-1227-A). **The owner's request: "start with the January content calendar."**
  **Why:** `solution-as-proof.md` §10 already answered the January question — January's content comes from January's diagnoses. This file is that answer written out as dates, so the month has no blank page and no fabrication risk.
  - **Shape:** 2 diagnoses a week → 2 sample builds → 4 public posts (Tue video, Wed answer, Thu carousel, Sat offer) + one Friday video marked optional → 2 outreach messages. **21 posts, 4 weeks, one recording day (Sat 2 Jan, 2 h).**
  - **All eight faults are ours, none is a client's:** each targets a business type and a visible fault, published anonymised by default. **No name, logo or result appears anywhere in the calendar.**
  - **Prices:** only ₦5,000, only for the nine packs. Four packs rotate across the four Saturdays.
  - **Stated limit:** a diagnosis without outreach is a failed week; the Friday log measures replies, not likes.
- `docs/content-calendar-2027-01.csv` — the same 27 rows, machine-readable for a calendar import.
- Google Sheet published copy created: `1BaFux-Fg0foKi049KQoxP23YrdZMwJSWYpjz6m-FMdk` — five tabs (January 2027 · Post copy · Diagnoses · Friday log · Rules). **Published copy only. The repo file wins and the sheet is replaced, not merged.**
- **Conflict recorded, not resolved:** offer 6 is the public product "The Everyday AI Prompt Desk", and Brain rule 5 forbids the word "AI" in public copy. One of the two must move. **The calendar does not promote that pack until the owner rules.** Filed under open items §8 of the calendar.

## 26 December 2026 — Course 01 written; Customer Pain Intelligence Engine built

- **Course 01 — Marketing Strategy**, 14 modules. EW-C01-1226-A. Published — `1vHWHHeDjMqODCWeXSwyYzZxpNltJQFoexQLduJ993BI`.
  - M12 adopts the **Intelligence Loop** (LISTEN → DIAGNOSE → DECIDE → CREATE → CHECK → DISTRIBUTE → LEARN) from the Merged Curriculum Map as the standard cycle for every service.
  - M14: only three reasons to change a strategy — evidence changed, assumption wrong, capacity overestimated. A competitor's move, a trend, a quiet month are not reasons.
  - Three refusals at the top: no invented market data, no goal without a number and a date, no strategy that requires the business to become someone else.
- **Customer Pain Intelligence Engine** built: `06_WORKFLOWS_AND_SOPS/customer-pain-intelligence-engine.md`. EW-PAIN-1226-A. Published to Core — `1aP7t6SMz7C5aUWKm-Erc5NYd_h1Qpp0OJtrUJcTy4Oc`.
  - 32-field record schema, four evidence grades (OBSERVED / SOURCED / INFERRED / HYPOTHESIS), duplicate rules, append-only index, session report structure.
  - **No session has been run and no index entries exist.** Stated in the document itself.
  - Index template created: `07_CASE_STUDIES/pain-index-template.csv`, 32 columns verified against the schema.

## 26 December 2026 — Course 06 extended to 20 modules (rev C)

- **Course 06** went from 13 to **20 modules**. EW-C06-1226-C. Published — `16OZpozfAXV_GwgRLCl1aTHEmu5CNHhZ0ePn4h7ggrHc`.
- Added M14–M20, covering ground the Academy's copywriting module lists but the first pass did not:
  - **M14 Frameworks** — all eight (AIDA, PAS, BAB, FAB, 4Ps, QUEST, StoryBrand, JTBD) in a table with the condition under which each _fails_. The Academy's own requirement: understand when a framework is useful rather than forcing every piece into one.
  - **M15 Sales pages** — length equals objection count. Long copy is not padded copy.
  - **M16 Lead magnets** — must be complete and useful without a purchase.
  - **M17 Email** — one follow-up, carried over as a stop rule.
  - **M18 Objection copy** — answers placed one block _before_ the doubt, which makes the FAQ redundant.
  - **M19 The editing ladder** — structure, paragraph, sentence, word, mechanics. Proofreading is the last rung and never the first.
  - **M20 Voice across clients** — five clients need five voice sheets, or they all sound like Easywurld.
- Course test extended to nineteen requirements.

## 26 December 2026 — Course 05 written

- **Course 05 — Social Media Marketing**, 13 modules. EW-C05-1226-A. Published to Service modules.
  - **M4 is the cadence ruling in its permanent home**: Easywurld's own pages may run 12 a day; client accounts 3–5 maximum; first post of the day is Easywurld's own. Course 09 M12 points here.
  - **M7** answers complaints in public and never deletes a fair one. **M10** forbids holding a client's password, publishing a customer's private message, or using client work in a portfolio without permission.
  - **M5** refuses to fix platform specifications: they must be checked on the platform, on the day, and are marked unverified until they are.
  - Four refusals stated in the opening: bought followers, engagement pods, invented reach statistics, and any claim to know how the algorithm works.

## 26 December 2026 — Courses 13 and 14 written

- **Course 13 — Search Visibility and Answer Engines**, 12 modules. EW-C13-1226-A. Published — `1x0oaKENB6VdwNM5g8Rdw7nFuYrnbMhN8_EAB9IUIJxo`.
  - M1 separates _invisible_ from _unpersuasive_ before any work is sold — the most common misfire in this service.
  - M6 fails any bought review or incentive. M9 fails any bought link.
  - M12 refuses the ranking guarantee in the scope note itself.
  - No keyword volume, ranking or traffic figure is quoted: none has been checked for Lagos.
- **Course 14 — Sales and Conversion Conversations**, 13 modules. EW-C14-1226-A. Published — `1Mb44LSSnFEkAts_xXjqWTCmThpfvGzKMDoGPhysyjYQ`.
  - M1 requires naming what the buyer does _not_ need.
  - M6: reduce scope, never price. M9: no price cut without a matching scope cut. M10: one follow-up, ever. M11: no work before a written scope, price and start date.
  - M5 carries the deposit conflict; the figure is not stated.

## 26 December 2026 — Course 02 written; Core Web Vitals researched

- **Course 02 — Web Design and Digital Presence** written, 13 modules. EW-C02-1226-A. Published to Service modules — `10PaFKcvjvnjDuWWXy8GqqvnpfJc2pBV1gYqjjwH1D64`.
  - **M8 is SEO**, moved into Course 02 by the Owner Decisions and expanded with the answer-engine layer.
  - **M10 carries researched figures.** Verified 26 Dec 2026 against Google Search Central and web.dev: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**, measured at the 75th percentile on CrUX field data over a rolling 28-day window, mobile and desktop separately. Thresholds unchanged since March 2024 — several 2026 blogs claim otherwise and are wrong. INP replaced FID in March 2024; Chrome 151 (28 July 2026) added soft-navigation measurement for single-page sites. Supporting: FCP ≤ 1.8 s, TTFB ≤ 0.8 s.
  - **M12 draws the scope line**: domain in the client's name, hosting and maintenance excluded unless priced, backups named. Core A §7 applied.
- Research recorded in `source_register.md` row 16.

## 26 December 2026 — Course 09 completed; Course 12 written

- **Course 09** completed: M2–M7 and M9–M13 written, so all 13 modules exist. EW-C09-1226-B. No fixed length or slide count anywhere; 1080×1350, 1080×1920 and 9:16 retained as dimensions. Published to Service modules — `1OHhPycu3nVa6piKZh-zDDUfn-fWrX3eUxkgOB7P2nX4`. Supersedes the partial EW-C09-1226-A.
  - M12 carries the owner's cadence ruling: Easywurld's own pages may run 12 a day; **client accounts 3–5 a day at most**; first post of each day is Easywurld's own page.
  - M13 carries the five-line pre-flight: facts, permission, brand (including the no-"AI" rule), technical, message.
- **Course 12 — Design Principles** written, 12 modules. EW-C12-1226-A. Published to Service modules.
  - Ink colour discrepancy flagged: Brand Profile `#111111`, site `#14170f`.
  - Fonts recorded as pending owner confirmation: Lora headings, Inter body.

## 26 December 2026 — Published to Drive (6 documents)

Owner instruction: _"publish but change the figures that i asked and then u publish it."_

| Document                                        | Folder          | ID                                             |
| ----------------------------------------------- | --------------- | ---------------------------------------------- |
| AMENDMENT — Video Length and Slide Count        | Core            | `1yVjU_h5kw7j_dmngtLFsT2hchCTRzuBNShgKGe-DZs4` |
| COURSE 08 Paid Advertising (offer on hold)      | Service modules | `1Ryg8bqMGqvkQDDDyizsoOFyJ6hDpvy6HkuXk1N0eQvQ` |
| COURSE 09 Carousel and Video (partial, M1 + M8) | Service modules | `16A_vhYdZ9vfoYpXESs5R31-hp5MDuVD0tKg8Wbgo34g` |
| OUTLINE — Merged v2 **REV B**, 14 courses       | Core            | `1Gi03dlV1n0ZKhZ-81se9BcgELryG-1W7i9WI3kPPIbE` |
| COURSE 06 Copywriting **rev B**                 | Service modules | `1FDvRgkfxnJpd4nSlOsLc9IoBUpMVTXJ51c-U7N5IMzQ` |
| COURSE 03 Landing Pages **rev B**               | Service modules | `1pzQOZCo5Pe_a4eCsWEHaF6jdskdxo4Fyo3GAQeJg`    |

**Owner rulings this turn:** Courses 13 (search visibility) and 14 (sales) **kept** — the outline stays at 14 courses + 2 core files. Payment route, ads fee and hourly rate left open at the owner's request.

**Superseded in Drive (left in place, not trashed):** the earlier EW-C06-1226-A and EW-C03-1226-A copies, and OUTLINE EW-OUT-1226-A.

## 26 December 2026 — Owner rulings applied; Course 08 and Course 09 written

- **Course 08 — Paid Advertising** written (13 modules). **Offer marked ON HOLD** pending ARCON registration; the course continues. ARCON requirements marked unverified; no fee or penalty quoted.
- **Course 09 — Carousel and Video Production** created as a **partial** file: M1 and M8 written to the new rule that **length and slide count are set by content and format**. All fixed figures withdrawn.
- **Course 06** — M13 Addendum B status changed to _approved subject to pending edits_; cake material removed (Easywurld does not sell cakes); deposit conflict and pending-owner items recorded; "six slides" removed from M9 sources; link to Course 12 added.
- **Course 03** — ARCON hold, deposit conflict and pending-owner items recorded; link to Course 12 added.
- **Core A** — Appendix 1 marked EXCLUDED per ruling 10. Only sections 1–9 are used.
- **Source register** — elephchild course reclassified as _learning source only_; three new sources added, including ARCON as UNVERIFIED.
- **Merged outline** — revision block added: Course 12 is Design principles, Course 13 withdrawn (SEO inside Course 02 M8), Course 14 folded, paid-ads offer on hold. **Net: 12 courses + 2 core files.**
- **Owner decisions record** created: `10_RESEARCH_AND_UPDATES/owner-decisions-26dec.md`.
- **Nothing published.** No Drive write, no GitHub push, no site change, no price changed, no file moved, renamed, trashed or merged, per the owner's instruction.

## 26 December 2026 — Course 03 written in full and published

- `02_ACADEMY_CURRICULUM/course-03-landing-pages.md`: 13 modules, EW-C03-1226-A.
- Published to Drive, **Service modules** — `199Fw2Ki5L5uLeXtTg4Sa5ROZcpTKnxri8ZiSLrwRhzA`
  **Why:** second course in the approved build order (Phase 2). GitHub remains unavailable at the owner's instruction; Drive is the publish target.
- 21 questions put to the owner in writing, covering money, cake-order terms, brand rulings, curriculum rulings and pace. Course 03 M11 and M12 cannot be completed without answers 1–4.

## 26 December 2026 — Course 06 written in full; four documents published to Drive

- `02_ACADEMY_CURRICULUM/course-06-copywriting.md` written: 13 modules in the full format, with assessment questions, competency tests, Lagos notes and source notes. Deliverable: EW-C06-1226-A.
- Published to Drive, Easywurld Brain:
  - Course 06 → **Service modules** — `1fuIZQDtSA4tXcXR8ckI0YELq_Uvawl9etUTH1k9fQEg`
  - Core A Identity → **Core** — `1d4LykPBaHfvIlV7ET_4C4xiOy0QeLCKARUsmGw5HdiQ`
  - Merged Outline v2 → **Core** — `1atO7D5EwSyUMqTDhzW9JkjfQaVroeIr9Moh6LXK_uXw`
  - Solution as Proof → **Core** — `1XR1M3HtjTkzRJ71h6ki7jIy08sstt86QRTCOTx2H9pE`
    **Why:** owner lifted the Drive restriction ("you have both"). Run as new files; nothing existing was moved, renamed, trashed or merged.
- GitHub mirror **still not created**: repo creation returns `403 Resource not accessible by integration`. The private repo must be created by the owner first.

## 26 December 2026 — Repository created

- Created private repository `easywurld-ai-academy`.
  **Why:** `easypessy/easywurld.com` is public. Strategy, pricing and course material must not sit in a public repo. Owner ruling: _"put in the both but it should be a private github repo."_

## 26 December 2026 — Core A filed

- `01_BUSINESS_KNOWLEDGE/identity_and_standards.md` added: the owner's Business Identity and Operating Foundation v1.0, complete, with reconciliation notes and a record of the paste damage.
  **Why:** it is the reference every course and every public deliverable depends on.

## 26 December 2026 — Pricing pointer

- `01_BUSINESS_KNOWLEDGE/pricing_and_offers.md` created as a pointer, containing no figures.
  **Why:** owner ruling, _"yes, a pointer."_ Prices must have one home — the Offers Master.

## 26 December 2026 — Workflow: Solution as Proof

- `06_WORKFLOWS_AND_SOPS/solution-as-proof.md` added.
  **Why:** owner's direction, _"use the solution as content then message the companies about it or let them find us."_ Converts an idea into a repeatable loop with consent rails, and answers the empty case-studies problem without inventing proof.

## 27 December 2026 — motion, and the marquee that should never have been there

**Owner: "add some animation also."** Done, and it turned up an old lie in the process.

**Nine entrances, 340–620 ms, each plays once:**
· the honest line's rule draws itself, then the sentence rises 10 px;
· the docket settles, then its barcode prints across it left to right;
· the footer facts arrive one after another, 55 ms apart;
· the hero's three answers land in order as the page opens;
· a text link's rule thickens on hover by 1 px — no lift, no shadow.

**Nothing loops.** No carousel, no counting number, no parallax, nothing that moves while you read.

**What the animation request exposed:** the old home page still carried an **infinite CSS marquee** (`.marquee-track { animation: mq 38s linear infinite }`). The audit's "nothing auto-rotates" check only ever read JavaScript for `setInterval`/`autoplay`, so it had been passing this for weeks — and my own deck page said "nothing scrolls". Both were wrong.

Fixed: the marquee is gone. The same eight words are now the **band under the hero**, which prints in once from the left and stops. The audit now reads the stylesheet too (`animation: … infinite`) and would fail on it. The `live-tag` dot on project cards was the other infinite animation; it pulses three times and settles.

**Reduced motion is the default state, not an exception.** Every animation hangs off an `.in` class added by an observer; without JavaScript the content is already visible and simply never moves, and with `prefers-reduced-motion` the class lands immediately with animation switched off. Tested: no `infinite` anywhere in the CSS, no base element that starts at `opacity: 0`, and every animated selector covered by a reduced-motion block.

**Verified:** `tsc` clean · **72/72 tests** · build clean · **TEST-003 11/11** (with the tightened check) · deck 19 pages.

## 27 December 2026 — the spark: a docket, a line, a strip

**Owner's note: "nothing to spark interest or make it memorable."** Fair. The layout was correct and forgettable. Three devices added, all static, all built on the brand as it is:

1. **The docket.** Every page in the nav now ends with a receipt: what the page was, what happens next, the terms in small type, and a number (No. 01 Home → No. 06 Contact). It is the record card from the hero coming back at the other end of the page. It cannot become a lie: every line on it already appears higher up the same page.
2. **The honest line.** One blunt sentence under every headline, in mono, behind the same 28px rule, in the same slot on seven pages. _"If you do not need us yet, we will say so."_ A voice only carries if it is in the same place every time.
3. **The footer strip.** The whole studio in one line of mono, under the footer links.

**Nothing moved.** No carousel, no counter, no video: the audit checks for exactly that and still passes 11 of 11. Rejected: a marquee (fails "nothing auto-rotates" and adds motion nobody can quote).

## 27 December 2026 — ₦ was silently missing

Found while drawing the deck: **Inter, Lora and JetBrains Mono have no U+20A6 (₦) in the Latin subsets.** The PDF had been printing "From 5,000" on Offers since the first render, and the live site was relying on whatever font the visitor's device happened to have — on a phone without the glyph that is a hollow box in front of every price.

Fixed at source: a **one-glyph fallback font** (DejaVu, Bitstream Vera licence, notice shipped in `public/fonts/DejaVu-copyright.txt`), subset to U+20A6 alone, declared with `unicode-range` so it downloads only when a price is on the page and cannot touch any other character. It sits after Inter/Lora/Mono in all three stacks. The deck now embeds a matching one-glyph TTF and composites the sign, because pdf-lib draws nothing for a missing glyph and says nothing about it.

**Guarded by tests** (`client/src/components/site/devices.test.tsx`): the two subset files must exist and be non-empty, the `unicode-range` must be declared, and the fallback must be in all three family stacks. A missing glyph is not an error anywhere; it is just gone, so it needs a test rather than a review.

**Verified:** `tsc` clean · **69/69 tests** · build clean · **TEST-003 11/11** · deck 18 pages.

## 27 December 2026 — the other six pages, in the brand

**Layout pass applied to Services, Offers, Work, Case study, About and Contact.** A CSS layer over the existing structures, not a rewrite — because reading the pages changed the plan.

**What I found when I opened them:** Services is not seven cards. It is an intro, a three-second "in short" strip, then **one block per service** (what it is, whether it is for you, what you get), plus an FAQ. My drawing on page 5 had flattened that into seven rows. **Flattening it would have deleted content to make a picture true** — which is the opposite of "keep the important things from the other site".

**So the drawing was corrected, not the page.** Page 5 now shows the real structure, and its footnote says the drawing covers the first screen and the first two blocks. The PDF stopped overstating; the page kept its content.

**What the layer does:** `svc-short` becomes a three-column hairline strip; `svc-items` a two-column list with one rule per row; `svc-faq-item` loses its boxes and becomes ruled rows; cards and work cards become paper with a hairline and hover changes **border colour only** (no lift); `filters` become one line with mono counts; offers tables get a real header and ruled rows; case-study blocks get a hairline and mono kickers; `.pull` gets an accent left rule; `.note` and `.hint` set in mono.

**Deck corrected, same day.** The review PDF was 15 pages and claimed three things that were no longer true: it approved "paper, one ink, one green" and "the new mark", and it had no About page while the site has one. Revision D is **16 pages** — About desktop added as page 14, TEST-003 and Decisions renumbered — and page 16 now approves _the layout only_, naming the brand as fixed. Page 15's contrast column carries the eleven brand pairs (closest: terracotta on cream, 4.84:1).

**Verified:** `tsc` clean · **60/60 tests** · build clean · **TEST-003 11/11**.

## 27 December 2026 — Owner ruling: keep the brand. Layout only.

**The owner's ruling, recorded verbatim in effect: "it only changing the design idea not the colour or font."** Everything I proposed that touched identity is withdrawn.

- **Palette restored to the brand, verbatim from the file:** cream `#FBE7C5` page, beige `#F1EBDF` panels, ink `#14170F` / `#3D4438`, muted `#5F6659`, green `#144D3C` / deep `#0A4937`, terracotta accent `#9E4E2C`, line `#DBD3C4`.
- **The logo is back:** `mark.png` / `mark-256.webp` in the header, `mark-light.png` in the footer. The three-rule mark I drew is **kept on disk, used nowhere, named as superseded** — it was not deleted.
- **Fonts were never changed:** Lora, Inter and JetBrains Mono, self-hosted, as they were. Checked before claiming it.
- **My "the terracotta is rejected" page in the Ledger deck is withdrawn.** The owner overruled it. The deck (EW-TOOL-1226-A colour argument) is **superseded as a colour ruling** and stands only as a layout document. Recorded rather than quietly deleted, because a design argument that gets overruled should say so in writing.
- **What stays new:** the layout. Asymmetric hero with the record card, numbered sections, hairline rules, mono labels, buttons that change colour instead of lifting, 2 px focus ring, 44 px targets.
- **Contrast recomputed on the brand palette — 11 pairs, all AA.** Tightest: **accent on cream 4.84:1**, accent on beige 4.94:1. Both pass, and both are now checked on every run of TEST-003 for exactly that reason.
- **Verified after the revert:** `tsc` clean · 60/60 tests · build clean · TEST-003 11/11.
- `easywurld-whole-site-review.pdf` re-rendered in the brand palette; page 3 shows the cream page and the beige record card as they will actually ship.

## 26 December 2026 — TEST-003 run, and the whole site drawn for approval

**TEST-003 — 11 automated checks, 10 routes, 8 assets. 11/11 pass.**

- `tools/render/audit003.mjs` — the Web Interface Guidelines applied without a browser: focus ring, reduced motion, no autoplay, image dimensions, alt text, form labels, `lang`, tap targets, `font-display`, no third-party requests, capped measure. Contrast computed for nine token pairs: **all above AA** (5.32:1 lowest).
- **The first two runs failed, and both times the fault was the test**: a regex that stopped at the first `>` inside a JSX template string, and a comment that mentions an image. Fixed, re-run, 11/11. Recorded in the test's own notes.
- **Five things remain unverified and are named as such** — LCP/INP/CLS, keyboard traversal in a rendered page, tap geometry at 390 px, cross-browser rendering, screen-reader announcement of the description list. No browser, so no pass.

**`07_CASE_STUDIES/easywurld-whole-site-review.pdf` — 15 pages, 63 KB.** Home, Services, Offers, Work, a case study and Contact, each at 1440 × 860 and (six of them) at 390 × 812, plus cover, how-to-read, TEST-003 results and the decisions page.

- **Drawn to spec, not screenshotted** — stated on the cover, because there is no browser here and a PDF that pretends to be a screenshot is a lie.
- Prices are read from the site's own data file (`OFFER_PRICE`), not retyped. Case studies stay labelled "Concept Project".
- `tools/render/render-site.js` — the renderer. Phone pages are 1440 × 1080 so a 812 px frame cannot run off the page (it did in the first draft).

**Nothing is deployed.** The site still runs revision one of Home. The build follows the PDF, not the other way round.

## 26 December 2026 (shipped) — Site v2 "The Ledger" is live in the build

Approved from the Drive PDF, then built. **`npm run build` clean · `tsc --noEmit` clean · 60/60 tests pass.**

- **Palette replaced.** Paper `#FBFAF7`, one ink `#14170F`, one green `#1F4A3F`. **The terracotta accent is removed** — it was competing with the action. Contrast measured: ink 17.36:1, ink-2 10.86:1, muted 5.82:1, green 8.54:1, white on green 9.96:1.
- **New hero** (`data-ledger`): asymmetric — type left, "The record" card right, answering Price / Start / Builder, with the seven services listed inside it. The old centred hero is superseded but its CSS is untouched, because other rules depend on it.
- **New mark:** three rules and a full stop in a rounded square — a ledger line that ends. Vector (`mark-ledger.svg`, `mark-ledger-light.svg`), plus regenerated `icon-32/180/512.png` and a new `og.png` (1200×630) drawn from the same geometry.
- **Foundation changes:** buttons no longer lift on hover (state changes colour, not position); focus ring is 2 px at 3 px offset; labels set in JetBrains Mono; every transition respects `prefers-reduced-motion`.
- **Nothing was deleted.** The old logo PNGs and WebP marks stay on disk, used nowhere, so the change is reversible.
- **Not done here:** nobody has looked at the rendered page. There is no browser in this environment — the verification is build, types, tests and a served-HTML check. **The visual verdict is the owner's.**

## 26 December 2026 (night) — Site v2 direction, and twelve more repositories

**`07_CASE_STUDIES/easywurld-site-v2-the-ledger.pdf`** — 8 pages, 42 KB, vector. Direction "The Ledger". **Uploaded to Drive for inspection. Nothing pushed to GitHub.**

- Pages: cover · eight look decisions with their sources · the type/colour/rhythm system with **contrast ratios computed at build time** (ink 17.36:1, muted 5.82:1, accent 8.54:1, white on accent 9.96:1) · desktop hero · desktop services and price · desktop contact · mobile · motion, states and refusals.
- **No page copy, price or promise was invented for it.** Hero copy from the TEST-001 deck, price rule from ruling 15. Where a figure could not be stated, the page says so.
- **`tools/render/render-v2.js`** — new standalone renderer, 8 pages, no browser required.
- **Page 8 states four things still blocked:** the WhatsApp number, Lora + Inter (ruling 4), ink #14170F (brand file carries two blacks), and the second gate signer.

**Twelve repositories added** (`12_TOOLS_AND_SKILLS/README.md` §9, register rows 25–37):

- From the video: HyperFrames, FFmpeg Skill, Whisper, yt-dlp, Claude Shorts, Ghost Editor, Motion Skills, Awesome Claude Video Skills, MotionClone. **Text only** — the full clones run to 603 MB, 152 MB and 47 MB.
- **Ponytail** `DietrichGebert/ponytail` (~220.1k, MIT) — anti-over-engineering. **Graphite** `JPDesignTech/graphite-skill` (Apache-2.0, ~0 stars, 20 KB) — exact name match, quality unproven.
- **Marketing team:** `dgtldept/claude-marketing` — 57 skills, MIT, ~278 stars.
- **Three.js Skills:** no credible match; recorded as unresolved rather than guessed.
- **"Marketing counsel" / Hormozi council: refused, not pending.** No such repository; a persona built from a named person's public content is an unlicensed imitation. Frameworks with attribution instead (Course 10 M9).

## 26 December 2026 (late) — alirezarezvani/claude-skills added; video not readable

`12_TOOLS_AND_SKILLS/README.md` §8 added — **EW-TOOL-1226-A revision B**.

- `alirezarezvani/claude-skills` downloaded: **MIT, © 2025 Alireza Rezvani, ~31.7k stars, 45 MB, 502 `SKILL.md` files on disk** (its README claims 435 skills). Both numbers recorded; neither treated as fact.
- **The find that matters:** the repo ships `VERIFIED.md` — a measured test of whether each skill actually loads on plain-language prompts. **152 of 389 tested skills passed.** The unverified 237 are flagged as risk, not as capability. This is the standard Easywurld already holds itself to, now published by a third party.
- **Name collision recorded:** this repo contains its own `marketing-skill/` (52 files, "6 expert marketing skills"). It is _not_ `marcosmodly/marketing-skill`. Do not merge.
- **"Marketing counsel" — still NOT FOUND**, now also searched inside this 502-skill library. "Counsel" occurs only as generic legal-counsel wording.
- **Video skills noted:** `video-beat-board`, `video-animatic`, `video-director`, `video-conform` — the missing step between EW-VID-1226-A's script and any shooting.
- Source register row 24; routing map §7A row.

**Video 17caeca578f618744e1ddc644cfb31a9.mp4 (Dropbox, 5.7 MB, 26 Dec 23:00:54) — NOT READ.** The file exists and is confirmed as the newest item in the account. Its contents were not read: no video player, no audio transcription, no frame extraction path into the workspace, and the sandbox cannot pull bytes from Dropbox. **The skill it is said to mention is therefore unknown and has not been added.** Awaiting the name.

## 26 December 2026 — Tooling layer added (six repositories)

`12_TOOLS_AND_SKILLS/README.md` created — **EW-TOOL-1226-A**. Six repositories downloaded to `tools/vendor/`, licences retained, star counts dated.

- **Found and verified:** `microsoft/playwright-mcp` (Apache-2.0) · `21st-dev/magic-mcp` (ISC) · `nextlevelbuilder/ui-ux-pro-max-skill` (MIT) · `vercel-labs/web-interface-guidelines` (MIT) · `emilkowalski/skills` (MIT — the "Emil Kolawski design skill", spelling corrected to Kowalski) · `marcosmodly/marketing-skill` (MIT).
- **Not found:** "marketing counsel" — no repository matches. Recorded as NOT FOUND rather than guessed.
- **Not downloaded, offered:** `alirezarezvani/claude-skills` (~31.7k, MIT). Large and general; awaiting a decision.
- **Guardrails written in:** no tool may produce evidence, decide strategy, or bypass the six gates. The word "AI" still appears only in The Everyday AI Prompt Desk (ruling 3); the set is called "the toolkit" in public.
- **Pruned to keep the repo light:** `.git` from all six, and `marketing-skill/media/` (107 MB). No text lost. Restore commands in the index.
- **Source register rows 18–23 added.** Routing map gained §7A — the tooling layer.
- **Honest limit recorded:** none of the six has been run yet. Downloaded and read is not tested.

`12_TOOLS_AND_SKILLS/video-01-six-tools.md` created — **EW-VID-1226-A**. 50-second vertical script, eight beats, shot list, captions, description, and the gate check that blocks it at verification until the WhatsApp number is confirmed. **Script only: no video can be rendered in this environment.**

## 26 December 2026 — Academy complete: Courses 07, 10, 11, Core B, routing map, first test

**The 14-course structure is now fully written** — 2 core files plus 14 courses, **186 modules**.

- `course-07-reports.md` (EW-C07-1226-A) — **13 modules**. One number per report, sample sizes, honest charts, cause vs coincidence, bad news, the log-versus-dashboard split, and the report that recommends stopping its own service.
- `course-10-copyright-compliance.md` (EW-C10-1226-A) — **12 modules**. Idea versus expression, ownership, licences, client-supplied assets, testimonials, case studies, generated material, music and consent, screenshots, attribution, ARCON claims, and the six-gate pre-publication check.
- `course-11-production-quality-control.md` (EW-C11-1226-A) — **12 modules**. Input sheet, format choice, assisted drafting limits, the four-source rule, the quality ladder, verification, brand pass, publication gate, the failure log, and **M10: building something professional from almost no information**.
- `core-b-frameworks.md` (EW-COREB-1226-A) — the single frameworks reference, every entry carrying the condition under which it fails.
- `service-routing-map.md` (EW-ROUTE-1226-A) — **the classification system the owner asked for.** A service pulls every course that owns a decision it cannot make alone. 14 routes, the express path for thin briefs, and five mandatory gates.
- `07_CASE_STUDIES/test-001-easywurld-web-design.md` — **first live run of the system**, on Easywurld's own web design page. Route 4.1 plus the express path, from a two-sentence brief.

**Test-001 result: blocked at gate 5, correctly.** The page is complete and specific, but three promises it makes — client-held logins, a weekly written update, and a price range in the first reply — are not yet confirmed by the owner, and the WhatsApp number is unverified. The system caught what a fast build would have shipped.

**Legal position held:** Course 10 names the Copyright Act 2022 as existing and asserts **no section, case or interpretation**. Every legal point is marked UNVERIFIED until a Nigerian lawyer confirms it in writing.

**Still open:** fees, revisions, brand email, brand name, payment route, ARCON, the five discipline names, the ink colour, and Lora/Inter confirmation. No price in the Offers Master was touched.

## 26 December 2026 — Owner Decisions rev B (second review)

`10_RESEARCH_AND_UPDATES/owner-decisions-26dec.md` rewritten as **rev B**. The second review of the same day wins where it differs; rulings 11–18 added.

- **Approved:** A3 module items 11–14 (assessment, competency, rubric, reading) · the five specialist disciplines · **Addendum A** · **Addendum B** (no longer "conditional") · **Course 12** · **Course 13**.
  - Course 12 and Course 13 headers changed from DRAFT to **APPROVED**, "open to further amendment".
  - **The five discipline names are recorded nowhere in this repo** — the source names them in a header and never lists them. Approved as a category; names still unrecorded. No course may claim to cover "the five" by name until they are written down.
- **The hourly rate is removed** from every document (rulings 15 and 17). Replaced everywhere with **"price range shown; exact price by direct contact."** The old on-enquiry formula — tools × months + hours × rate + buffer — is **withdrawn** because it depended on the rate. Files changed: Courses 02, 03, 04, 06, 14.
- **Still open:** revisions policy, brand email, brand name.
- **elephchild@gmail.com course: permission given.** Ruling 7 and source register row 9 rewritten: the material is **usable** — structure, approach, frameworks, explanations, rewritten in Easywurld's words. **One exclusion: his client stories may not be posted or republished**, not quoted or adapted, because that permission belongs to the people in them. Course 06 sources and merged-outline §10 updated to match.
- **The Offers Master was not opened for editing.** No price changed. `01_BUSINESS_KNOWLEDGE/pricing_and_offers.md` remains a pointer and is untouched. No file moved, renamed, trashed or merged.

## 26 December 2026 — Course 04 written; Pain session 02

- `02_ACADEMY_CURRICULUM/course-04-systems-support.md` created (EW-C04-1226-A) — **13 modules**. Course count now **11 of 14**; modules **149**.
  **Why:** the last unbuilt service that the pain records point at. Teaches the enquiry path (seven stages), the five-part system definition, SOPs, saved replies, the automation boundary with its four refusals, tool selection, records, handover, measurement, failure modes, and the fixed-scope audit. **States no fees and no tool prices.**
- `07_CASE_STUDIES/pain-index-2026-12-26.csv` — **appended 12 records**, PAIN-015 to 026. Index now **26 records**, 32 fields each, **15 Nigerian**.
- `07_CASE_STUDIES/pain-session-02-nigeria-primary-evidence.md` created.
  **Why:** session 01's stated gap was that no Lagos business owner was quoted directly. Four Nairaland threads and one Punch court report closed part of it.
- **Grades now:** OBSERVED 14, INFERRED 6, SOURCED 5, HYPOTHESIS 1.
- **Names withheld deliberately.** Three Nigerian threads name individuals and one names a business. Those names are not reproduced — allegations in public disputes, often one-sided. Pattern recorded, person not.
- **PAIN-018 is an arraignment report where the defendant pleaded not guilty.** Recorded as an allegation, never as a conviction.
- **Nigerian evidence is 2014–2023**, and all of it is small-money freelance work. It supports what the fear is, not how often it happens. No rate may be quoted from it.

## 26 December 2026 — Pain Intelligence, session 01

- `07_CASE_STUDIES/pain-index-2026-12-26.csv` created — **14 records**, 32 fields each, every field populated (`Not available` where the source gave nothing).
- `07_CASE_STUDIES/pain-session-01-lagos-services.md` created — session report, answers the six questions, ends with WHAT CUSTOMERS ARE TELLING US THAT BUSINESSES ARE NOT LISTENING TO.
  **Why:** first live run of EW-PAIN-1226-A. Index was empty; it is no longer empty.
- **Grades:** OBSERVED 6, SOURCED 4, INFERRED 3, HYPOTHESIS 1.
- **Recorded limit, not a claim of success:** the Lagos-side evidence is mostly vendor-authored. Seven of eight Nigerian sources are agencies writing content marketing aimed at the clients they want. No Lagos business owner is quoted directly. This is written into §1 and §11 of the report and into field 31 of the affected records. Primary Lagos evidence needs the owner's own access.
- **Socialander:** no negative cluster found. Two soft signals only (one five-star review qualifying copywriting; Clutch's sector-knowledge note). Recorded as a question to ask, not a fact to use.

## 26 December 2026 — Merged outline

- `02_ACADEMY_CURRICULUM/merged-outline-v2.md` added (EW-OUT-1226-A).
  **Why:** reconciles the 20-module Academy proposal with the 11 approved courses. Result: 14 courses, 2 core files, Stage 1–4 for content, L1–L4 for gates.

---

## 28 December 2026 — LinkedIn, five-a-day topics from live research, and the free-build flyer

- `docs/linkedin-funnel-2027.md` and `docs/linkedin-january-2027.md` (+ `.csv`) added — the film → profile → DM → free review → call path with citations, and twelve dated posts. **Both channels are live per the owner: the company page for brand and offer posts, the founder profile for practitioner films.** Expected volume is stated plainly (≈0.4 jobs/month from a standing start), not dressed up.
- `docs/january-2027-topics-5x.md` (+ `.csv`, generated by `tools/content/topics_5x_to_csv.py`) added — **all 155 slots** of the 5-a-day cadence, dated, tagged, and each one traceable to a web source found on 28 Dec 2026 (search answering on the results page; the profile and reviews outranking the site; local transactional queries surviving; ~69% mobile traffic; the 4–15 January window). **This is topic supply, not copy.** It sits under the calendar's §2b format layer and does not replace the 155-post index in Drive.
  **Discrepancy recorded, not silently fixed:** the Drive index runs 07:30/10:00/13:00/16:30/20:00; calendar §2b still carries the older scheduler's 08:00/12:30/15:00/18:00/20:00. One must be deleted.
- `docs/flyers/free-build-*.png|pdf` added, drawn in code by `tools/flyer/make_flyer.py` (Pillow, brand fonts, no image model). **The offer is the owner's, unchanged:** the client buys the domain and one year of hosting **in their own name**; design, words and build are ₦0. No build fee, no deposit, no "from ₦X". The count on the flyer is **ten free builds in January 2027** — the owner's correction: it is how many sites are being built, **not a capacity limit and not a countdown**. It must never be rewritten as "only 10 slots" or "closing soon".
  - **₦ had to be drawn from `Naira-Regular/Bold`** — Lora and Inter have no naira glyph and were silently dropping it, exactly as the 27 December note warned. The generator now swaps the glyph mid-line.
  - Nothing on the flyer claims a result. Sample builds are labelled concept projects.
- **Still not done:** the Drive→Sheet mirroring backlog — the `Post copy` tab (1793406287) is untouched and the `LinkedIn Jan 2027` tab (1420988736) exists but has no counterpart in this repo's files.

---

## 28 December 2026 — January posts restarted in professor style, on the index

- `docs/january-2027-professor-jan01.md` and `docs/january-2027-pack-jan01.json` written — **JAN-01-S1 to S5**, the five slots of Friday 1 January, rewritten from scratch.
  **Why:** the index's copy was template filler. Beats 2–5 of every slot restated the hook in longer words ("Here is the teardown: take this apart, line by line…"), and every slot carried the internal note *"This sits inside today's theme…"* as a spoken line. Neither is something a person says out loud, and five posts a day compounded it.
  - **The banned word was on screen.** Slot 3's build card read "The Ai & Automation Desk" and a beat read "AI drafts and checks". Public copy never says it (rule 5). The desk stays, the word goes: on-screen card is **THE AUTOMATION DESK**, and no line, caption, strip label or build card contains it.
  - **Index fields untouched:** IDs, dates, 07:30/10:00/13:00/16:30/20:00, segments, phase, day theme and CTA per slot come from `INDEX-content-pack.json` unchanged. Only copy inside each record is new.
  - **Beats are now 5–9 words each** (longest 58 characters) so they set as professor captions rather than walls, with rust words picked per beat and a build plan each.
  - `docs/january-2027-topics-5x.md` carries a new authority note: **the index wins** where the two disagree. The day-1 clash ("No January sale" vs the founder story) is recorded, not quietly edited away.
- **Not done, and not claimed:** nothing here is rendered. `render_prof.py` lives in the Drive zips, so the four dicts it reads are supplied in the JSON for the render step.
- **Owner decision needed:** whether the segment name "THE AI & AUTOMATION DESK" survives internally, and whether the other 30 days keep the index's "This sits inside today's theme" shape or get the same rewrite.

---

## 28 December 2026 — research skill applied: evidence register, positioning, scripts re-cut

The owner added `Easywurld_Global_Business_Intelligence_Research_Skill_January_2027` (v1.0) to Drive. Phases 1–6 run; phases 7–10 (calendar build, write-all, fact-check pass, report) are not done.

- `docs/research/2027-01-evidence-register.md` created — **11 entries**, each with class (OBSERVED / SOURCED / FORECAST / HYPOTHESIS), value, publisher, date, **period the data describes**, geography, sample and link. Live sources, not memory:
  - **NBS CPI, November 2026**: headline **13.92%** (sixth monthly decline), food **17.94%**, month-on-month **1.10%** — the m/m jump is recorded because it contradicts "the crisis is over".
  - **NCC Industry Statistics, October 2026**: broadband penetration **60.08%** (130.2m subscriptions), data use **1.81m TB** (+46.7% y/y), **36.22%** of connections still 2G.
  - **NBS/SMEDAN**: ≈**39.6m** MSMEs, 46.32% of GDP, 87.9% of employment.
  - **Moniepoint 2025 Informal Economy Report**: 65% revenue growth vs **47%** profit growth, **38%** earning under ₦10,000/day.
  - **BrightLocal LCRS 2026** (US, n=1,002): 97% read reviews, **54%** then visit the website, 74% only trust the last three months, 89% expect a reply.
- **Conflicts recorded, not averaged away:** C-1 the MSME share of GDP is 46.32% in the survey and 48–50% in speeches and secondary pieces — the survey pair is what we quote. C-2 Google's share of review reading fell 83%→71%; quoting 83% is now a year out of date.
- **Limits written down:** no Nigerian source exists for "how many businesses have a working website", so we never say it. The "35% of SMBs have a Google profile" figure has no stated market and is therefore **not cleared** for use. US survey numbers are labelled on screen (`BRIGHTLOCAL · US · 2026`) and in the caption, never presented as Nigerian rates.
- `docs/research/2027-01-positioning.md` created — the argument: **attention is cheap, being understood is not.** Three claims with their evidence, the five leaks (find / land / ask / answer / record) mapped one-to-one onto the index's five segments, the position sentence, and six claim rules for anything published. It also commits to saying on camera that we cannot yet measure our own effect.
- Day-1 scripts re-cut to v2 (`docs/january-2027-professor-jan01.md`, `docs/january-2027-pack-jan01.json`, generated by `tools/content/build_pack_jan01.py`): slots 1, 3, 4 and 5 each carry **one** sourced line with a source strip; slot 2 stays a pure demonstration. The generator enforces one strip label per beat, beats ≤68 characters, and the banned word in no public string.
- **Still not rendered.** `render_prof.py` lives in the Drive zips; the JSON is the handover to it.

---

## 28 December 2026 — production started: first professor film rendered from code

- `tools/video/render_prof.py` added — a Pillow + ffmpeg renderer for the professor grammar (dotted cream paper, progress strip with green/rust/dim segments, oversized Inter beat-1 then Lora captions with rust keywords, sketch boxes and black pills that build on the beat, generated host bust keyed onto the paper, identical end card held 2.5 s). 1080×1920, 25 fps, H.264.
- **`docs/renders/JAN-01-S1.mp4` rendered** — 29.5 s, 1.1 MB, plus poster and end-card stills. **It is silent.** No voiceover, no music; that is stated on the run sheet, not hidden.
- **HyperFrames could not render here, and the reason is recorded rather than worked around:** v0.10.81 installs and scaffolds (`video/jan01/`), but it renders HTML through headless Chrome. This sandbox has no Chrome, the `chrome-headless-shell` download host is blocked, and an extracted Chromium binary dies on `libnspr4.so` with no root to install it. Two routes are written up: render on a machine with Chrome, or use the Python renderer. **Do not maintain both for the same film.**
- `video/host/host-neutral.png` generated (flat cartoon bust, deep green tee, matching the spec's host description) and background-keyed in the renderer; `point` and `present` poses still to make.
- `docs/production/2027-01-run-sheet.md` added — ten ordered steps, seven QC gates, and the five things that block: **narrator voice (blocked — voice-03 was never auditioned), music, two host poses, approval of the position sentence, and the renderer decision.**
- **First-render defect, fixed and recorded:** all builds drew into one box on the same frame. The renderer now draws only the current beat's builds; a film that fails a QC gate does not publish.

---

## 28 December 2026 — the voice: picked, measured, and put under the film

- **`voice-00` selected by the owner** in this session's audition, on the real opening line of JAN-01-S1. Recorded against the Voice guide's rule that an auto-assigned voice is never presented as a pick: `voice-02` (discarded, "sounds too much like AI"), `voice-03` and `voice-04` (auto-defaults from skipped votes) are all still off-limits.
- `docs/production/voice-direction-2027-01.md` added — the working summary of the Drive Voice guide plus `VOICE-ANALYSIS-vs-Dropbox-professors.md`: loudness **−14 LUFS / −1 dBTP**, gaps **≈0.20 s and varied** (never a metronome), **no digital zero** (bed at ≈−40 dBFS), and the routing chain (HP 90, −2 dB @250, +2 dB @4k, gentle comp, then two-pass loudnorm).
- `tools/video/build_audio.py` added — one clip per beat, trimmed, placed on an authored gap plan with a room-tone bed, chained and two-pass normalised, then **re-measured and printed**. It also writes the timings JSON the renderer reads, so caption changes follow the voice instead of a guessed 3-second slot.
- **Measured on the finished film:** −14.48 LUFS, −1.22 dBTP, 18.16 s of voice over 9 beats, 10 pauses over 0.15 s with a median of 0.31 s.
- **Defect found by measuring, not by listening:** every TTS clip ships 0.34–0.55 s of tail, which stacked on the authored gaps and doubled every pause (median 0.53 s). Trimming both ends took 3.3 s of dead air out of a 21 s read. **The residual gap to the reference (0.19 s) is inside the clips**, so the next lever is punctuation per Standard 01, not more maths on the joins.
- `docs/renders/JAN-01-S1.mp4` re-rendered with sound: 23.4 s, 1.5 MB. Still no music — the bed is room tone, and the run sheet says so.

## 29 December 2026 — the film gets music, marks and motion

- **A classical bed, licensed, not assumed.** `video/music/chopin-nocturne-op15-no1.mp3` — Chopin Nocturne Op. 15 No. 1, performed by Luke Faulkner (Musopen), recording **CC0 1.0**, composition public domain. `video/music/CREDITS.md` holds the proof and the Commons/Musopen links; Satie's Gymnopédie No. 1 (Robin Alciatore, public domain) rides along as the spare. No royalty-free library, no unclear terms, no recurring cost.
- **`tools/video/build_audio.py` now builds the film mix, not just the voice.** Music enters 6 s into the piece, is measured per render and parked **12 dB under the voice**, is **sidechain-ducked** (threshold 0.025, 6:1, 25 ms / 420 ms) so it steps back for every word, and fades at both ends. Two SFX, generated from sine and noise so they carry no licence: a pencil **tick** on each beat start and a **whoosh** under the open and the end card.
- **Measured:** voice −18.1 LUFS, bed target −30.1 LUFS, quiet pauses at **−32 dB RMS** against a voice at −13 dB — audible, never in front. Film master −14.54 LUFS / −1.24 dBTP: the peak ceiling is what stops it landing exactly on −14.0, and the meter says so rather than a claim.
- **The frames move now.** Captions land one word at a time with a rust underline that draws itself; sketch boxes have their dashed border drawn on before the words fade inside; keyword pills pop past size and settle. Every motion starts 0.45 s before its line so it has settled when the voice arrives. Verified frame by frame at 0.18/0.42/11.85/12.35/17.1/17.35 s.
- `docs/production/film-sound-and-motion-2027-01.md` added — the bed, the SFX map and the motion table, so S2–S5 follow it instead of reinventing it.
- `docs/renders/JAN-01-S1.mp4` re-cut with music, SFX and motion: 23.4 s, 1.6 MB.

## 29 December 2026 — a male voice that talks, and a story that withholds something

- **Male voice, picked by the owner.** `voice-01`, chosen in an audition on the re-cut opening of S1. `voice-00` is kept as the T07 control, not deleted. The measured cost is recorded in `voice-direction-2027-01.md` §4a: **197 wpm against 244**, 27.35 s of speech against 18.16 s, film **33.0 s** against 23.4 s. Slower, and better suited to a story with a turn in it.
- **The host's mouth moves, and it is the same host.** `tools/video/mouth.py` draws the aperture into the existing artwork — same ink, same teeth and tongue — so the face never drifts. Six levels per pose, driven by the finished mix decoded to one window per video frame with a −30 dB gate, so the mouth closes in the piano pauses instead of flapping through them. Each pose carries its own measured aperture box: the pointing bust is closer to camera, and assuming one box put a dark blob beside the hand.
- **The script was re-cut, and this is the honest reason.** The previous S1 was a list of statements: no withheld answer, no turn, nothing the viewer had to wait for. It is now built on **Course 06 M13** (six-line story: who, wanted, obstacle, tried, changed, means now) and **Course 09 M4** (three beats, write the last line first, one breath per line, on-screen text must work muted): a blunt confession, a question left hanging, an answer, a second question, then the turn — *"Being seen is cheap now. You can buy it."* — and a thesis instead of a summary. The headline passes Course 06 M4's three tests: you can picture it, it comes with a source, and it is only about a business that is being seen but not understood.
- **No invented biography.** The founder facts are the ones already on the record (needed money, no salary, one laptop). The numbers are sourced (NBS/SMEDAN; NCC October 2026) and the on-screen boxes say so.
- **Loudness, honestly:** the first male-cut masters sat at −14.91 LUFS and would not move, because they were peak-bound. Dropping the SFX changed nothing — the transients were the voice's. A pre-master `alimiter` at 0.45 bought 0.8 LU: **−14.11 LUFS at −1.18 dBTP**.
- `docs/renders/JAN-01-S1.mp4` re-rendered: 33.0 s, 2.2 MB. Opening ear-test re-cut with the male read.

## 29 December 2026 — the mouth is generated, and day one is written

- **The drawn mouth is gone.** The first lip-sync pass painted an aperture onto the portrait; the owner rejected it, correctly — it was a workaround, not the character. Replaced with **AI-generated mouth states**: each pose is generated once as a strip of three copies of the same man (closed, part-open, wide) in a single image, because generating them separately re-draws the head (measured 1% scale drift, fuller lips, different beard) and swapping those morphs him. `tools/video/build_host_strips.py` cuts and aligns the states on the **head box**; whole-panel matching left 2–6 px of drift, which reads as a twitch at 25 fps.
- **Nine assets, one character:** `video/host/host-{neutral,point,present}-m{0,1,2}.png`.
- **Day one is rewritten, all five records.** S2–S5 now follow the same standard as the re-cut S1 — a withheld answer, a turn, sourced numbers with geography on screen, and a next step. S5 was eight beats with a `choreographed` element the renderer does not draw; it is nine beats of real elements now. Every record is nine beats, so one gap plan and one timeline still build them all.
- **Evidence kept honest:** the BrightLocal figures are spoken as "in a US survey", not as Nigerian rates, per register limit L-3. The teardown's bad bio is labelled invented on screen and in the film.
- `docs/renders/JAN-01-S1.mp4` re-rendered with generated lip sync.

## 29 December 2026 — lip sync removed

- On the owner's instruction, **no film uses a moving mouth**. `tools/video/mouth.py` is deleted, the renderer no longer reads the mix envelope, and each pose is one still again. The host holds the beat; the caption, the pose swap and the builds carry the motion.
- `docs/renders/JAN-01-S1.mp4` re-rendered without it: 33.0 s, 2.1 MB, audio unchanged at −14.11 LUFS / −1.18 dBTP.
- The generated state images stay on disk unused (nothing is deleted without approval); the drawn-mouth code is gone for good.

## 29 December 2026 — the storytelling skill, expanded, and the missing Addendum B

- **`04_SPECIALIST_SKILLS/storytelling-and-hooks.md` rewritten as v2.** The owner said six
  hook types and five story frames was too thin. It now carries **14 frames** in three
  groups (causal-complete, persuasion, tension) plus two variants, and **44 hooks in five
  families**, each with a formula and an example. Every frame has a named failure mode.
- **Evidence separated from advice.** New measured sources: quso.ai's ranking of 121,820
  hooks by median views (social proof 232, personal reveal 210, shocking stat 209; direct
  command and authority **last** at 177), OpusClip's usage split over 3,185,590 clips, and a
  500-video 2026 viral sample showing what underperformed (storytime openings, setups over
  4 s, generic curiosity, music-only hooks). The unverifiable hook percentages are listed as
  lore, in the same place, so they cannot be quoted by accident.
- **The library is now enforced in code.** `tools/content/story_rules.py` mirrors §2–§4 as
  data. `build_pack_jan01.py` fails if a sheet's frame or hook is not in the library, if a
  sheet is missing `micro_hooks` or `payload`, or if the payload does not start with the hook
  family letter. Verified by breaking five records deliberately; all five were caught.
- **All five January sheets re-cast:** S1 contradiction of self · S2 question trap · S3
  specific number · S4 belief flip · S5 data drop. Each now carries its micro-hook plan and
  its payload.
- **Addendum B Parts 2 and 3 written** — `addendum-b-part2-engagement-and-format.md` and
  `addendum-b-part3-design-reference.md`. Seven courses cited these parts with no document
  behind them; that is now closed. Neither is a course, neither adds a module, and Part 3
  defers to Course 12 and Course 02 M4 where they overlap.
- **Still open:** Course 01 — marketing strategy has no story module (grep returns nothing);
  four `AhaTok_personalbrandlaunch0_*.mp4` files in Dropbox cannot be read in this
  environment (no Dropbox network access, no transcription) and their contents are therefore
  *not* in the skill; GitHub search for hook libraries returned nothing usable.

## 29 December 2026 — framework approved with conditions; Course 01 M15; cross-reference check

**The owner's decision, recorded as he worded it:** the 14 storytelling frames, 44 hooks,
validation rules and failure-mode library are approved as the v2 foundation. **"Approval of the
framework is not approval of the actual content or permission to publish."** Nothing is
published, distributed or rendered on the strength of it.

- **Course 01 M15 — Story as a strategic decision** added. It connects audience research (M2,
  M5), customer pain (Pain Engine), positioning (M6), awareness levels, story frame and
  conversion into a **one-page story brief with seven fields and four refusals**. It repeats no
  craft: headline stays in Course 06 M4 / 03 M5, the six-line story in 06 M13, hooks and
  captions in 05 M6, the frame library in Addendum B Part 1. Course test, sources, header and
  Open section updated. **M15 is untested against a real business and is marked unverified.**
- **Cross-reference check run** on Courses 01, 02, 03, 12 —
  `06_WORKFLOWS_AND_SOPS/curriculum-cross-reference-01-02-03-12.md`. **Fourteen findings.**
  Fixed, all in my own files: Addendum B Part 3 renumbered M1–M12 to match Course 12's
  citations; Part 3 re-aligned to WCAG 2.1 AA and the quarter rule; Part 2's fixed video
  lengths and default slide counts removed (they contradicted the 26 Dec ruling).
  **Open and needing the owner:** **Addendum A — Buyer Psychology has no file** although eight
  documents cite it (F1); Course 01 claims to be the first course while depending on 02 and 06
  (F4); Course 02 ⇄ 03 and Course 12 ⇄ 09 are circular (F5, F6); "the four things above the
  fold" is taught twice with different contents — 02 M6 vs 03 M4 (F7); the renderer draws
  captions at y = 300 px, inside the top quarter Course 12 M8 forbids (F9).
- **Film 1 production sheet rebuilt** — `docs/production/story-sheets/JAN-01-S1.md` — with the
  five exact reasons it is blocked and the pre-gate film file named as not to be distributed.
  Correction to an earlier claim of mine: the **music bed is licensed and filed** (Chopin,
  Luke Faulkner, CC0 1.0, `video/music/CREDITS.md`) and **the sources for beat 7's numbers are
  burned on screen** (NBS/SMEDAN, NCC Oct 2026). Both were previously reported as missing and
  were not.
- **`docs/production/qc-checklist-jan01.md`** written: six stages, Arena rows and owner rows
  separated, every row either PASS, OPEN or **NOT RUN** — because a checklist filled in from
  memory is worse than none.
- **Unchanged and outstanding:** the four `AhaTok_personalbrandlaunch0_*.mp4` files in Dropbox
  remain an **unread research input**. Nothing from them is in the skill. GitHub search for
  hook libraries returned nothing usable.

## 29 December 2026 — five rulings executed; Addendum A written; renderer made compliant

**The owner ruled on all five open findings and approved them as architectural decisions, not
permission to distribute anything.** Film 1 stays blocked; no voice, render or distribution.

### 1. Addendum A — Buyer Psychology (new file, 12 modules)

`02_ACADEMY_CURRICULUM/addendum-a-buyer-psychology.md`. Written to the owner's eleven required
subjects plus a proof ladder and a fairness test. Every claim carries an **evidence rating**
(Robust / Design-dependent / Weak / Contested / Craft) and the size is kept where the size is
known:

- **Loss aversion is not 2.25.** Brown et al. 2024 (607 estimates) → 1.96, ~1.74 bias-corrected;
  Walasek et al. 2024 (raw-data refit, 19 datasets) → **1.31, CI 1.10–1.53**, with 12 of 19
  intervals including *no aversion*; Yechiam & Zeif 2025 → ~1.07 for symmetric, unordered designs.
- **Choice overload averages near zero.** Scheibehenne et al. 2010: 63 conditions, 50 experiments,
  N = 5,036, **d = 0.02, CI −0.09 to 0.12**. The famous jam study's 30%/3% is 31 purchases against
  4; the German replication (504 customers) found nothing.
- **Charm pricing is real and smaller than its reputation.** Anderson & Simester (2003) field
  experiments: lift fell from ~35% to ~15% to ~7% as samples grew; strongest on new items; a
  "Sale" cue beat the ending; `$9.50` endings did not behave like `$9`.
- **Social proof's flagship replication failed** (Bohner & Schlüter 2014, two German hotels), and
  negative social proof backfires (Petrified Forest).
- **Not verified, therefore not used:** scarcity. Stated as a gap rather than filled with lore.

**Eight citing documents now name the file explicitly**, including the two places that had been
citing "Addendum A M12" for months. The M12 assumption (retention here, price at M7) is flagged
in the citation map rather than silently matched.

### 2–4. Course headers and ownership

- **Course 01** `EW-C01-1229-C`: header now separates **Learner prerequisites: none** from
  **Internal knowledge dependencies**, and states every dependency is restated at the point of
  use. The contradictory "first course / depends on 03 and 06" pairing is gone.
- **Course 02 ⇄ 03 resolved one way: 03 → 02.** Course 03 header: "Does not depend on: Course 02".
  Course 02 `EW-C02-1229-B` depends on 03, because a site is a set of pages.
- **Above-the-fold four: Course 02 M6 owns them** — clear value proposition · relevant supporting
  proof · clear next action · essential decision information, **price conditional on purpose and
  journey**. Course 03 M4 restates and implements. The old contradiction (02 said "next step +
  proof", 03 said "price + action") is gone.
- **Two further cycles fixed** under the owner's stated principle: 05 ⇄ 09 (09 sits under 05) and
  10 ⇄ 11 (compliance is the gate). **12 → 09 removed** — the "foundation" course no longer
  depends on a production course. `EW-C05-1229-B`, `EW-C10-1229-B`, `EW-C11-1229-B`,
  `EW-C12-1229-B`. All four keep their text; only the dependency direction changed, recorded here.
- **Stale outline rows corrected:** Courses 10 and 11 were listed "Not yet a file / Proposed";
  both exist.

### 5. Renderer made compliant — the design rule was not weakened

`tools/video/render_prof.py`:

- `SAFE_TOP = 480`, `SAFE_BOTTOM = 1440` (top and bottom quarter excluded, Course 12 M8).
- **Every text draw now goes through `note_text()`**, which raises `SystemExit` if a run leaves
  the band. This is an assertion, not a comment.
- Strip, segment label, wordmark and caption moved into the band; caption anchor 300 → 640.
- **The honesty label — "Illustrated scenes. Real story." — was specified in the SOP and never
  drawn.** It is now drawn, inside the band, and the host illustration sits entirely below the
  band so the label never lands on a face.
- A stray progress bar was found still drawing at y 60–66 (in the top quarter) and fixed.

**Automated check:** `tools/video/check_safe_zones.py` builds a frame per beat, collects every
text run, fails on any out-of-band run or text-on-text overlap, and writes 360×640 stills.
Result: **PASS**, 13–14 text runs per frame, all within 480–1440. Phone-size inspection of beats
1, 6 and 9 was done by eye after the fix.

### Validation

`tools/brain/validate_curriculum.py` — checks citation resolution, dependency acyclicity, module
contiguity, above-the-fold ownership, Course 01's prerequisites and the film gate.
Result: **0 errors**, 14 courses, dependency graph acyclic, 5 story sheets passing the library
checks. **This is structure, not competence**, and the validator says so in its own output.

### Not done, deliberately

- **Film 1 remains blocked** — no content approval, no phone test, no distribution permission.
- **The eighth division is unnamed.** `MASTER_SERVICE_COVERAGE_MATRIX.md` created as the audit
  instrument: eight divisions × eight capabilities, **no cell assessed**, and the rule that a
  course is not a capability. The repository names seven services; the eighth is not invented.
- **The four Dropbox `AhaTok_personalbrandlaunch0_*.mp4` files remain unread** research input.

## 29 December 2026 — the beats now depend on the script and the audio

**Owner's correction:** "the beats should depend on the video and script". He was right, and it
explains a defect I had already made: the S1 sheet said the payoff was beat 6, because I typed
it, when the audio puts the turn at beat 6 and the payoff at beat 9.

- **The beat count is now the number of spoken lines in the script.** There is no house number
  of nine. A film with seven lines gets seven beats.
- **Each line declares a role** — hook · stakes · setup · proof · turn · payoff_small ·
  payoff · close — in `tools/content/build_pack_jan01.py`. `story_rules.check_sheet()` then
  enforces: exactly one hook, and it must be line 1; at most one turn and one payoff; the turn
  cannot come after the payoff; every role must exist in the vocabulary.
- **Positions are measured, not assigned.** `story_rules.build_structure()` reads
  `docs/renders/<id>-timings.json` (written by `build_audio.py`) and computes the payoff and turn
  percentages. Where no audio exists, it says **"no percentage claimed"** instead of naming one.
- **S1 measured:** payoff beat 9 of 9 (83%), turn beat 6 of 9 (50%) — computed. **S2–S5:** roles
  declared, audio not built, so no percentages are claimed.
- **S5 has no turn at all.** It is a list, and its payoff is paid across the proof lines; the
  sheet now says so rather than being forced into a reversal it does not have.
- **Sheets are generated, not typed.** `tools/content/build_story_sheet.py` writes all five
  production sheets from the pack plus the timings. The hand-typed S1 sheet and the separate
  nine-beats guide are deleted; one generated sheet per film replaces them.
- **Renderer robustness:** Pillow is imported lazily, so the approval gate can refuse a render on
  a machine where Pillow is missing (it had been dying with a traceback instead of saying BLOCKED).
- Skill §4, §6 and the story-sheet gate SOP now carry the rule.

**Unchanged:** Film 1 is still blocked. No voice, no render, no distribution.

---

## Decisions awaiting the owner

| #   | Decision                                                                              | Blocks                             |
| --- | ------------------------------------------------------------------------------------- | ---------------------------------- |
| 1   | Approve 14 courses + 2 core files                                                     | Everything downstream              |
| 2   | Approve Stage 1–4 / L1–L4 split                                                       | Course cross-references            |
| 3   | Approve A3 items 11–14 (assessment, competency, rubric, reading)                      | Every module written to the format |
| 4   | Drive half of "both" — writing to the Brain folder was forbidden earlier and still is | Publishing this repo to Drive      |
| 5   | Does Core A supersede the Brand Profile? (my reading: no — different layers)          | Which file wins on tone            |
| 6   | The five unnamed specialist disciplines — are they the roles in Appendix 1?           | Merged outline §8                  |
| 7   | Module 19's missing text                                                              | Course 04's Stage 4 content        |
