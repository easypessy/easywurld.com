# Easywurld — marketing structure and funnel

**Version:** EW-MSF-1227-A · **Written:** 28 December 2026 · **Owner:** Shocker
**Status:** AUDIT + PROPOSAL — nothing here is approved
**Method:** every claim below was read out of this repo, not remembered. File
names are given so you can check me. Where a number is my assumption it says
**ASSUMPTION** in the same line. There are no invented statistics in this
document.

---

## 1. The business, in one page

You sell two things, and they are not the same funnel.

| Lane         | What it is                          | Price                         | How it is bought                                                    | Speed   |
| ------------ | ----------------------------------- | ----------------------------- | ------------------------------------------------------------------- | ------- |
| **Packs**    | 9 finished file bundles             | ₦5,000, the only price shown  | WhatsApp button on `/offers/[slug]` (`waLink` in `OfferDetail.tsx`) | Minutes |
| **Projects** | Websites, systems, writing, reports | Quoted after a 15-minute call | Form → reply → free review → call → written quote                   | Days    |

**What exists, counted:**

- **7 services** in `client/src/data/types.ts`, each with a page section.
- **49 concept builds** — 7 categories × 7 — in `client/src/data/*.ts`.
- **17 answers** in `answers.ts`, each written to be quoted on its own.
- **9 packs** in `offers.ts`, ₦5,000 each, 196 deliverable files between them.
- **0 client projects** in `clients.ts`. Deliberately empty.

That last line decides everything below. **You have no proof yet.** The marketing
structure therefore has exactly two ways to make a stranger act: manufacture proof
(the diagnosis loop) or buy attention (ads). There is no third option, and any
plan that assumes "word of mouth will carry it" is a plan that does nothing this
quarter.

---

## 2. The structure: five engines, not one

Most small studios run one engine — post and hope — and call it marketing. You
already have five, at very different stages of build:

| #   | Engine                | What it does                                             | What exists in the repo                                                                                                   | Status                                                                                                            |
| --- | --------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | **Found**             | Strangers arrive from search                             | `/answers` (17 Q), `llms.txt`, JSON-LD `@graph`, sitemap, robots, per-route canonicals                                    | **Built. Not yet indexed** — Search Console and Google Business Profile are owner-only tasks in `docs/seo-aeo.md` |
| 2   | **Feed**              | Strangers arrive from a feed                             | 49 concept builds, 9 packs, 17 answers as raw material; `tools/fb-scheduler` kit (08:00 / 12:30 / 15:00 + 20:00 optional) | **Material ready, cadence undecided** — see §5                                                                    |
| 3   | **Direct · WhatsApp** | You arrive in their inbox                                | `docs/whatsapp-playbook.md`: the number, four messages, 10–15 new numbers/day ceiling, stop rule                          | **Written, not running**                                                                                          |
| 4   | **Direct · email**    | Same job, slower, colder                                 | `docs/email-playbook.md`: warm = reply + 2 follow-ups; cold = 2, then stop. Zoho limits                                   | **Written, not running**                                                                                          |
| 5   | **Repeat & referral** | The same customer again, and the person they tell        | The 30-day launch-and-care handbook is a _pack_, not a service                                                            | **Not built.** This is the cheapest engine you do not have                                                        |
| 6   | **LinkedIn (B2B)**    | The person who signs the cheque, reached by conversation | `docs/linkedin-funnel-2027.md` and 12 ready posts in `docs/linkedin-january-2027.md`                                      | **Researched, drafted, not running.** 3 posts a week, Tue–Thu                                                     |

Ranked by cost per enquiry, cheapest first: **5 → 1 → 3 → 4 → 2**. Ranked by what
you are actually doing today: **2, mostly, and 2 is the most expensive of the
five.** That is the structural finding. Everything in §7 is about moving effort
down that list.

---

## 3. The funnel, as it is actually coded

```mermaid
flowchart TD
    A1[Feed post / video] --> B
    A2[Google / AI answer] --> B
    A3[WhatsApp or email you sent] --> B
    B[Page: home · services · projects · offers · answers · free-review] --> C
    C{CTA} -->|form| D[/api/lead → sheet row/]
    C -->|wa.me| E[WhatsApp chat]
    D --> F[Reply, same working day]
    E --> F
    F --> G[Free review: voice note + 3 written points]
    G --> H[15-minute call]
    H --> I[Written quote]
    I --> J[Paid: pack or project]
    J --> K[Delivery and handover]
    K --> L[Proof asset: diagnosis, permission, result]
    L -.->|feeds| A1
    L -.->|feeds| A2
```

Stage by stage, what the code actually does and where it leaks:

