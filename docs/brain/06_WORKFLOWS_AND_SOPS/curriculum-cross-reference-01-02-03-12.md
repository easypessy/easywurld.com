# Cross-reference check — Courses 01, 02, 03, 12 (and what they cite)

**Run:** 29 December 2026, at the owner's instruction, before the curriculum is called
complete. **Scope:** Courses 01 (Marketing Strategy), 02 (Web Design), 03 (Landing Pages),
12 (Design Principles), plus every document those four cite. Courses 05, 06, 09 were read only
where a dependency or a duplication crossed into scope.

**Status of this document:** findings and proposals. It changes no approved course. Three
defects were fixed, and all three were in files I wrote — Addendum B Parts 2 and 3. Everything
else is listed for the owner's ruling.

**How the check was done.** Module lists and headers of each course were extracted; every
`Sources`, `Depends on`, `Prerequisites` and `Related` line was read; citations were resolved
against the file system (`ls`, `grep -rln`); overlapping modules were read side by side and
compared clause by clause, not by title. What could not be checked is stated in §6.

---

## 1. Dependency graph as it actually stands

```
Core A ─┬─ Brand Profile ─┬─ Course 02 (Web Design, 13 M)
Offers ─┘                 ├─ Course 03 (Landing Pages, 13 M)
Addendum A ───────────────┘        │
   (MISSING FILE)                  │
                                   ├──> Course 01 cites 03 and 06
Addendum B P1 (skill) ──> Course 01 M15, 06 M13, 09 M4
Addendum B P2 (engagement) ──> 03, 05, 06, 08, 09
Addendum B P3 (design, M1–M12) ──> 12 ↺
Course 12 (Design, 12 M) ──> 02, 03, 05, 09
Course 09 ──> cited by 12; cites 12
```

---

## 2. Findings — missing dependencies

| # | Finding | Evidence | Severity |
| - | ------- | -------- | -------- |
| **F1** | **Addendum A — Buyer Psychology does not exist as a file.** It is cited by **eight** documents, including Course 01's own dependency header and Course 03 M3 for awareness levels. | `grep -rln "Addendum A"` → 01, 03, 06, 08, 09, 13, 14, merged-outline. `ls` shows only Addendum B Parts 2 and 3. | **High** |
| **F2** | **Addendum B Parts 2 and 3 were cited with no source document.** | Courses 02, 03, 05, 06, 08, 09, 12 | Fixed 29 Dec — both written |
| **F2a** | Course 12 cites "Addendum B Part 3 **M1…M12**". My first draft of Part 3 used §1–§9, so those citations pointed at nothing. | Course 12 `Sources` lines for M1–M12 | Fixed — Part 3 restructured to M1–M12 |
| **F3** | Course 01 M15 (new) depends on awareness levels, which live in the missing Addendum A. The module states the levels itself so it is not blocked, but its citation chain still ends at F1. | Course 01 M15 §Knowledge | Open — resolved by F1 |

---

## 3. Findings — contradictions

| # | Finding | Evidence | Severity |
| - | ------- | -------- | -------- |
| **F4** | **Course 01 cannot be the first course and depend on later ones.** Header: "Prerequisites: None. This is the first course; every other course assumes it." Dependency header: "Depends on: … Course 03 · Course 06". A first course cannot depend on two courses that assume it. | Course 01 header, lines 6–8 | **High** |
| **F5** | **02 ⇄ 03 circular dependency.** Course 02 depends on Course 03; Course 03 depends on Course 02. Each is the other's prerequisite for a different reason (site context vs page logic), which is legitimate — but the headers state it as a hard dependency in both directions. | 02 header, 03 header | **High** |
| **F6** | **12 ⇄ 09 circular, and Course 12 contradicts itself.** Course 12: "Prerequisites: None. This is the foundation course others cite" while its dependency header lists Course 09. Course 09 cites Course 12 (M9 flashing, M4 design). | 12 header, 09 sources | Medium |
| **F7** | **"The four things above the fold" is taught twice, with different contents.** Course 02 M6: what this is · who it is for · **what to do next** · **one proof**. Course 03 M4: what this is · who it is for · **what it costs or how it is quoted** · **one way to act**. Two lists, both presented as *the* four, in courses a client may receive together. | 02 M6 vs 03 M4, steps 1 | **High** |
| **F8** | **Addendum B Part 2 contradicted the owner's length ruling.** It gave fixed video lengths (20–45 s) and default slide counts (6–10) after the 26 Dec ruling withdrew exactly those. | Part 2 §1, §5 (v1) | Fixed — all defaults removed; the Amendment now governs |
| **F9** | **Production contradicts the design rule.** Course 12 M8: keep text clear of the top and bottom quarter. `render_prof.py` draws the caption block at **y = 300 px** on a 1920 frame — inside the top quarter. | `tools/video/render_prof.py:265`, `course-12-design-principles.md` M8 | **High** — affects every film |

