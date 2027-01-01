# Calls Desk + WhatsApp Desk: always-on, pay-per-use

Two more agents on the same brain as the [sales team](ai-sales-team.md),
for the two places Nigerian clients actually reach you:

- **WhatsApp Desk** (`/api/whatsapp`) — answers every inbound WhatsApp chat,
  day and night: price questions, qualifying, the free-check offer, a human
  exit on request, STOP honoured instantly.
- **Calls Desk** (`/api/voice`) — answers calls in a calm spoken voice:
  greeting, three short questions, the price rule, a WhatsApp number
  captured, then a matched offer or the free check — or a voicemail, so no
  caller is ever lost.

Try both before connecting any number: the console at `/sales-team` has a
**WhatsApp Desk** tab (chat with it like a client) and a **Calls Desk** tab
(run a demo call and read the transcript). The simulators run the _same_
engine the live endpoints use — what you rehearse is what clients get.

## "Without limit" — what that honestly means

There is no truly unlimited free tier anywhere, and this design doesn't
pretend otherwise. What you get instead:

- **No cap on answering.** Every inbound chat and call is answered, 24
  hours a day. There is no seat limit, no message bundle to exhaust, and
  the brain itself runs on your existing Vercel serverless functions
  (rules mode: ₦0; model overflow: fractions of a cent per chat).
