# Easywurld AI Business & Marketing Intelligence Academy

**Private.** Owner: Shocker. Created 26 December 2026.

This repository holds the working source for the Easywurld Brain: the academy curriculum, the identity and standards that govern it, the workflows, and the research register.

## Why this repo exists, and why it is private

`easypessy/easywurld.com` is **public** — it is the website. Business strategy, pricing, positioning and course material must never sit in it. This repo is private because it contains the thinking behind the brand, not the brand's public face.

## The flow rule — one direction only

| Place | Holds | Authority |
|---|---|---|
| **This repo (private GitHub)** | Working source. Versioned. Every change recorded in `10_RESEARCH_AND_UPDATES/change_log.md` | **Source of truth** |
| **Google Drive — Easywurld Brain** | Owner-facing published copies, plus the Index | Published copy |

Write here. Publish there. **Never edit both.** When the two disagree, this repo wins, and the Drive copy is replaced — not merged.

## Layout

```
00_MASTER_INSTRUCTIONS/   identity, operating principles, communication style, ethics, decisions
01_BUSINESS_KNOWLEDGE/    company profile, audience, catalogue, pricing pointer, brand guidelines
02_ACADEMY_CURRICULUM/    the merged outline, and the courses as they are written
03_MARKETING_PSYCHOLOGY/  buyer behaviour, biases, persuasion, attention, pricing psychology
04_SPECIALIST_SKILLS/     the 12 specialist skill areas
05_FRAMEWORK_LIBRARY/     marketing, psychology, research and business frameworks
06_WORKFLOWS_AND_SOPS/    how work actually gets done
07_CASE_STUDIES/          real diagnoses and outcomes only
08_TEMPLATES/             proposals, strategies, reports, calendars, briefs
09_EVALUATION/            pointers to the L1–L4 gates, not a second assessment system
10_RESEARCH_AND_UPDATES/  source register, research updates, change log
```

Folders appear as content lands. Empty folders are not created for appearance — the layout above is the target, not a claim of what exists.

## Standing rules

0. **The story sheet gate.** No visuals, no voice and no render until the owner replies
   "approve" to a one-page story sheet: premise, turning point, six beats, narration, one
   visual per real beat, sources, and the retell-in-one-sentence check. Enforced in code —
   records carry `story.approved`, the pack marks them BLOCKED, and `render_prof.py` refuses
   to draw them. See `06_WORKFLOWS_AND_SOPS/story-sheet-gate.md`. The phone test (2–3 people
   from the audience, sound on) belongs to the owner and cannot be done by Arena.
   The sheet's required fields and the seven pre-send checks come from
   `04_SPECIALIST_SKILLS/storytelling-and-hooks.md` — the pack build fails if any story
   sheet is missing `frame`, `hook_type`, `hook_line`, `loop`, `payoff_at` or `interrupt`,
   if the hook is over 14 words, or if the hook is not spoken as beat 1.

1. **Prices are pointers.** `01_BUSINESS_KNOWLEDGE/pricing_and_offers.md` points at the Offers Master. It never copies a figure. One fact, one home.
2. **Case studies require a real client and written permission.** `07_CASE_STUDIES/` stays empty of wins until it has both. An empty folder is honest; a fabricated one ends the brand.
3. **Evaluation points at the gates.** The L1–L4 competence gates are awarded by the owner alone. `09_EVALUATION/` references them; it does not invent a parallel scoring system.
4. **No invented evidence.** No statistics, testimonials, client names, citations, experiments or results that were not measured.
5. **Public copy never says "AI".** Internal documents may. Every course must carry that boundary.
6. **Mark unverified.** Anything unchecked is labelled unverified in the same sentence.
7. **No file moves, renames or merges** without owner approval.

## Status

Draft. Nothing in this repository is approved for publication or for use with a client until the owner records the approval in the change log.
