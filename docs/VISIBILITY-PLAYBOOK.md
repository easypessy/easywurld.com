# Easywurld — Visibility Playbook

Everything you need to get Easywurld found: business email, Google Business
Profile, Search Console, Bing, and the directories that actually move the needle
for a Lagos studio.

Work top to bottom. Steps 1–3 unlock each other, so don't skip around.

Business details used throughout — keep these **identical everywhere**, character
for character. Inconsistent name / phone / address across the web is the single
most common reason a small business fails to rank locally.

| Field | Value |
|---|---|
| Business name | `Easywurld` |
| Website | `https://easywurld.com.ng` |
| Phone | `+234 905 069 0837` |
| Email | `hello@easywurld.com.ng` (after step 1) |
| City / region | `Lagos, Lagos State, Nigeria` |
| Hours | `Mon–Sat, 09:00–18:00` |
| Category | `Website designer` (primary) |

> The site currently has **no email address anywhere** — every call to action goes
> to WhatsApp. That's why step 1 comes first: Google Business Profile wants a
> reachable contact, and every directory below asks for one.

---

## 1. Email on your own domain — Zoho Mail Forever Free

Free plan: **1 domain, up to 5 users, 5 GB each**, web and mobile apps. No card.

One caveat that will waste an hour if you don't expect it: the free plan is
**only available in select data centres**. If the sign-up flow offers you only a
paid plan or a trial, the free plan isn't available for your region — stop and
tell me rather than paying.

### 1a. Sign up and verify

1. Go to `zoho.com/mail`, scroll **below** the paid plans to **Forever Free Plan**
   → **Sign Up Now**.
2. Choose **"Sign up with a domain you already own"**, enter `easywurld.com.ng`.
3. Verify your mobile number with the OTP.
4. Zoho shows a **TXT** record to prove you own the domain. **Copy it from your
   own console** — the ending tells you your data centre (`.zoho.com` vs
   `.zoho.in`), and every record below depends on it.

### 1b. Add the DNS records in Vercel

Your nameservers are already `ns1.vercel-dns.com` / `ns2.vercel-dns.com`, so all
records go in **Vercel → your project → Settings → Domains → easywurld.com.ng →
DNS Records**. Do **not** add them at the registrar.

The values below assume the **US data centre** (`.zoho.com`). If your console says
`.zoho.in`, swap every `.com` for `.in` — mixing them is the #1 Zoho breakage.

| Type | Name | Value | Priority |
|---|---|---|---|
| TXT | `@` | `zoho-verification=zbXXXXXXXX.zmverify.zoho.com` | — |
| MX | `@` | `mx.zoho.com` | 10 |
| MX | `@` | `mx2.zoho.com` | 20 |
| MX | `@` | `mx3.zoho.com` | 50 |
| TXT | `@` | `v=spf1 include:zohomail.com ~all` | — |
| TXT | `zmail._domainkey` | `v=DKIM1; k=rsa; p=<long key from Zoho>` | — |

Rules that matter:

- **Delete any existing MX records first.** A leftover MX with priority `0` or `5`
  will silently steal your mail.
- **Only one SPF record per domain.** If you ever send from another service,
  merge into one line instead of adding a second `v=spf1`.
- **Copy the DKIM key with Zoho's copy button.** It's ~230 characters; one missing
  character breaks the signature.
- TTL as low as allowed, so changes land fast.

### 1c. Create the mailboxes

In Zoho Admin → **Users → Create mail account**, create:

- `hello@easywurld.com.ng` — the public address. Put this on the site, Google
  Business Profile, and every directory.
- `israel@easywurld.com.ng` — your personal sending address.

Then add a **group / alias** `outreach@easywurld.com.ng` that delivers to
`israel@`, and **send cold outreach only from `outreach@`**. If cold email ever
gets marked as spam, it damages the reputation of that address, not `hello@`.
Keep `hello@` clean for real enquiries.

### 1d. Verify

Back in Zoho → **Domains → Email Configuration**, click **Verify** on MX, SPF and
DKIM. All three must show green. DNS can take **12–24 hours**, so don't panic at
the one-hour mark.

Then send a test from Gmail to `hello@` and reply. Check the reply lands in the
inbox, not spam.

### 1e. Calendar without paying Google

You don't need Google Workspace. Use your existing free Google account
(`israelabu17@gmail.com`) for Calendar and booking links — it costs nothing and
works fine for a one-person studio. Two things to get right:

- If you add an event to Google Calendar, set **"from"** to your Gmail address.
  You can add `hello@easywurld.com.ng` as a **"Send mail as"** address in Gmail
  later if you want invites to come from the domain — that needs SMTP details
  from Zoho (Admin → Mail Accounts → SMTP).
