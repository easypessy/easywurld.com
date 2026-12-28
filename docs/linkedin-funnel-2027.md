# Easywurld on LinkedIn — the short-form funnel

**Version:** EW-LI-1227-A · **Written:** 28 December 2026 · **Owner:** Shocker
**Status:** RESEARCH + PROPOSAL — nothing here is approved or published
**Sources read for this:** this repo (`docs/marketing-structure-and-funnel.md`,
`docs/seo-aeo.md`, `lib/leads.ts`), your Drive (easywurld-brand-kit.md,
Professor-style-spec.md, START-HERE.md, AUDIT-and-improvement-plan.md,
january-2027-content-calendar.md), and six published 2026 LinkedIn sources cited
inline. Where a number is a published benchmark it is cited. Where a number is my
assumption for Easywurld it says **ASSUMPTION**.

---

## 1. Why LinkedIn is worth a channel at all

Facebook and Instagram are where a Lagos business owner scrolls. LinkedIn is
where the person who _signs the cheque_ sits: school owners, clinic managers,
logistics founders, agency principals, HR and ops leads, the diaspora client who
pays in dollars.

They behave differently in one way that matters: **they buy by conversation, not
by checkout.** Nobody impulse-buys a ₦400,000 website from a feed. They watch
something, check who you are, and then either message you or forget you. So the
funnel on LinkedIn is not "post → land → form". It is **post → profile → DM →
review → call**. Every design decision below follows from that.

---

## 2. What LinkedIn actually rewards in 2026