- **Pay-per-use, pennies at a time.** Meta charges per _delivered_ WhatsApp
  reply (customers' messages are never charged); Twilio charges per call
  minute. Cost only exists when a customer actually talks to you.
- **The one fixed cost** is a phone number (~$1.15/month) — and tap-to-talk
  (below) needs none at all.
- **Outbound stays capped, on purpose.** Cold first-touch WhatsApp stays
  ≤15 new numbers/day and cold email ≤25/day from a human using the Writer.
  That cap is what keeps the number and the domain alive; it limits
  _starting_ conversations, never _answering_ them.

## What it costs (published list rates, Jan 2027 planning)

Rates: Meta's WhatsApp rate card effective 1 Oct 2026 and Twilio's voice
price page. Nigeria falls in Meta's regional WhatsApp pricing, so the
calculator uses a **$0.012 per delivered service reply** planning rate —
confirm the exact naira figure on Meta's rate card before budgeting.
The console's calculator (WhatsApp/Calls tabs) redoes this math live for
your numbers.

**WhatsApp Desk** — Meta gives each business number **1,000 free service
replies every month**; after that, the recipient country's service rate
(same as its utility rate) applies per delivered reply:

| Inbound chats | Replies/chat | Replies/mo | Paid replies         | ≈ Meta fees |
| ------------- | ------------ | ---------- | -------------------- | ----------- |
| 10/day        | 3            | 900        | 0 (inside free tier) | **$0**      |
| 20/day        | 4            | 2,400      | 1,400                | **≈ $17**   |
| 50/day        | 4            | 6,000      | 5,000                | **≈ $60**   |
| 100/day       | 5            | 15,000     | 14,000               | **≈ $168**  |

**Calls Desk** — Twilio list: international answering number **$1.15/mo**,
inbound **$0.0085/min**; tap-to-talk (browser/app leg) **$0.004/min both
ways**; speech-to-text either **$0.02 per spoken turn** (gather) or
**≈$0.0043/min** (streaming). At 3 minutes per call:

| Calls/day | Tap-to-talk | Intl number + gathers | Intl number + streaming |
| --------- | ----------- | --------------------- | ----------------------- |
| 5         | ≈ $2        | ≈ $17                 | ≈ $7                    |
| 20        | ≈ $7        | ≈ $64                 | ≈ $24                   |
| 50        | ≈ $18       | ≈ $159                | ≈ $59                   |

(Twilio has no Nigerian voice numbers, and calling _out_ to Nigerian
mobiles is ~$0.23/min — which is why the Desk answers inbound and
tap-to-talk instead of dialling cold. A local Nigerian SIP provider is the
phase-2 answer if outbound calling ever matters.)

**Recommendation for Easywurld:** WhatsApp Desk on the official Cloud API
plus a **"Call Easywurld" tap-to-talk button** (site + WhatsApp profile)
running the same Calls Desk script over the caller's data. Realistic early
running cost: **$0–25/month**, scaling only with real conversations.

## How they chat with clients

**WhatsApp Desk** — short plain replies, one question at a time:

1. Greeting → “What does your business do, and what are you trying to fix?”
2. Price → the ₦5,000 offers named plainly; service work “depends on the
   job” and gets priced after scope is known. Never an invented figure.
3. The problem gets matched to exactly one offer (lost WhatsApp chats →
   Chat-to-Customer Playbook; “can't find me on Google” → Local Visibility…).
4. “Human” / “call me” → a person takes over and the Desk says so.
5. “STOP” → removed, no argument, no more messages. Ever.

**Calls Desk** — spoken turns under ~40 words, three questions only:

1. “Hello, thank you for calling Easywurld. What does your business do?”
2. “What are you trying to fix first?”
3. “When do you want it done by?” (“this week” is noted — urgency speeds up
   the human reply afterwards.)
4. Price asked mid-call → answered in spoken words (“five thousand naira…”)
   and the script resumes the same question. No derail, no hard sell.
5. “What WhatsApp number should we reach you on?” → close with the matched
   offer or the free 3-point check, confirmed.

Exits that always work: _human_ → callback today (number captured, else
voicemail); _not interested_ → polite goodbye; _silence/unclear_ → one
repeat, then voicemail. Every call ends logged (transcript + facts) to the
sheet webhook as kind `call`, with the Qualifier's score and next action.

Voice notes: rules mode speaks plain English sentences (Twilio `<Say>`).
With `MODEL_API_KEY` set, a checked model may phrase turns — same brief,
same 40-word cap, prices as words, no links read aloud. Simple Pidgin is
fine in WhatsApp replies when the client writes it; keep it respectful.

## Connecting the real numbers (one-time setup)

Both endpoints answer in **dry-run/simulator mode until credentials exist**
— like `/api/lead`, `GET` on each says plainly what's missing. Nothing
breaks meanwhile; the website chat keeps working throughout.

### WhatsApp Desk (Meta Cloud API, ~20 minutes)

1. developers.facebook.com → create an app → add **WhatsApp** product.
2. Add a phone number for the platform. **Warning:** it cannot stay
   registered on the WhatsApp/WhatsApp Business _app_ — if `0905 069 0837`
   is live there, either deregister it there or use a second number for the
   platform first and move later. Test numbers are free while you set up.
3. Set the webhook URL to `https://easywurld.com.ng/api/whatsapp` with a
   verify token you invent; subscribe to `messages`.
4. Vercel env (project `easypessy-website-builder-portfolio`):
   `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_ACCESS_TOKEN`,
   `WHATSAPP_PHONE_ID`. Redeploy, then message the number from a phone —
   the Desk should answer within seconds.
5. Add a payment method to the Meta messaging account before the 1,000 free
   replies run out, or replies silently stop being delivered after them.

### Calls Desk (Twilio, ~15 minutes)

1. twilio.com → buy an international (e.g. US local) number with Voice, or
   skip the number until tap-to-talk proves itself.
2. Point the number's **voice webhook** at
   `https://easywurld.com.ng/api/voice` (POST). Speech gathering and
   voicemail transcription happen on Twilio; turns run the shared script.
3. Vercel env: `TWILIO_AUTH_TOKEN` (request signatures are then enforced),
   plus the existing `MODEL_API_KEY` if you want spoken polish.
4. Tap-to-talk: link the site's call buttons to Twilio Client / a
   `<Connect><Client>` app with the same `/api/voice` actions — phase-2
   polish once the number path is proven.

### Sheet logging for calls

The voice endpoint forwards each finished call to `LEADS_WEBHOOK_URL` as
`kind: "call"`. The existing Apps Script writes form leads to the **Leads**
tab; add the same append for `kind == "call"` into a **Calls** tab (date,
from-number, business, need, timeline, transcript, duration) — the payload
fields are listed in `forwardCallLog` (`api/_lib/channels.ts`). Until then,
calls still answer and the transcript is returned by the endpoint; nothing
is silently lost from the caller's side.

## Limits that stay, and why

- Cold outbound caps (playbook): untouched. The Desks _answer_; humans
  _start_ cold conversations, ≤15 WhatsApp / ≤25 email a day.
- 24-hour window: free-form WhatsApp replies only inside Meta's window
  from the customer's last message. Outside it, only pre-approved templates
  may be sent — the Desk never works around that.
- One WhatsApp Desk per number; the first 1,000 free replies are per
  number, per month, reset monthly, no rollover.
- Memory across messages (remembering a whole conversation thread) is the
  phase-2 Supabase step noted in `ai-sales-team.md`; v1 answers each inbound
  message from its own content plus the sheet/email hand-off.

## Troubleshooting

| Symptom                             | Check                                                                                                           |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `/api/whatsapp` GET says dry-run    | Token/phone-id env missing or redeploy skipped — env only reaches a deployment when built                       |
| Meta verification fails             | `hub.verify_token` must equal `WHATSAPP_VERIFY_TOKEN` exactly; URL must be the production `/api/whatsapp`       |
| Replies stop after ~1,000           | Free tier used up and no payment method on the Meta messaging account                                           |
| Call answers but says nothing       | Twilio voice webhook must be POST to `/api/voice`; check the number's Voice settings point there                |
| 403 on calls                        | Twilio signature mismatch — `TWILIO_AUTH_TOKEN` wrong, or a proxy rewriting the URL. Health check still answers |
| Console simulators differ from live | They share `salesTeam.ts`; live adds only delivery (Meta/Twilio) and optional model phrasing                    |