- Whichever booking link you share (Cal.com free, or Google Calendar appointment
  schedules), put the **same link** on the site, Google Business Profile and your
  outreach templates. One link, everywhere.

---

## 2. Google Business Profile — your biggest "rank first" win

This puts Easywurld in the **Map Pack**, the block of three map results that sits
above normal search results. For "web design Lagos" style queries it is the
fastest route to being seen, faster than any on-page SEO.

### 2a. Before you start — the decision that gets most people rejected

Are you a **storefront** (clients visit you) or a **service-area business**
(you go to them, or work online)?

- Web design is normally **service-area**. If clients don't come to your address,
  **do not publish a street address.** Google's guidelines require you to hide it.
- You still need a real base address for verification, but it stays hidden.
- Use **up to 20 service areas** by city — e.g. `Lagos`, `Lekki`, `Ikeja`, `Yaba`,
  `Victoria Island`, `Ikoyi`, `Surulere`. **A radius around your base is not
  allowed**; use named areas.
- Service areas should stay within roughly **2 hours' drive** of your base.
- **P.O. boxes, virtual offices and remote mailboxes are not eligible.**
- **Online-only businesses with no in-person service are not eligible for a
  profile at all.** If that's genuinely Easywurld, this step is closed to you and
  you'd focus on steps 3–5 instead.

### 2b. Sign in with the right account

Use the Google account you want to **own** the profile long-term — your existing
Gmail is fine. Don't create it under a personal account you might lose. You can
add a manager later; you cannot easily change the owner.

### 2c. Create it

1. Go to `business.google.com` → **Add your business**.
2. **Name:** `Easywurld` — exactly this. No keywords, no "Lagos", no "Web Design".
   Adding keywords to the name is against Google's rules and a common suspension
   reason. "Easywurld Web Design Lagos" will get you suspended.
3. **Category:** primary `Website designer`. Add secondary categories only if they
   truly describe you: `Marketing agency`, `Graphic designer`, `Internet marketing
   service`. The primary category carries the most ranking weight.
4. **Location:** add your real base address, then **hide it** if service-area.
   Add your service areas.
5. **Phone:** `+234 905 069 0837` — must match the site exactly.
6. **Website:** `https://easywurld.com.ng` — use the `https` version, not `www`.
7. **Hours:** `Mon–Sat, 09:00–18:00`. Verification video calls only happen inside
   your listed hours, so set these correctly before you try anything else.

### 2d. Verification — plan the video before you press record

Google chooses the methods automatically based on business type, region and hours,
and **you cannot pick a different one**. If video is offered, use it — it's the
most likely to succeed on the first attempt.

Hard rules:

- **One continuous, unedited recording**, no cuts or pauses.
- **At least 30 seconds** — most successful ones run 1–2 minutes.
- Recorded **live, on a phone, uploaded through your Business Profile**. A video
  recorded earlier and uploaded later is rejected.
- No bank/tax/ID numbers, no private information, no other people's faces.

What to film, in one take, for a service-area business:

1. **Where you are** — street signs, building numbers, landmarks, neighbouring
   shops near your base. Don't open on an empty room or a closed garage.
2. **Proof the business exists** — your workspace, laptop, design work on screen,
   business cards, branded items. Show things that fit a web designer.
3. **Proof you manage it** — you working on the site, plus a business document
   with the profile name on it: a **utility bill, invoice or business permit**.
   Show the header and name; keep account and tax numbers out of frame.

Review takes **up to 5 business days**. If it's rejected you'll see **"Review
issues"** listing what was missing — record a new video containing everything from
the first attempt *plus* the missing item.

Don't edit the name, address or category while verification is running.

### 2e. Fill the profile out completely

An empty profile ranks worse than a complete one. After verification:

- **Description** (750 chars, no keyword stuffing):

  > Easywurld is a small digital studio in Lagos. We build websites, write the
  > words and set up simple systems for small businesses. Clear sites that load
  > fast, show up in search and turn visitors into messages. We work with
  > businesses across Lagos on strategy, web design, landing pages, business
  > systems, social media and copywriting. You talk to the person doing the work
  > from the first call to handover.

- **Services** — add each one with its own short description: Digital marketing
  strategy, Web design, Landing pages, Business systems, Social media management,
  Copywriting & business content, Reports & presentations.
