# Master Service Coverage Matrix

**Status:** v1 instrument, 29 December 2026. **No cell in this file has been assessed yet.**
Created because the owner named it as the instrument for the next audit. It exists so the audit
has a fixed shape and cannot quietly narrow itself to "the courses we happened to write".

**The distinction this file exists to enforce.**

> A course is not a capability. A complete curriculum is not a competent business.

A course can teach web development while the business still has no reliable hosting, security,
testing, maintenance or client-handover process. So this matrix does not ask "is there a
course?" It asks, for every division and every capability: **is the professional knowledge
identified, researched, classified, assigned and evidenced?**

---

## 1. The eight divisions

The owner's audit target is **eight Easywurld service divisions**. The repository currently
names **seven services** (`merged-outline-v2.md` §4, matching the Offers Master). The eighth is
**not named anywhere in this repository**, so it is not invented here.

| # | Division | Source in this repository | State |
| - | -------- | ------------------------- | ----- |
| 1 | Marketing strategy | Course 01 | Named |
| 2 | Web design | Course 02 | Named |
| 3 | Landing pages and conversion | Course 03 | Named |
| 4 | Business systems and automation | Course 04 | Named |
| 5 | Social media marketing | Course 05 | Named |
| 6 | Copywriting and business content | Course 06 | Named |
| 7 | Reports and presentations | Course 07 | Named |
| 8 | **— to be named by the owner —** | none | **Unresolved** |

**Owner action required:** name the eighth division, or confirm that one of the following is the
eighth: paid advertising (Course 08), search visibility (Course 13), sales and conversion
conversations (Course 14), or a service that has no course yet. **A coverage percentage cannot
be produced against an unnamed division, and one will not be invented.**

---

## 2. The eight capabilities every division must have

For each division × capability, the audit records **what evidence exists**, not whether a
document mentions it.

| Capability | What counts as evidence | What does *not* count |
| ---------- | ----------------------- | --------------------- |
| **1. Knowledge and theory** | A named source, a mechanism, and a stated limit (what it does not cover) | A syllabus line, a definition with no source |
| **2. Research methodology** | How we find out what the client's market actually does — the instrument, the sample, the recording | "We do competitor analysis" |
| **3. Practical execution** | A step-by-step procedure someone else could follow, with the artefacts each step produces | A module that names the steps in prose |
| **4. Tools and resources** | The actual tools, their cost, their limits, and the fallback when one fails | A list of tool names |
| **5. Quality control** | A checklist that can fail, run by someone other than the maker, with a recorded verdict | "We review our work" |
| **6. Client delivery procedures** | What the client receives, when, in what format, with what handover and what happens after | A scope paragraph |
| **7. Pricing and cost considerations** | What drives the cost, what the floor is, what makes a job unprofitable — figures live in the Offers Master | A price with no cost model |
| **8. Legal and ethical safeguards** | Permission, disclosure, data handling, claims policy, and who signs off | A line saying "we comply" |

**Scoring rule.** A capability is **Covered** only when all eight cells for that division×
capability row hold evidence of the required type. Anything less is:

- **Named** — it exists in prose and nowhere else.
- **Absent** — nothing exists.
- **Unverified** — something exists but has never been run.

There is no "mostly covered". The percentages in the next audit will be computed from these
three states, and they will be low.

---

## 3. The matrix (unassessed)

Every cell below is **NOT ASSESSED**. Writing "covered" here before the audit would be the
exact dishonesty this document exists to prevent.

| Division | 1 Knowledge | 2 Research | 3 Execution | 4 Tools | 5 QC | 6 Delivery | 7 Pricing/cost | 8 Legal/ethical |
| -------- | ----------- | ---------- | ----------- | ------- | ---- | ---------- | -------------- | --------------- |
| 1 Marketing strategy | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 2 Web design | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 3 Landing pages | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 4 Systems and automation | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 5 Social media | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 6 Copywriting | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 7 Reports and presentations | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED | NOT ASSESSED |
| 8 (unnamed) | — | — | — | — | — | — | — | — |

---

## 4. What the owner's own example already tells us

The owner's instance was web design: *"a course can teach web development, but Easywurld still
needs a reliable hosting, security, testing, maintenance and client-handover process."*

That is a preview of the audit's likely finding, and it is worth recording now:

| Web design sub-capability | Where it currently lives | Likely verdict |
| ------------------------- | ------------------------ | -------------- |
| Hosting and domains | Course 02 M12 | Named — no runbook, no provider decision, no cost model |
| Security | Course 02 M12 | Named |
| Testing (browser, device, form, link) | Course 11, Course 02 M10 | Named — no test procedure with pass/fail |
| Maintenance | Course 02 M12 | Named — no schedule, no retainer model, no uptime expectation |
| Client handover | Course 02 M13 | Named — no acceptance document, no credential transfer, no walkthrough record |

**Verdict method, not verdict:** each of those becomes Covered only when an artefact exists
that someone could run on Monday. None of them has been assessed, and this table states
"likely" on purpose.

---

## 5. How the audit is run (next session)

1. **Fix the eighth division** with the owner, or run the audit seven-wide and label it "7 of 8,
   incomplete by definition".
2. **Open each division's course** and read it against the eight capabilities. Record
   `Covered / Named / Absent / Unverified` with the evidence path — never a percentage without
   the cell list.
3. **Separate documents from knowledge.** A capability documented everywhere but never performed
   is `Unverified`, not `Covered`.
4. **Name the missing professional knowledge** — e.g. "no accessible-form testing procedure",
   "no data-deletion policy", "no cost model for hosting renewals" — because that is the thing
   the owner asked for, and it cannot be fixed by writing another module.
5. **Report the count, the cells, and the operations the business cannot currently perform.**
   Not a grade.

## 6. What this file is not

It is not a claim of coverage. It is not a plan to write fourteen more courses. It is the
instrument that turns "we have courses" into "here is the capability we do not have, and here
is the work it needs".

**Version history.** v1, 29 Dec 2026 — instrument created on the owner's instruction; divisions
7 of 8 named; no cells assessed.
