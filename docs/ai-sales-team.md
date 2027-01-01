# The AI sales team: how Easywurld sells with it

Five specialists and a manager, wired into what already exists — the site
chat, the lead forms, the Google Sheet, and the WhatsApp/email playbooks.
This file is the map. The code is `client/src/lib/salesTeam.ts` (the shared
brain), `api/_lib/team.ts` (the model runner and checks), `api/chat.ts` +
`api/team.ts` (the endpoints) and `/sales-team` in the browser (the console).

The short version: **the team drafts, scores and plans. A person sends.**
Nothing here messages a stranger by itself, and that is deliberate — an
auto-sending bot is the fastest way to lose the WhatsApp number and get the
domain marked as spam, which would break the enquiry emails too.

## The team

| Agent            | Job                                                                                                                                      | Runs when                                  | Hard limit                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| **Receptionist** | Answers the site chat, qualifies (business type + need), moves warm chats to WhatsApp, the free-check form, or the matching ₦5,000 offer | A visitor types a question (`/api/chat`)   | ~80 words. Never quotes a service price — the ₦5,000 offers are the only prices it may say |
| **Scout**        | One trade + one area → Google Maps searches, a per-business checklist, and who to leave alone                                            | Before outreach, 10 minutes a day          | Invents no businesses. You open each one and note the one true thing                       |
| **Writer**       | Cold WhatsApp (under 70 words), cold email (under 120), warm reply — all from the playbook shapes                                        | When Scout hands over a qualified business | **Refuses without one true observed thing.** No fact, no draft                             |
| **Qualifier**    | Scores a lead 0–100, names the next action + sheet status, matches the one offer/service that fits, lists the questions still missing    | The moment a lead lands                    | Scores only what the person gave. Missing facts become questions, not guesses              |
| **Follow-up**    | Warm day-3, warm day-10 close, cold day-4 — each with its cap counted                                                                    | Each morning, for whoever went quiet       | 2 follow-ups warm, 2 cold emails. Then stop. "Stop means stop"                             |
| **Manager**      | Replies waiting + follow-ups due + sends left → today's ordered thirty minutes                                                           | First thing each working day               | Thirty minutes. Replies outrank new outreach, always                                       |

The deterministic brain (`salesTeam.ts`) does all of the above with **no
model key and no cost** — same score, same draft, every run, in the console,
in the API and in tests. A model (below) may only re-phrase the
Receptionist's and Writer's words.

## Where to use it

**`/sales-team`** — the owner's console (unlisted: no nav link, no sitemap
entry, `noindex`). Bookmark it. Four tools, in selling order:

1. **Qualify a lead** — paste the form/chat details. You get the score and
   tier, the next action, the offer match (with its ₦5,000 page), the
   questions still to ask, and warm WhatsApp + email replies ready to
   copy. "Open in WhatsApp" deep-links the reply to _their_ number if they
   gave one.
2. **Write outreach** — cold / warm / follow-up, WhatsApp or email. The
   draft shows its word count and how many sends are left today; "Mark
   sent" keeps the browser counter honest. Follow-ups refuse past the cap.
3. **Scout a trade & area** — Maps link, searches, checklist, disqualifiers,
   and a starter row for the **Outreach** tab of the Easywurld Leads sheet
   (the tab already exists, beside Leads, Summary and Notes).
4. **Today's 30 minutes** — replies waiting, follow-ups due, checks to send
   → the Manager's ordered plan, sized to fit.

On the public site, only the Receptionist is visible, inside the existing
chat widget (free-form questions now go to `/api/chat`; the quick-reply
buttons and the name/business/need form are unchanged).

The two always-on desks — **WhatsApp Desk** (`/api/whatsapp`) and **Calls
Desk** (`/api/voice`) — run the same brain on the channels clients use
most, with simulators on the console's **WhatsApp Desk** and **Calls Desk**
tabs and pay-per-use costs (no inbound cap; Meta's first 1,000 WhatsApp
replies/month free). See **[calls-whatsapp-agents.md](calls-whatsapp-agents.md)**.

## Turning the model on (free, optional)

Rules mode works today and may be all you ever need. To let a model phrase
answers better, add **one** free key in Vercel — production project
`easypessy-website-builder-portfolio` → Settings → Environment Variables —
then redeploy:

| Provider                        | Key                                         | `MODEL_BASE_URL`                                                      | `MODEL_NAME`                   |
| ------------------------------- | ------------------------------------------- | --------------------------------------------------------------------- | ------------------------------ |
| Google AI Studio (Gemini Flash) | aistudio.google.com → Get API key (no card) | _(default)_ `https://generativelanguage.googleapis.com/v1beta/openai` | _(default)_ `gemini-2.0-flash` |
| Groq                            | groq.com → API Keys (no card)               | `https://api.groq.com/openai/v1`                                      | `llama-3.3-70b-versatile`      |
| OpenRouter                      | openrouter.ai → Keys                        | `https://openrouter.ai/api/v1`                                        | a `:free` model id             |

