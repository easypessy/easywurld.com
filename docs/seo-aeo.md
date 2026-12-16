# Being found: what the site does, and what only you can do

Two jobs, often confused:

- **SEO** — show up in Google when someone in Lagos searches for what you sell.
- **AEO** (answer engine optimisation) — be the page an AI assistant quotes
  when someone asks ChatGPT, Perplexity, Gemini or a Google AI answer the same
  question.

They use the same raw material: specific, factual, plainly written pages. The
site now has that. The list below separates what is already in the code from
what needs your hands on a dashboard.

---

## Already done, in the repo

| Thing                                                                                                                                                                  | Where                                              | Why it matters                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| One `@graph` of structured data — Organization, LocalBusiness, ProfessionalService, WebSite, WebPage — with email, phone, hours, area served and the service catalogue | `client/index.html`                                | Google reads this for the knowledge panel; assistants read it to answer "who is Easywurld and what do they do". |
| `FAQPage` schema on `/answers`, generated from the same array the page renders                                                                                         | `client/src/data/answers.ts`, `pages/Answers.tsx`  | This is the schema that produces expandable answers and feeds AI answers.                                       |
| `BreadcrumbList` on every inner page                                                                                                                                   | `Layout.breadcrumbs()`                             | Shows the page's place in the site in results.                                                                  |
| A question-first answers page, 14 questions, a self-contained short answer first                                                                                       | `/answers`                                         | The shape an answer engine can quote without distorting it.                                                     |
| Crawler copy for scriptless bots, now including the answers                                                                                                            | `renderPrerender()` in `content.ts` → `#prerender` | The old block had only the homepage; a crawler that never runs JavaScript now still sees the real answers.      |
| `llms.txt` — a plain-text summary written for AI crawlers                                                                                                              | `client/public/llms.txt`                           | Emerging convention (like robots.txt for models). Cheap, cannot hurt.                                           |
| Explicit allow for GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended                                                                 | `client/public/robots.txt`                         | Several bots follow their own allowlists; being explicit removes doubt.                                         |
| Canonicals, per-route titles/descriptions, `og:image` with alt, Twitter card + site                                                                                    | `Seo` component in `Layout.tsx`                    | Stops duplicate-URL dilution; correct previews when shared.                                                     |
| `max-image-preview:large`, `max-snippet:-1`                                                                                                                            | `client/index.html`                                | Lets Google show full snippets and big images.                                                                  |
| Sitemap with `/answers` and `/privacy`, generated from data                                                                                                            | `scripts/build-sitemap.mjs`                        | One less thing to forget when a page is added.                                                                  |
| Mobile-first, self-hosted fonts, explicit image dimensions, no render-blocking third party                                                                             | whole repo                                         | Core Web Vitals, which is a ranking input.                                                                      |

### Deliberately not done

- **No keyword stuffing, no fake reviews, no invented statistics, no ranking
  promises.** The site's whole trust model is that claims have evidence
  (README → "Honesty rules"). A page that lies to be quoted is a liability.
- **No blog.** Fourteen real answers beat forty thin posts. Add posts only when
  there is something true and specific to say.

---

## Your checklist (things I cannot do from a repo)

Do these in order. Total time: about an hour, then twenty minutes a month.

### 1. Google Search Console — the single highest-value step

1. <https://search.google.com/search-console> → **Add property** → **Domain** →
   `easywurld.com.ng`.
2. It gives you a TXT record. Add it in the Zoho/domain DNS panel (or wherever
   the domain's DNS lives), then verify.
3. **Sitemaps → Add a new sitemap** → `sitemap.xml` → Submit.
4. **URL Inspection** → paste `https://easywurld.com.ng/answers` → **Request
   indexing**. Repeat for `/`, `/services`, `/offers`, `/free-review`,
   `/contact`.

Then leave it alone for a week and look at **Performance → Queries**. That list
is the actual list of words Google thinks you answer. It will be more useful
than any keyword tool, and it is free.

### 2. Bing Webmaster Tools

<https://www.bing.com/webmasters> — import straight from Search Console. Bing
also feeds ChatGPT's search results, so this is an AEO step, not just an SEO one.

### 3. Google Business Profile

<https://business.google.com> — this is what people see _before_ the website on
a phone. Complete it: exact business name, category, hours, service area,
photos. Then ask five happy customers for reviews, honestly, with no incentive.
It pairs with `/offers/lagos-local-visibility-starter`.

### 4. Check the technical basics once

- `https://easywurld.com.ng/robots.txt` → should list the AI bots and the sitemap.
- `https://easywurld.com.ng/sitemap.xml` → should open as XML, with today's dates.
- `https://easywurld.com.ng/llms.txt` → should open as plain text.
- Paste the homepage into <https://validator.schema.org> → zero errors.
- Paste the homepage into <https://pagespeed.web.dev> on **mobile** → the number
  that matters is LCP. If it drifts above 2.5s, look at images first.

### 5. Email authentication (Zoho)

You said the mailbox already works. What decides whether your enquiry
notifications land in someone's inbox rather than spam is three DNS records:
**SPF**, **DKIM** and **DMARC**. In Zoho Mail → **Admin → Email
Authentication**, follow their setup for each. It is copy-paste DNS, and it is
the difference between "we never saw your email" and a working business.

---

## The monthly twenty minutes

1. Search Console → **Performance** → note any query on page 2 (positions 11–20).
2. Pick one. Add or sharpen the answer to it on `/answers` — or, if the honest
   answer is long, offer a call instead of writing a thin post.
3. Request indexing for that page.
4. Look at the **Leads** sheet: `Where from` tells you which pages actually
   convince people. Write more like those.

## How to tell it is working

In order, and slowly:

1. Search Console starts showing impressions for words you did not target
   (weeks 2–6).
2. Those words drift from page 3 to page 2 to page 1 (months 2–4).
3. The Leads sheet starts filling from `exit card` and `free review page`
   (months 1–3, once traffic exists).
4. ChatGPT/Perplexity mention Easywurld when you ask about web design in Lagos.
   Test it monthly by asking the same three questions and saving the answers.

Anyone promising faster than that is selling something. The honest levers are:
more real pages answering real questions, more real reviews, more real links
from businesses you actually work with.
