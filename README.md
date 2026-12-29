# Easywurld

Marketing site for Easywurld, a small digital studio in Lagos, Nigeria.
Vite + React 19 + TypeScript + Tailwind CSS 4, client-side routing with
`wouter`, deployed on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script                 | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Vite dev server                                      |
| `npm run build`        | Production build to `dist/public`                    |
| `npm run preview`      | Serve the production build locally                   |
| `npm run check`        | `tsc --noEmit`                                       |
| `npm test`             | Vitest (data + sitemap integrity)                    |
| `npm run sitemap`      | Regenerate `client/public/sitemap.xml` from the data |
| `npm run format`       | Prettier                                             |
| `npm run format:check` | Prettier, no writes (CI)                             |

## Where things live

```
client/
  index.html            shell: meta, JSON-LD, #prerender mount, font preloads
  public/
    fonts/              self-hosted Lora / Inter / JetBrains Mono (woff2)
    brand/  shots/  demo/  offers/  chat/
    robots.txt  sitemap.xml
  src/
    data/
      content.ts        ← every word on the site, and the crawler pre-render
      answers.ts        ← /answers: question-first copy + FAQPage schema
      leads.ts          ← every word shown in a lead form
      types.ts          Project / Category / Status
      index.ts          project collections + selectors
      clients.ts        real client work (empty until there is evidence)
      offers.ts         the nine ₦5,000 offers
      *.ts              one file per project category (49 projects)
    lib/leadStore.ts    remembers a visitor already gave details
    pages/              one component per route
    components/site/    Layout (header/footer/SEO/JSON-LD), LeadForm, LeadCapture,
                        HomeHero, ProjectCard, Artwork
    components/ErrorBoundary.tsx
    contexts/ThemeContext.tsx
api/lead.ts             every form on the site posts here
api/enquiry.ts          legacy brief endpoint (keep for old cached pages)
api/_lib/leads.ts       validation, honeypot, throttling, forwarding
scripts/build-sitemap.mjs
docs/                   leads setup, SEO/AEO checklist, video cadence
```

### Editing copy

**Change words in `client/src/data/content.ts`.** The pages read from it, and so
does the static crawler copy in `index.html` — a Vite plugin
(`easywurld-prerender` in `vite.config.ts`) injects `renderPrerender()` output
into `#prerender` at build and dev time. There is no second copy to keep in sync.

Projects and offers are data too: edit the arrays in `client/src/data/`.

## Adding a real client project

See **[docs/client-projects.md](docs/client-projects.md)**. Short version: add an
entry to `client/src/data/clients.ts` with `status: "Client Project"` and real
evidence (a screenshot or a live URL). Nothing there yet — every project on the
site is labelled concept or sample, and the footer says so.

## Honesty rules (do not break these)

The site's trust model is that **no client, result, testimonial or statistic is
claimed without evidence**. Concretely:

- Every project card carries a `Status` badge: `Client Project`, `Concept
Project` or `Sample Project`. Only 49 concept/sample builds exist.
- Case studies for concept/sample work carry a "we are not claiming any results"
  note, and the demo brands say on the page that they are not real.
- The footer and About page both state that no client results are claimed.
- Do not add a `Client Project` entry without a real screenshot or live URL and
  the client's agreement. `client/src/data/projects.test.ts` fails if a project
  is marked as client work while the site still claims otherwise.

## Where enquiries go

Every form asks for a **name, an email and (optionally) a WhatsApp number**.
Four places use it: the slide-in card (25s / 50% scroll / exit intent, never on a
page that already has a form), the contact brief, the free-review form and the
footer sign-up.

They all post to `/api/lead`, which validates the lead and forwards it to a
Google Apps Script web app. That script writes a row to the **Easywurld Leads**
sheet and emails `info@easywurld.com.ng` with the visitor as reply-to.

Setup and troubleshooting: **[docs/leads-sheet-webhook.md](docs/leads-sheet-webhook.md)**.
Without `LEADS_WEBHOOK_URL` set, forms still work — the endpoint just answers
`{ stored: false }` and the WhatsApp hand-off carries the message instead. The
slide-in card does not open until it is set.

Two rules the code enforces: consent is an explicit tick (no pre-ticked box),
and a lead with no readable email is rejected rather than half-stored.

## How the site talks about the work

The services page is read by people who are not going to read a services page.
The rule there, and on the homepage service rows, is mechanical:

- no sentence longer than 15 words,
- no word longer than 13 letters,
- none of the banned jargon (`strategy`, `solution`, `leverage`, `seamless`,
  `optimise`, `deliverable`, `funnel`, `journey`, `positioning`, …).

`client/src/data/services.test.ts` enforces all three and names the offending
string. If a sentence fails, rewrite the sentence — do not relax the limit. The
current copy averages about 12 words a sentence and reads at roughly a
10-year-old level, which is as plain as copy can get while still saying
"website", "Google" and "business".

The same seven names are used in four places on purpose — the page headings,
the homepage rows, `servicesJsonLd()` and the `OfferCatalog` in
`client/index.html` — so a person, Google and an AI assistant are told the same
thing. The list in the homepage hero is the one exception: it has a word or two
for each service ("Websites", "WhatsApp replies") and links to the same section.

