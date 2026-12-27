# Service Routing Map

**Name:** Service Routing Map — how a service pulls the right courses
**Version:** EW-ROUTE-1226-A
**Date:** 26 December 2026
**Owner:** Shocker
**Status:** DRAFT — awaiting approval
**Purpose:** classify the skill. When a service is sold, this file says which courses run, in what order, what each one produces, and what must be signed before anything publishes.

---

## 1. Why this file exists

Fourteen courses is a library. A library is not a system until something decides what to pull off the shelf.

The problem this solves: **a web design job is not a web design job.** It is a diagnosis, then a message, then a page architecture, then a build, then a design pass, then a legal gate, then production control. Run it with only the web design course and you get a template that looks fine and sells nothing — which is precisely the complaint the market already has (pain index PAIN-012: activity reported, customers absent).

**The routing rule in one line:** *a service pulls every course that owns a decision the service cannot make on its own.*

---

## 2. How to use it

1. Name the service being sold.
2. Find its row in §4.
3. Run the courses in the order listed. The order is not negotiable — structure before sentences, sentences before pixels.
4. Produce the listed artefacts. If an artefact is missing, the service is not finished.
5. Apply the mandatory gates in §6 regardless of the service.
6. Sign the Course 10 six-gate check and the Course 11 publication gate before anything goes live.

**Two rules that override everything:**

- **No course may be skipped because of time.** If time is short, reduce scope (fewer pages, one audience), not sequence.
- **Thin briefs use the express path in §5**, which keeps the order and compresses the input, never the checks.

---

## 3. The library, by role

| Code | Course | Type | What decision it owns |
|---|---|---|---|
| Core A | Method and identity | Core | How the work is done at all |
| Core B | Frameworks | Core | Which model, and when it fails |
| 01 | Marketing Strategy | Service | What we are doing and why — audience, offer, position |
| 02 | Web Design | Service | The site as a machine that answers and converts |
| 03 | Landing Pages & CRO | Service | One page, one action, measured |
| 04 | Systems & Business Support | Service | The path from enquiry to money |
| 05 | Social Media | Service | Distribution and presence |
| 06 | Copywriting | Service | The words: message, structure, voice |
| 07 | Reports & Presentations | Service | The evidence a decision rests on |
| 08 | Paid Advertising | Channel skill | Spend, and when to stop |
| 09 | Carousel & Video | Production skill | Attention in motion |
| 10 | Copyright, Licensing & Compliance | Cross-cutting | Whether we are allowed to publish it |
| 11 | Production & Quality Control | Cross-cutting | Whether it is good enough to publish |
| 12 | Design Principles | Foundation | Hierarchy, restraint, legibility |
| 13 | Search Visibility | Service | Being found, honestly framed |
| 14 | Sales | Service | Getting to a decision with a buyer |

---

## 4. The routing table

Order runs left to right. **Bold** courses are the ones that make the service distinctive; the rest are the ones that stop it failing.

### 4.1 Web design (business site)

**Route:** Core A → 01 (M4 diagnosis, M6 offer) → 06 (M1–M8 message, M20 voice) → 03 (M4–M6 page architecture, M11 conversion) → 02 (M1–M13 build) → 13 (M1–M4 set-up) → 12 (hierarchy, type, colour) → 10 → 11 → 04 (M3 enquiry path, M7 messaging set-up) → 07 (M8 handover report)

**Why each one is in the route:**

| Course | Because a website without it fails like this |
|---|---|
| 01 | Built for an audience nobody named; sells nothing to anybody |
| 06 | Copy written last, so the layout decides the argument |
| 03 | No single action; every page is a brochure |
| 02 | The build is fine and the structure is wrong |
| 13 | Invisible to the searches that matter |
| 12 | Looks like a template |
| 10 | Uses a font, image or claim it had no right to |
| 11 | Ships with a broken link, a dead number, an invented number |
| 04 | The site works; the enquiry arrives and dies |
| 07 | Handed over with no record of what was delivered |

**Artefacts:** input sheet · belief sentence · sitemap with the one action per page · copy deck · design rules sheet · build · messaging set-up (saved replies, away message, labels) · handover pack · signed gates.

### 4.2 Landing page