Plus `TEAM_SECRET` (any long random string): the console sends it in the
`x-team-secret` header, so `/api/team` is locked. Paste the same string into
the console's "Team key" field once. `/api/chat` stays public (it _is_ the
chat widget) but is throttled per IP.

Check any time, like `/api/lead`: open `/api/team` or `/api/chat` in a
browser. `configured: true` = a model key reached this deployment;
`false` = rules mode (not an error).

### What the model may and may not do

Enforced in `api/_lib/team.ts`, not just promised in the prompt:

- It sees one knowledge brief built from the site's own data files — the
  nine offers with the ₦5,000 price, the seven services in plain names,
  timings, contact facts, and the honesty rules. If a fact isn't in the
  brief, the brief tells it to say so and offer WhatsApp.
- Its reply is **discarded** (rules draft used instead) if it runs over the
  word limit, mentions any ₦ amount that isn't ₦5,000, promises a result,
  or — to visitors — says "automation". Padded openers ("I hope this finds
  you well") and emoji are stripped either way.
- It never touches a Qualifier score, a Scout plan, a Manager plan, a
  follow-up cap, or a Writer refusal. Those stay deterministic.

## The daily sell (30 minutes, in order)

1. **Replies first** (Manager counts them; aim under an hour on WhatsApp).
   Qualifier already told you who is Hot.
2. **Follow-ups due** — the Follow-up agent drafts each one inside its cap; send inside it.
3. **Checks promised** — the free three-point check, same day. It _is_ the
   product demo.
4. **New outreach, inside the caps** — Scout: one trade, one area, ten
   businesses, one true thing each. WhatsApp ≤15 new numbers, email ≤25,
   one at a time. Log every send in the sheet (Outreach tab) and mark the
   console counter.

Count weekly: **replies per 20 sent · checks sent · jobs won**. Under one
reply per 20 means the first line or targeting is wrong — fix that, not the
volume. A realistic first month (playbook): ~200 emails, 10–20 replies, a
handful of checks, one or two jobs.

What the team sells, in order of ease: the **free three-point check** opens
conversations; the **nine ₦5,000 offers** are the low-friction first sale
(the Qualifier matches exactly one, by the problem the person stated); the
**seven services** are the real projects the check and follow-ups lead to.

## Guardrails that do not move

- **Honesty** (`README.md`): no invented clients, results, rankings or
  prices. Concept/sample work stays labelled. The agents quote only ₦5,000.
- **Consent & caps** (`docs/email-playbook.md`, `docs/whatsapp-playbook.md`,
  `/privacy`): warm = reply + at most two follow-ups; cold = two emails,
  then stop; WhatsApp 10–15 new/day; never bulk, never BCC, never buy a
  list; "stop" ends it the same day and the row stays as `Removed`.
- **Human sends.** Drafts copy across to WhatsApp Business / Zoho Mail. No
  auto-sending, no broadcast lists, no second number after a no.
- **Voice:** plain English a 12-year-old can read, no jargon list from
  `README.md`, no "Dear sir/ma", no hype. Visitor-facing copy never says
  "AI" or "automation" (the Everyday AI Prompt Desk offer name excepted).

## Troubleshooting

| Symptom                           | Check                                                                                                          |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Console says "Rules mode"         | Expected without `MODEL_API_KEY`. Add one in Vercel + redeploy, or just work in rules mode                     |
| "Team key missing or wrong" (401) | `TEAM_SECRET` is set but the console field is blank/different. Paste the same string                           |
| Chat answers never change         | `/api/chat` GET — `configured` tells you rules vs model. Widget quick buttons bypass the API by design         |
| Draft refused                     | That's the Writer working: cold outreach needs the one true thing. Open the business, fill it in               |
| Follow-up blocked                 | Cap reached — set the sheet status to `Closed` and stop. A third chase needs the `/privacy` page changed first |
| Counters look wrong               | They live in this browser (`localStorage`), reset daily; "Reset counters" is on the Today tab                  |

## Later, only if the sheet outgrows its job

The Google Sheet is the CRM today (Leads + Outreach tabs, written by the
Apps Script behind `/api/lead`). A paused Supabase project named
`easywurld` (eu-west-1) already exists in the owner's account — restoring
it would be the phase-2 home for pipeline history, chat transcripts and
follow-up scheduling, with the same `salesTeam.ts` brain and the same caps.
WhatsApp Business API sending (rather than deep links) belongs in that
phase too, behind Meta's template rules. Neither changes today's team or
limits; both need a human pressing send until volume proves otherwise.