## Selling and following up

**[docs/whatsapp-playbook.md](docs/whatsapp-playbook.md)** is the same job on
WhatsApp: the number to send from, the four messages, the 10–15-a-day limit that
keeps the number alive, and a Meta AI prompt with rules so the drafts do not come
back full of "I hope this finds you well".

**[docs/email-playbook.md](docs/email-playbook.md)** holds the two email
sequences and the rules behind them: the reply and two follow-ups for someone
who filled a form, and the two-email limit for a business found cold. It also
holds the Zoho volume limits, the tracker columns and the daily thirty minutes.
The consent on the forms covers the enquiry only — leads are not a newsletter
list.

## What goes out, and when

**[docs/content-calendar-2027-01.md](docs/content-calendar-2027-01.md)** is
January, dated: 21 posts, four week themes, eight diagnoses, and the exact copy
for each slot. It is built on the Brain's rule that a month's content comes from
that month's diagnoses, so every post has a real business behind it and a demo
to link — anonymised, never a claimed result. Four posts a week are mandatory
(Tue video, Wed answer, Thu carousel, Sat offer); Friday's second video is
optional on purpose. **[docs/video-consistency.md](docs/video-consistency.md)**
is the standing system it plugs into.

**[docs/marketing-structure-and-funnel.md](docs/marketing-structure-and-funnel.md)**
is the audit behind it: the five engines (found, feed, direct WhatsApp, direct
email, repeat), the funnel as it is actually coded — including the fact that
nothing between "post" and "paid" is measured — and what to build in what order.
**[docs/research/2027-01-positioning.md](docs/research/2027-01-positioning.md)** is what
the January posts now argue — *attention is cheap, being understood is not* — with every
number in **[docs/research/2027-01-evidence-register.md](docs/research/2027-01-evidence-register.md)**
sourced, dated, sampled and classified. US survey figures are labelled as US on screen and
in the caption; no Nigerian rate is quoted that we did not find a Nigerian source for.

Its §5 is the answer to posting five times a day: one new idea, four reformats,
three channels, 45 minutes. **[docs/january-2027-topics-5x.md](docs/january-2027-topics-5x.md)**
is the topic supply under that cadence: all 155 slots dated, tagged and sourced
from live research (28 Dec 2026) rather than from the internal pack, with the CSV
next to it for the scheduler.

**LinkedIn** is its own track, because the buyer behaves differently there:
**[docs/linkedin-funnel-2027.md](docs/linkedin-funnel-2027.md)** is the research
(film → profile → DM → free review → call, with citations), and
**[docs/linkedin-january-2027.md](docs/linkedin-january-2027.md)** is twelve
finished posts — professor beat scripts, captions, first comments and DM replies
— dated and ready to schedule.

## Being found

`/answers` is the answer-engine page: 14 real questions, each with a
self-contained short answer, plus `FAQPage` structured data generated from the
same data file. `llms.txt`, an expanded JSON-LD `@graph`, per-route canonicals
and breadcrumbs are in place. What only you can do — Search Console, sitemaps,
Google Business Profile, Zoho SPF/DKIM/DMARC — is listed in
**[docs/seo-aeo.md](docs/seo-aeo.md)**.

## Deployment

Production is Vercel, building from `main`:

Environment variables (see `.env.example`):

| Name                | Where  | What                                         |
| ------------------- | ------ | -------------------------------------------- |
| `VITE_SITE_URL`     | build  | public origin for canonicals/sitemap/JSON-LD |
| `VITE_ANALYTICS`    | build  | `false` drops Vercel Analytics               |
| `LEADS_WEBHOOK_URL` | server | Apps Script `/exec` URL for lead capture     |
| `LEADS_WEBHOOK_KEY` | server | must match `SCRIPT_KEY` in that script       |

- build command `npm run build`, output `dist/public`
- framework `vite`

Merging to `main` deploys to production. There is no preview gate, so review
before you merge.

### Custom domain

The site is served from `https://easywurld.com.ng`, and the public address is
`info@easywurld.com.ng` (Zoho Mail; `BRAND.email` in `content.ts` is the only
copy of it). Canonical, Open Graph,
`robots.txt`, `sitemap.xml` and every demo backlink use that origin. To move to
a different domain:

1. Add it in the Vercel dashboard.
2. Set `VITE_SITE_URL=https://your-domain` in the project environment.
3. Run `npm run sitemap` and commit the regenerated `sitemap.xml`.
4. Update the canonical URL and JSON-LD `url`/`logo`/`image` in
   `client/index.html`.

`SITE_URL` in `content.ts` is the single runtime source for the origin.

## Fonts

Self-hosted variable woff2 (latin + latin-ext) in `client/public/fonts`, declared
in `client/src/index.css`. `latin-ext` is included because it carries the naira
sign (U+20A6) used by the offers and prices. No third-party font request.

## Accessibility

Contrast pairs are checked against WCAG 2.2 AA; the WhatsApp button green was
darkened to `#177E43` so its white label reaches 4.5:1. Focus is always visible,
`prefers-reduced-motion` is honoured, and images carry explicit dimensions.