| Stage        | Where                    | What exists                                                                                                                   | Measured?                       | Leak                                                                                                                                     |
| ------------ | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Attention    | social, search, direct   | engines above                                                                                                                 | **No** — Vercel page views only | You cannot tell which post produced a lead. `utm_*` is captured, but only if you use tagged links. You do not, yet.                      |
| Landing      | 5 routes + 9 offer pages | strong copy, concept builds labelled                                                                                          | Page views                      | No scroll-depth or CTA-click event. Which button works is a guess.                                                                       |
| Capture      | `/api/lead`              | validation, honeypot, 900 ms bot gate, phone normalisation, consent flag, `source` / `interest` / `page` / `referrer` / `utm` | Row count                       | Pop-up only opens when the sheet is wired (`configured`). If `LEADS_WEBHOOK_URL` is unset, the pop-up never fires. **Check this first.** |
| Reply        | WhatsApp / Zoho          | promise: same working day, within 24 h                                                                                        | No                              | No time-to-reply column, so "within 24 h" is a claim you cannot audit.                                                                   |
| Free review  | `/free-review`           | voice note + three points, within a day                                                                                       | No                              | No column for "review sent". The most persuasive asset you own is invisible.                                                             |
| Call → quote | human                    | 15-minute call, quote in writing                                                                                              | Status dropdown                 | Status stops at the pipeline; **there is no close-reason**. You cannot learn why you lose.                                               |
| Pay          | `waLink`                 | WhatsApp opens with the pack name typed                                                                                       | No                              | Pack sales never enter the sheet, so pack revenue and project leads are mixed in one inbox.                                              |
| Proof        | `07_CASE_STUDIES/`       | empty by design                                                                                                               | —                               | **The loop is open.** Nothing returns to Attention.                                                                                      |

**The one-sentence diagnosis:** the funnel is complete as plumbing and blind as
an instrument. Nothing between "post" and "paid" is measured, so every decision
about it — cadence, channel, offer, wording — is being made on feeling.

---

## 4. Instrumentation: three columns, not three tools

You do not need a CRM. You need the sheet you already have (`docs/leads-sheet-webhook.md`)
to answer three questions it currently cannot:

| Add this column                                              | Answers                        | How it is filled                          |
| ------------------------------------------------------------ | ------------------------------ | ----------------------------------------- |
| **First reply (mins)**                                       | Are we actually fast?          | Type the gap when you reply. Ten seconds. |
| **Review sent** (yes/no)                                     | Is the free review being used? | Tick when the voice note goes out         |
| **Close reason** (won · price · timing · silent · wrong fit) | Why we lose                    | One dropdown, set when the row closes     |

Plus two conventions, both free:

1. **Every link you publish carries a tag.** `?utm_source=instagram&utm_medium=social&utm_campaign=jan-first-screen`.
   The site already parses and stores all three (`CleanLead.utm`). Without tags,
   the best channel and the worst look identical.
2. **Packs sold are written into the sheet** with `Interest: pack` and the pack
   name, even though they arrive by WhatsApp. Otherwise the ₦5,000 lane has no
   record at all.

That is the whole measurement build. Half a day.

---

## 5. The 5-a-day question, answered honestly

You post 5× a day. The repo's scheduler currently defines **four** slots —
08:00 carousel, 12:30 video, 15:00 honest answer, 20:00 optional second feed post
(`SLOT_META` in `tools/fb-scheduler/build-fb-kit.mjs`). So the first thing to
settle is what slot five is, and at what time.

**The arithmetic nobody says out loud:**

| Per day | Per month     | At 20 min each | At 5 min each |
| ------- | ------------- | -------------- | ------------- |
| 5 posts | **150 posts** | 50 hours       | 12.5 hours    |

Fifty hours a month of making, before you answer a single message. That is why
"post 5× a day" fails: not because the audience tires of it, but because
**creation is the bottleneck, not publishing.** A 5-minute post reads like a
5-minute post, and 150 of them will not carry one enquiry.

**So the only way 5× a day works: one new thing a day, four reformats of it.**

| Slot | Time  | Type                                           | Source                             | Minutes                            |
| ---- | ----- | ---------------------------------------------- | ---------------------------------- | ---------------------------------- |
| 1    | 08:00 | Carousel or still + caption                    | Today's diagnosis, slide 1         | 25 _(the new thing)_               |
| 2    | 12:30 | Vertical video 40–70 s                         | Same diagnosis, spoken             | 10 (recorded in the monthly batch) |
| 3    | 15:00 | Text answer post                               | Same diagnosis, written            | 5                                  |
| 4    | 18:00 | Story / status: one screenshot or poll         | The demo build or the fault itself | 3                                  |
| 5    | 20:00 | Recycled: last month's best post, re-captioned | Archive                            | 2                                  |

Five posts, one idea, **45 minutes**, and three channels — not five. Same file to
Instagram, Facebook, TikTok and Shorts; do not re-edit per platform.

**Rules that keep 5× a day from becoming noise:**

- **One new idea a day, maximum two.** Everything else is a reformat. If the day
  has no diagnosis, you recycle — you do not invent.