- **Photos** — at least 10, refreshed regularly. Use real screenshots of your 49
  concept builds (they're already in `client/public/shots/`), plus a logo and a
  cover. Profiles with photos get significantly more clicks.
- **Opening date / attributes** — set what applies.
- **Products** — optional; can list a fixed-price review if you offer one.

### 2f. The thing that actually moves rankings: reviews

Google weighs **review count, rating, freshness and owner replies** heavily in
local ranking. This is where a new profile can beat an established one.

- Ask every past contact, even unpaid ones, for a review — send the direct review
  link from your profile.
- **Reply to every review**, positive or negative, within a few days.
- Aim for a steady trickle rather than a burst — 10 reviews in one week looks
  manufactured.
- Never buy reviews or review-gate. It's the fastest way to a suspension.

### 2g. Post weekly

Business Profile posts ("Updates") expire and are a visible freshness signal. One
short post a week is enough — you already have a content engine for this. Reuse a
project from `/projects` as a post.

---

## 3. Google Search Console

1. `search.google.com/search-console` → **Add property**.
2. Choose **Domain** (not URL prefix) and enter `easywurld.com.ng`.
3. It gives you a **TXT record**. Because your nameservers are Vercel's, add it in
   **Vercel DNS** — this is stronger than the HTML-tag method because it survives
   every code rewrite and covers `www` and all subdomains automatically.
4. Wait for DNS, then click **Verify**.
5. **Sitemaps → Add sitemap** → enter `sitemap.xml`. It resolves to
   `https://easywurld.com.ng/sitemap.xml`, which currently lists all **65 URLs**.
6. **URL Inspection** → paste `https://easywurld.com.ng/` → **Request indexing**.

Expect a few days before data appears. Don't resubmit repeatedly.

---

## 4. Bing Webmaster Tools

Often skipped, and worth 20 minutes: Bing powers Bing search *and* DuckDuckGo.

1. `bing.com/webmasters` → sign in with the same Google account (it supports
   Google sign-in).
2. **Import from Google Search Console** — fastest path, inherits verification.
3. Confirm the sitemap came across; if not, add
   `https://easywurld.com.ng/sitemap.xml`.

---

## 5. Other visibility platforms — in priority order

Do these in order and stop when you get bored. The top three matter far more than
the rest.

| Priority | Platform | Why | Note |
|---|---|---|---|
| 1 | **Google Business Profile** | Map Pack, instant local visibility | Step 2 above |
| 2 | **Google Search Console** | See what you actually rank for | Step 3 |
| 3 | **Bing Webmaster** | Free reach, imports from GSC | Step 4 |
| 4 | **WhatsApp Business** | Your main channel — needs a proper profile | Business name, category, `easywurld.com.ng`, catalogue, greeting message, away message |
| 5 | **LinkedIn company page** | Where B2B Lagos buyers check you exist | Link it from the site footer |
| 6 | **Instagram / Facebook page** | You already run a Facebook scheduler — `tools/fb-scheduler` | Put the same URL in both profiles |
| 7 | **Local directories** | Cheap citations that reinforce NAP | Nigeria: VConnect, BusinessList.com.ng, Finelib. Google Maps consistency matters more |
| 8 | **Meta Business Suite** | Domain verification for the Pixel | Domain verification so the pixel's events are attributed to you |

### NAP consistency rule

**N**ame, **A**ddress, **P**hone must be **byte-identical** everywhere. Pick one
format and never vary it:

```
Easywurld
+234 905 069 0837
hello@easywurld.com.ng
Lagos, Lagos State, Nigeria
https://easywurld.com.ng
```

`0905 069 0837` and `+2349050690837` and `+234 905 069 0837` are three different
strings to a crawler. Yes, really. Use the international spaced form.

---

## What to do on the site afterwards

Once `hello@` exists, it should appear where people look for it:

- [ ] Footer, near the WhatsApp link
- [ ] `/contact` page
- [ ] JSON-LD in `client/index.html` — add `"email": "hello@easywurld.com.ng"`
- [ ] `robots.txt`-adjacent files: nothing needed
- [ ] Every directory listing above

The site currently has **zero** `mailto:` links, so this is a real content change,
not a config tweak. Ask me and I'll wire it in — it's a small commit.

---

## Order of operations, one line each

1. Zoho free sign-up → TXT verify → MX + SPF + DKIM in Vercel DNS → create
   `hello@`, `israel@`, `outreach@` alias → verify all green.
2. Google Business Profile → decide service-area vs storefront → create → video
   verify → complete profile → ask for reviews.
3. Search Console → domain property via TXT → submit sitemap → request indexing.
4. Bing → import from Search Console.
5. WhatsApp Business + LinkedIn + Instagram → same NAP block everywhere.