---

## 4. Findings — duplicated lessons

| # | Duplication | Verdict | Proposal |
| - | ----------- | ------- | -------- |
| **F10** | Course 02 M9 (forms and WhatsApp) repeats Course 03 M8's field-cutting logic step for step — and even cites it. What 02 M9 uniquely adds is the WhatsApp handoff and in-app browser testing. | Real duplication | 03 M8 owns the form. 02 M9 keeps only the handoff, the +234/0 test and the arrival confirmation. |
| **F11** | Course 02 M10 (Core Web Vitals thresholds) and Course 03 M10 (weight, data cost, mid-range Android) both set a "test on a phone" step. Their substance differs — measurement standard vs data cost. | Mild, complementary | Fine as is. One named device-test protocol owned by 02 M10, referenced by 03 M10. |
| **F12** | Headline is taught in 03 M5, 06 M4 and touched in 02 M6. | **Not a defect** — 03 M5 explicitly defers to Course 06 M4's three tests and adds only the page-level promise test. Deference is working. | No change |
| **F13** | Course 01 M15 (new) vs 06 M13 (six-line story), 06 M4 (headline), 05 M6 (hooks), 03 M5 (page headline). | **Checked clause by clause: no duplication.** M15 decides *which* story and *what it may claim*; it repeats no craft step and names the four courses that own execution. | No change |
| **F14** | Course 02 M8 (SEO and answer engines) vs Course 13 (search visibility). | Out of scope, flagged only | Course 13 was written later; one of the two should own it |

---

## 5. What I changed, and what I did not

**Changed — my own files only:**

- Addendum B Part 3 rebuilt as **M1–M12** to match Course 12's citations (F2a), with WCAG 2.1
  AA and the quarter rule adopted from Course 12 rather than stated independently.
- Addendum B Part 2: **all fixed lengths and default slide counts removed** (F8), deferring to
  the Amendment document.
- Course 01: **M15 added** on instruction, with the deferral list written into the module so it
  cannot drift into Course 06's territory. Course test, sources and Open section updated.
- The storytelling skill v2 records that Course 01 M15 now exists.

**Not changed — needs the owner's ruling:**

- F1: **Addendum A does not exist.** This is the largest hole in the curriculum. Eight
  documents depend on it, and awareness levels — a load-bearing idea in M15, Course 03 M3 and
  Course 06 M3 — currently rest on a document nobody can open. Either it is written, or the
  citations are replaced with an inline statement of the levels. **I have not invented it.**
- F4: Course 01's header. My reading: the dependency line is wrong, not the course. Course 01
  should depend on Core A, Offers Master, Addendum A/B and the Pain Engine, and *reference*
  03 and 06 as "see also".
- F5: 02 ⇄ 03. My reading: teach 03 → 02 (page logic first, then the site), and make 02's
  dependency on 03 a soft reference.
- F6: Course 12 should be a foundation with **no** dependencies of its own; Course 09 cites it,
  not the reverse.
- F7: the four above-the-fold items. My reading: **Course 03 M4 owns them** (its job is the
  decision to stay) and Course 02 M6 should say "the four from Course 03 M4, plus the routes".
  But it is the owner's copy to change.
- F9: the caption band. Either the renderer moves its caption block below 480 px, or Course 12
  records a written exception for film frames. Nothing is re-rendered while the gate holds.
- F13/M15 placement: appended as M15 although it belongs between M6 and M7, because
  renumbering would break cross-references in four courses. Renumber on request.

---

## 6. What this check could not do

- **Addendum A cannot be read**, so nothing that depends on it — awareness levels above all —
  is verified, only internally consistent.
- **The bought Academy modules (M01–M20) are not in this repository.** Where a course cites
  "Academy M07", the citation was checked for form, not for content. Whether it duplicates a
  course is unverifiable here.
- **No render was inspected against Course 12 M1–M12 beyond the caption band.** The M9 motion
  and M6 typography figures were read from code, not from a frame-by-frame review.