**Route:** Core A → 01 (M4) → 06 (M11 sales pages, M18 objections) → 03 (all) → 12 → 08 (M4 targeting, M13 stop rule) if paid traffic → 10 → 11 → 07 (M4 report)

**Distinctive:** the page exists to be measured. No measurement plan, no page.

**Artefacts:** one audience · one action · copy deck · the objection map · the measurement plan with its stop rule.

### 4.3 Social media management

**Route:** Core A → 01 (M6 offer) → 06 (M9 captions, M20 voice across clients) → 05 (M1–M13) → 09 (production) → 12 (grid and set consistency) → 10 → 11 → 04 (M3 enquiry path, M7 messaging) → 07 (M7 monthly report)

**Distinctive:** the destination. Social without a working reply process is a billboard aimed at a locked door.

**Artefacts:** content pillars · cadence · saved replies · monthly report with a decision box · decision on which platforms are refused.

### 4.4 Copywriting only

**Route:** Core A → 01 (M4) → 06 (all) → 12 (typography basics for length and rhythm) → 10 (M5, M6 if proof is used) → 11

**Artefacts:** brief · draft · the editing ladder sign-off · claim trace list.

### 4.5 Business systems and automation

**Route:** Core A → 01 (M4) → 04 (all) → 06 (M10 saved replies) → 07 (M11 log and view) → 11

**Artefacts:** enquiry path with real numbers · two SOPs · ownership map · saved replies · six-field log · system register · breakage page.

### 4.6 Paid advertising

**Route:** Core A → 01 → 06 → 03 → 08 (all) → 13 (M8 landing relevance) → 10 (M11 claims, ARCON) → 11 → 07 (M10 bad news)

**Status:** the offer is **on hold** until ARCON registration (ruling 1). The course is complete; the service is not sellable.

### 4.7 Search visibility

**Route:** Core A → 01 → 13 (all) → 02 (M8 technical set-up) → 06 (content) → 07 (M12 stop rule) → 11
**Refusal:** no ranking guarantees, in any package, ever.

### 4.8 Reports and ongoing client reporting

**Route:** Core A → 01 (M4) → 04 (M9, M11) → 07 (all) → 12 (data display) → 11 (M7 verification)

### 4.9 Brand and identity

**Route:** Core A → 01 (M5–M8 positioning) → 12 (all) → 06 (M20 voice) → 10 (M3 licences for type)
**Note:** type and colour decisions are the owner's. This route proposes; the owner approves (ruling 4).

### 4.10 "Fix my enquiries" (diagnosis only, small engagement)

**Route:** Core A → 01 (M4) → 04 (M3 enquiry path, M7 messaging) → 06 (M10 first reply) → 07 (M4 one page)
**This is the cheapest entry point in the whole system** and the one the pain research most supports.

### 4.11 Presentation, proposal or pitch deck

**Route:** Core A → 01 → 06 (M8 headlines) → 07 (M8 deck structure, M9 delivery) → 12 → 10 → 11

### 4.12 Video and carousel production

**Route:** Core A → 06 (M4 hooks) → 09 (all) → 05 (platform realities) → 12 → 10 (M8 music and consent) → 11

### 4.13 Sales conversation or proposal for any of the above

**Route:** 14 (all) → 01 (M6 offer) → 07 (M8 proposal) → 10 (M2 ownership, M11 claims)

### 4.14 The business's own pages

**Route:** Core A → 01 → 06 → 03 → 02 → 12 → 13 → 10 → 11
**Additional rule:** the 12-a-day posting pace applies to Easywurld's own pages only; clients cap at 3–5 (ruling 8).

---

## 5. The express path — beautiful and professional from almost no information

This is the route for the normal Lagos brief: two sentences, a logo, a deadline.

**Order is unchanged. Input is compressed. Checks are not.**

| Step | Course | Compressed to |
|---|---|---|
| 1 | Core A | Read the refusals only: no invented numbers, no invented proof, no promises of results |
| 2 | 11 M10 | Six moves: belief sentence → one action → minimum truthful facts → standard sequence → restraint → gaps become questions |
| 3 | 06 | M1 (who), M4 (one message), M9 (headline), M20 (voice) — skipped: long-form, email, lead magnets |
| 4 | 03 M4–M6 | Page architecture only — skipped: testing plan |
| 5 | 02 | Structure and build — skipped: custom components, CMS complexity |
| 6 | 12 | Hierarchy, two typefaces, one accent, spacing rhythm |
| 7 | 10 | M4 client confirmations, M12 gate |
| 8 | 11 | M6 ladder, M7 verification, M9 gate |