| Finding                                                                                                                                                                                                         | What we do about it                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Native upload beats a YouTube link; posts with external links see up to **30% less reach** [3](https://traxy.ai/blog/linkedin-video-strategy-b2b-lead-generation-2026)                                          | Upload the MP4 natively. **Never** put a link in the post body. Link goes in the first comment.                           |
| Feed video performs at **45–90 seconds**; short clips get ~1.4× the reach of long ones, and completion rate is the quality signal [4](https://www.pixel8production.com/blog/linkedin-video-strategy-b2b-brands) | Our professor films are already 40–70s. Keep them there. Do not post the 3-minute version to the feed.                    |
| **Captions are non-negotiable** — much of LinkedIn is watched on mute [1](https://linkedinsider.blog/linkedin-video-feed-2026)                                                                                  | Burned-in captions are already the professor grammar. Add LinkedIn's own SRT as well.                                     |
| **4:5 (1080×1350)** is the mobile-feed sweet spot — nearly full screen, post copy still visible [4](https://www.pixel8production.com/blog/linkedin-video-strategy-b2b-brands)                                   | Export a second variant from the same render: 1080×1920 for Reels/TikTok, 1080×1350 for LinkedIn. Same film, two crops.   |
| Talking-head and practitioner video beat polished brand production [1](https://linkedinsider.blog/linkedin-video-feed-2026)                                                                                     | The cartoon founder **is** the practitioner. This is an advantage, not a workaround — nobody else in Lagos looks like it. |
| The DM-to-content loop is the reliable B2B mechanic: a comment keyword triggers a DM that carries the lead magnet [2](https://writio.ai/blog/how-to-generate-b2b-leads-on-linkedin-2026-playbook)               | Every post asks for one word in the comments. The DM carries the free review.                                             |
| A cold DM answers at **2–4%**; a warm DM after real engagement answers at **18–25%** (published benchmark) [2](https://writio.ai/blog/how-to-generate-b2b-leads-on-linkedin-2026-playbook)                      | We do not cold-DM at scale. We DM the people who commented.                                                               |
| **3–4 videos a week** is the sustainable ceiling; consistency beats frequency [3](https://traxy.ai/blog/linkedin-video-strategy-b2b-lead-generation-2026)                                                       | Three posts a week, Tuesday–Thursday. Not five. LinkedIn is not the 5-a-day channel.                                      |

**One sentence:** LinkedIn wants short native video with captions that gets
watched to the end, and it converts through conversation, not clicks.

---

## 3. What the Drive locks — and what LinkedIn changes

`easywurld-brand-kit.md` §5 makes professor style mandatory for **every**
Easywurld video. LinkedIn does not change that. What changes is only the delivery
layer:

| Brand kit says                                                                                             | On LinkedIn                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1080×1920, dotted cream, top progress strip, host bottom-left, rust keywords, end card `/free-review` 2.5s | **Identical film.** Re-crop to 1080×1350 for the feed; keep the strip and the end card.                                                       |
| Pure English, money first, no promises, no client names, no invented results                               | **Identical.** LinkedIn is stricter than Instagram: a founder who overclaims is remembered for it.                                            |
| CTA doors: `/free-review` (default), `/handover`, `/offers`                                                | **Same doors, different entry.** On LinkedIn the door is spoken, not linked: "comment FIX". The URL lives in the first comment and in the DM. |

**The one conflict this resolves.** The audit flagged a CTA-grammar split —
professor end card uses a URL, the Video 01 spec says WhatsApp-first. LinkedIn
settles it without touching the films: **the on-screen end card stays
`easywurld.com.ng/free-review`; the post says "comment FIX"; the DM carries the
conversation.** One grammar, three surfaces, no contradiction.

---

## 4. The funnel

```mermaid
flowchart TD
    F[Professor film, 45–70s, native, captioned] --> P[Profile visit]
    F --> K[Comment: one keyword]
    P --> FOL[Follow]
    K --> D1[DM within 24h: the asset, no pitch]
    P --> D2[Inbound DM: 'how much?']
    D1 --> R[Free review: voice note + 3 written points]
    D2 --> R
    R --> C[15-minute call]
    C --> Q[Written quote]
    Q --> J[Paid: project or ₦5,000 pack]
    J --> PR[Proof asset: permission, measured or none claimed]
    PR -.-> F
```

| Stage        | What happens                                                                           | Who does it                                          | Time           |
| ------------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------- | -------------- |
| **Film**     | One idea, one fault, one fix, 45–70s                                                   | recorded in the monthly batch                        | —              |
| **Comment**  | They type one word: `FIX`                                                              | automated reply is optional; a human reply is better | same day       |
| **DM**       | You send the thing they asked for. No pitch, no price, no call request in message one. | you                                                  | within 24h     |
| **Exchange** | 2–3 real messages before any commercial context                                        | you                                                  | 2–5 days       |
| **Review**   | Voice note + three written points, sent even if they never buy                         | you                                                  | within a day   |
| **Call**     | 15 minutes, one next step                                                              | you                                                  | week 2         |
| **Quote**    | In writing, after the call, never before                                               | you                                                  | 48h            |
| **Proof**    | Only what was measured. Until then: "sample build, no result claimed."                 | you                                                  | after delivery |

**Rules that keep the DM from becoming spam:**

1. Never DM someone who has not engaged. Not "just 20 a day" — not at all.
2. Message one carries **the asset they asked for**, nothing else.
3. Two commercial-free exchanges before you mention a call.
4. One follow-up, then stop and note it. Same rule as the email playbook.
5. No price in the DM. Price is quoted after the call, in writing. The only
   published price is ₦5,000 for the nine packs.

---

## 5. The funnel maths, LinkedIn only

Every rate below is **ASSUMPTION** except the warm-DM benchmark, which is cited.
Replace them with measured figures after four weeks — the model is live in the
sheet (`LinkedIn Jan 2027` tab).

| Line                             | Figure                | Note                                                               |
| -------------------------------- | --------------------- | ------------------------------------------------------------------ |
| Posts per month (3/week)         | 12                    | Tue video · Wed text/document · Thu video                          |
| Views per post                   | 400                   | **ASSUMPTION** — a new account with no network can start far lower |
| Viewed → profile visit           | 10% → 40              | published target band is "10%+ of viewers" [3]                     |
| Profile visit → DM or comment    | 15% → 6 conversations | **ASSUMPTION**                                                     |
| Conversations → free review sent | 60% → 4               | **ASSUMPTION**                                                     |
| Reviews → call                   | 50% → 2               | **ASSUMPTION**                                                     |
| Calls → quote                    | 67% → 1.3             | **ASSUMPTION**                                                     |
| Quotes → paid                    | 33% → ~0.4 jobs/month | **ASSUMPTION**                                                     |

**Read the last line honestly.** Twelve posts a month, from a standing start, on
one channel, does not produce a project a month. It produces **two calls and four
reviews** — which is exactly the input the funnel model says is the true
bottleneck. LinkedIn's job in January is to generate **conversations and proof
material**, not revenue. Anyone promising otherwise is selling a course.

The numbers move fast only if two things are true: the films are good, and you
DM the commenters the same day. Comments decay within 48 hours.

---

## 6. What to post — the four buckets

| Bucket        | Share | What it is                                                                                     | Why it works on LinkedIn                                             |
| ------------- | ----- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Teardown**  | 50%   | One real, anonymous, fixable fault + the fix                                                   | Specificity. This is what buyers screenshot and send to a colleague. |
| **Authority** | 25%   | An opinion you would defend: "your Instagram is rented", "a quote with no follow-up is a hope" | Contrarian but evidenced posts travel furthest [2]                   |
| **Founder**   | 15%   | What you refuse to promise, what you got wrong, how the studio actually works                  | The personal bucket is where video earns trust fastest [1]           |
| **Offer**     | 10%   | The ₦5,000 packs, plainly described, with who it is _not_ for                                  | Rare enough to be credible. Never more than one a fortnight.         |

**Never on LinkedIn:** "excited to announce", engagement bait, follower-count
posts, a screenshot of someone else's dashboard, a client name without written
permission, or a promise of rankings, income or results.

---

## 7. The week, and where it sits with the other channels

| Day           | Channel work                                                                               | Time   |
| ------------- | ------------------------------------------------------------------------------------------ | ------ |
| Mon           | write the week's two LinkedIn captions (already drafted — `docs/linkedin-january-2027.md`) | 20 min |
| **Tue 08:15** | **Film** posted natively, 4:5, captions, keyword CTA                                       | 10 min |
| Tue 12:00     | reply to every comment                                                                     | 15 min |
| **Wed 12:00** | Text or document post                                                                      | 10 min |
| **Thu 08:15** | **Film** #2                                                                                | 10 min |
| Thu 12:00     | send the DMs from Tuesday's comments                                                       | 20 min |
| Fri           | log profile views, comments, DMs, reviews, calls                                           | 10 min |

LinkedIn is **on top of** the 5-a-day Facebook/Instagram calendar, not instead of
it. It costs roughly **an hour and a half a week** because the films already
exist — only the caption, the crop and the DM are new.

**Do not** post the same caption to LinkedIn that you post to Facebook. The
grammar differs: Facebook is a shop front, LinkedIn is a room with people in it.

---

## 8. Metrics — and the two that actually decide the month

| Metric                            | Why                                                | January target (**ASSUMPTION**) |
| --------------------------------- | -------------------------------------------------- | ------------------------------- |
| Profile views from ICP-fit people | The only honest sign the films are reaching buyers | 60/week                         |
| Comments per film                 | Conversation-starting ability                      | 5+                              |
| DMs started from content          | The funnel's front door                            | 6/month                         |
| Free reviews sent                 | **The deciding metric** — this is what converts    | 4/month                         |
| Calls booked                      | Second deciding metric                             | 2/month                         |
| Quotes issued                     | Output, not input                                  | 1–2                             |

Impressions and likes go in the log and are not discussed. A post with 900 views
and no DMs is a worse post than one with 120 views and three conversations.

---

## 9. Conflicts and limits, written down rather than hidden

1. **Cadence conflict is unresolved.** The Drive calendar is 5 posts a day
   (155/month) on Facebook/Instagram; the Routing Index argues 12 a day on own
   pages. LinkedIn's 3 a week is a separate channel and does not settle that —
   you still have to rule on it (`AUDIT-and-improvement-plan.md` §4.4).
2. **No proof assets exist yet.** Nothing on LinkedIn may imply a result. Every
   build shown is labelled sample. This is why the teardown bucket is 50%: it is
   the only credible proof we can manufacture honestly.
3. **The audience may be thinner than assumed.** If Lagos SMB owners are not
   active on LinkedIn, three weeks of data will show it and we move the hour to
   WhatsApp outreach instead. That is a cheap experiment, not a commitment.
4. **Voice still unpicked.** `easywurld-brand-kit.md` §4 says voice-01 is locked;
   the audit says voice-03 was an auto-default and the owner never auditioned.
   Every film posted on LinkedIn before that is settled carries the risk of being
   re-rendered.
5. **Comment-keyword automation.** Third-party tools that auto-DM commenters
   exist. My recommendation is a human reply and a human DM for the first month:
   at six DMs a month, automation buys nothing and risks the account.