- **Never recycle a claim.** Reformats may reuse an idea; they may not reuse a
  number, a result or a name that was not evidenced the first time.
- **Batch on the first Saturday.** Four videos, sixteen stills, and the captions
  written in one sitting. This is the only way the week survives a bad Tuesday.
- **The cap is a ceiling, not a target.** Miss a day and nothing breaks. The
  monthly figure that matters is **diagnoses sent**, not posts published.
- **If a week is thin, cut slots 4 and 5 first.** Never cut outreach to make room
  for posts.

This is the direct answer to the earlier plan: the four hero posts a week stay as
the substance. The 5-a-day grid is the _format layer_ on top of them. They are
not competing plans.

---

## 6. The funnel maths, with the assumptions marked

Work backwards from the month you want. Every rate below is **my assumption**, pencilled
in so the model has numbers at all. Replace each one with your measured figure
after 30 days — that is what §4 is for.

One chain, worked backwards — each rate is a single multiplier, so the model
stays honest:

| Line                                | Figure                       | Status                |
| ----------------------------------- | ---------------------------- | --------------------- |
| Paid projects wanted per month      | 3                            | **target, your call** |
| Quotes accepted                     | 1 in 3                       | **ASSUMPTION**        |
| Quotes needed                       | **9**                        | derived               |
| Calls that become quotes            | 2 in 3                       | **ASSUMPTION**        |
| Calls needed                        | **13**                       | derived               |
| Free reviews that become calls      | 1 in 2                       | **ASSUMPTION**        |
| Free reviews needed                 | **26** — one per working day | derived               |
| Visitors that ask for a free review | 1 in 100                     | **ASSUMPTION**        |
| Visitors needed                     | **2,600** — about 87 a day   | derived               |
| Packs sold per month, separate lane | 10                           | **target**            |

Two things fall out of that table, and they are the whole strategy:

- **The reviews are reachable by hand.** 26 is one a day, from outreach. No ad
  budget, no audience, no permission needed.
- **The visitors are not.** 87 a day is a real audience, and with no proof and no
  ad budget the 5-a-day feed will not produce it in January.

Direct enquiries — someone messaging from the site without asking for a review
first — are a **second door** into the call stage, so the review number is a
ceiling, not a floor. But the direction is unambiguous: the cheapest path to
three projects is 26 reviews, and the most valuable number you can measure in
January is **the rate at which a review becomes a call**. Change a rate in the
model and watch which line moves most; that is where the effort belongs.

The live version of this is the **Funnel model** tab in the published sheet — the
yellow figures are the only inputs, and everything recalculates.

---

## 7. What to build, in order

Not a wish list — ordered by what unblocks the next thing.

| #   | Build                                                                     | Why now                                                                                                                      | Effort                  |
| --- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| 1   | Confirm `LEADS_WEBHOOK_URL` is set in Vercel; add the three columns in §4 | If it is unset, the pop-up never opens and no lead is stored. Everything else is measurement theatre until this is true      | 1 h                     |
| 2   | Search Console + Bing + Google Business Profile (`docs/seo-aeo.md` §1–3)  | The cheap engine, already built, waiting on a login                                                                          | 1 h, owner only         |
| 3   | The 5-slot daily grid + the first Saturday batch                          | Turns "5× a day" from an ambition into a timetable                                                                           | setup 1 h, then batched |
| 4   | Publication #1 from the diagnosis loop                                    | Starts the only engine that creates proof                                                                                    | 3 h                     |
| 5   | Decide the pack path: WhatsApp-only, or a Paystack link                   | At 11pm nobody waits for a reply to buy a ₦5,000 file. This is the fastest money in the business and it has the longest step | 2 h + account           |
| 6   | A close-reason habit, weekly                                              | You cannot fix a funnel you cannot see the end of                                                                            | 15 min/week             |
| 7   | Referral: the 30-day post-launch check, offered as a small paid service   | Cheapest engine, none exists. Comes after the first three clients, not before                                                | later                   |

**What I would not build yet:** a newsletter (your own rule: 12 consecutive
weeks and 25 opt-ins first), a blog (17 answers already do that job better), a
paid-ads account (nothing to send the traffic to that converts reliably), or a
second content calendar.

---

## 8. Questions only you can answer

1. **Is slot five 18:00 or 20:00?** Pick one and it never gets discussed again.
2. **Do pack sales stay WhatsApp-only?** If yes, the ₦5,000 lane will always be
   a reply-while-awake business.
3. **What is the real monthly target — 3 projects, or 1?** The whole model in §6
   is downstream of that single number.
4. **Who does outreach, and on which days?** Two messages a day is 40 minutes; if
   nobody owns it, it does not happen.
5. **Does "building easywurld" mean the marketing engine, or the product?**
   This document assumes the engine. Say if it means something else and I will
   re-scope rather than build the wrong thing carefully.