**The discipline that makes it work:** every gap becomes a **question to the client**, never filler on the page. A page with five honest facts and deliberate space looks expensive. A page with five honest facts and stock photography, invented authority and "world-class solutions" looks cheap, and the reader cannot say why.

**The 24-hour rule:** a draft goes to the client within one working day of the brief. A draft produces better answers than a questionnaire.

---

## 6. Mandatory gates — every service, no exceptions

| Gate | Owner | Blocks when |
|---|---|---|
| Course 10 M12 — six gates (provenance, permission, licence, claims, verification, attribution) | Named second person | Any gate unanswered |
| Course 11 M9 — publication gate | Same second person | Author has not signed the three passes |
| Course 07 M12 — stop rule | Whoever holds the account | Never written into the proposal |
| Course 04 M5 — second handler | The owner | One person holds every customer step |
| Course 01 M14 — reasons to change a strategy | Whoever holds the account | A competitor's move or a quiet month is offered as a reason |

**If there is only one person**, the standing rule is a 24-hour delay before publication (Course 10 M12). Self-review tomorrow is not self-review today.

---

## 7. What this map refuses

1. **Selling pixels without a message.** Course 02 without 06 is a template with a client's name on it.
2. **Selling reach without a destination.** Course 05 without 04 is a billboard at a locked door.
3. **Selling a page without a measurement plan.** Course 03 without a stop rule is an invoice.
4. **Selling anything that publishes without the gates.**
5. **Quoting a rate.** *Price range shown; exact price by direct contact* (ruling 15). No hourly rate exists anywhere in this system.

---

## 7A. The tooling layer — six tools under the routes

The courses decide what is right; these decide how it gets built. Full detail, licences and guardrails: `12_TOOLS_AND_SKILLS/README.md`.

| Tool | Where it plugs in | What it may never do |
|---|---|---|
| Playwright MCP | Course 11 M7 verification; every link opened, every number called | Replace the six-gate sign-off |
| Magic MCP (21st.dev) | Component build speed (routes 4.1, 4.2) | Decide a style — Course 12 rules |
| UI UX Pro Max | Thin-brief layout (Course 11 M10) | Choose the audience or the offer |
| Web Interface Guidelines | The pre-gate checklist (keyboard, focus, motion, layout shift) | Be skipped because the page "looks fine" |
| Emil Kowalski's skills | Motion restraint; `remove-animations` is a design decision | Add motion for its own sake |
| Marketing Skills plugin | Draft volume, research structure (routes 4.4, 4.13) | Produce a fact, a testimonial or a result |
| Claude Code Skills (502 skills) | Nearest-neighbour support across every route; `video-beat-board` for video production | Be treated as a strategy. 152 of 389 tested actually load |

**The rule that governs the layer:** a tool may speed a step; it may never move a step, and it may never produce evidence.

## 8. How the classification is extended

A new service is added by answering four questions, in writing, before it is sold:

1. **Which decision does this service own that no existing course owns?** If none, it is not a new service; it is a variant of an existing one, and it gets a row, not a course.
2. **Which courses must run before it?** List them in order.
3. **What artefact proves it was done?**
4. **Which gates apply?**

If question 1 has no answer, the correct output is a new row in §4, not a new course.

---

## Sources for this file

- All fourteen courses and Core A and Core B.
- Owner Decisions rev B — rulings 1 (paid ads on hold), 3 (AI wording), 8 (12 a day), 15 (no hourly rate).
- Amendment — length and slide count.
- Pain Intelligence Index, 26 Dec 2026 — PAIN-011, PAIN-012, PAIN-016, PAIN-026.

---

## Open

1. **Not yet exercised end to end.** The first test is `07_CASE_STUDIES/test-001-easywurld-web-design.md`, run on Easywurld's own web design page.
2. **Course 04's automation elements** are routable but unpriced and unstaffed; no automation service may be sold from this map until the offer exists.
3. **Fees and revisions remain open** and are deliberately absent from this map.