- **Courses 05, 06, 09 were not audited**, only consulted. They cite the same missing Addendum
  A and are likely to have their own duplication.

**Bottom line, 29 December 2026.** The five ruled defects are closed with evidence (see §7).
The curriculum is **still not complete**, and this document does not declare it so: the eighth
division is unnamed, the coverage matrix has never been run, and a complete curriculum is not a
competent business.

---

## 7. Post-ruling state — 29 December 2026

The owner ruled on all five open findings. This section records what changed, what evidence
exists, and what is still open. **It does not declare the curriculum complete.**

| Finding | Ruling | What was done | Evidence |
| ------- | ------ | ------------- | -------- |
| **F1** Addendum A missing | Create it | `02_ACADEMY_CURRICULUM/addendum-a-buyer-psychology.md` written — 12 modules, evidence ratings per claim, a proof ladder, a bias table with sizes attached, and a citation map. Eight citing documents now name the file. | `python3 tools/brain/validate_curriculum.py` → "Addendum A resolves, and 8 curriculum documents name the file explicitly" |
| **F4** Course 01 prerequisites | Correct the header | Header now separates **Learner prerequisites: none** from **Internal knowledge dependencies**, and states that every dependency is restated at the point of use. Version `EW-C01-1229-C`. | Validator check `check_course_01_prereq` passes |
| **F5** 02 ⇄ 03 | Resolve the circular dependency | One-way: **03 → 02**. Course 03's header now reads "Does not depend on: Course 02"; Course 02 depends on 03, because a site is a set of pages. Course 03 restates the page-level material in full so no learner is blocked. | Graph: `02 → 03, 06, 12` · `03 → 06` |
| **F7** Above-the-fold four | Course 02 owns it | Course 02 M6 carries the canonical four (value proposition · relevant supporting proof · clear next action · essential decision information, price conditional). Course 03 M4 restates and implements. | Validator check `check_above_the_fold` passes |
| **F9** Caption band | Fix the renderer, not the teaching rule | Caption and all other text moved into the safe band; the honesty label — specified in the SOP and never actually drawn — now exists; a renderer assertion refuses any text outside the band. | `python3 tools/video/check_safe_zones.py JAN-01-S1` → PASS, 13–14 text runs per frame, all within y 480–1440 |
| **F8** Part 2 fixed lengths | (earlier ruling) | Removed; the Amendment governs. | no numeric defaults remain in Part 2 |

**Two further cycles were found and fixed under the owner's stated principle** — that no course
may require knowledge obtainable only by finishing the course that depends on it:

- **05 ⇄ 09:** Course 05 depended on Course 09 while Course 09 sits under Course 05. 05's
  dependency removed, one-way recorded. `EW-C05-1229-B`.
- **10 ⇄ 11:** compliance listed production QC as a dependency while QC listed compliance as its
  gate. 10's dependency removed. `EW-C10-1229-B`, `EW-C11-1229-B`.
- **12 → 09:** Course 12 called itself "the foundation course others cite" while depending on a
  production course. Removed. `EW-C12-1229-B`.
- **Stale rows corrected:** `merged-outline-v2` listed Courses 10 and 11 as "Not yet a file /
  Proposed". Both files exist and have been in the repository; the rows now say so.

### Still open after this turn

| # | Finding | Why it is not mine to close |
| - | ------- | --------------------------- |
| O1 | **The eighth division is unnamed.** The repository names seven services; the owner's audit target is eight. | Guessing an eighth division would corrupt the audit |
| O2 | **No coverage matrix has been run.** The instrument exists (`MASTER_SERVICE_COVERAGE_MATRIX.md`); no cell is assessed. | This is the next audit, not this one |
| O3 | Course 01 M15 is **untaught and unverified** against a real business. | Needs a live diagnosis |
| O4 | **F13/M15 placement** — appended as M15 though it belongs after M6. | Renumbering seven modules and their cross-references needs a decision |
| O5 | Course 02 M9 still repeats Course 03 M8's field logic (F10), and 02 M11's device test overlaps 03 M10 (F11). | Duplication is reduced, not removed; both are approved-ish text |
| O6 | The bought Academy modules (M01–M20) are not in the repository, so citations to them are checked for form only. | Out of reach |
| O7 | Six documents still cite Addendum B parts by name only, without the file path. | Surfaced as validator warnings; harmless, but they are how F1 stayed hidden |
