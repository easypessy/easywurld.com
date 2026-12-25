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

## When Google describes you wrongly

On 16 December 2026 a search for `easywurld` showed:

- a **stale snippet** — the title and description from before the 16 December
  rewrite, because Google had not re-crawled yet;
- an **AI Overview** calling Easywurld a "Lagos-based digital marketing agency"
  that sells "practical business toolkits ... on Easywurld's Selar store".

Neither phrase comes from this website. The word "Selar" appears nowhere in the
repo, and the site now says "web design studio" in the page copy, the
`Organization` description and `llms.txt`. So the AI Overview was assembled
from **other** places that Google has crawled: the Selar listing, the Facebook
page category, an Instagram bio, and the old version of the site.

Two rules follow, and they are the whole fix:

1. **Google cannot quote a page it has not re-read.** Nothing you publish is
   visible until it is crawled. That is the Search Console step in section 1.
2. **An AI Overview summarises your whole footprint, not your homepage.** If the
   Selar listing and the Facebook page still say "digital marketing agency",
   that is what an assistant will repeat, however good the website is.

### Fix it in this order

**1. Ask Google to re-read the site (5 minutes).**

Search Console → **URL Inspection** → paste each of these → **Request indexing**:

- `https://easywurld.com.ng/`
- `https://easywurld.com.ng/services`
- `https://easywurld.com.ng/answers`
- `https://easywurld.com.ng/offers`

Then wait 3–7 days and search `site:easywurld.com.ng`. The new titles appear
when Google has re-crawled; there is no faster switch.

**2. Make the outward-facing profiles say the same sentence.** This is the part
that actually changes an AI Overview, because those pages are older and carry
more weight than a brand-new site.

Use one sentence everywhere, word for word:

> Easywurld builds websites for small businesses in Lagos. We help people find
> you on Google and write the words. We also set up simple systems so no message
> is lost.

| Where                     | What to change                                                                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Selar store               | Store/product title starts with "Easywurld — websites for small businesses". Describe the ₦5,000 files as do-it-yourself guides, not as the business. |
| Facebook Page             | Category → **Website designer**. About → the sentence above, first line.                                                                              |
| Instagram bio             | The sentence, shortened; link to `easywurld.com.ng/services`.                                                                                         |
| Google Business Profile   | Primary category **Website designer**. Add "Internet marketing service" only as a secondary category.                                                 |
| WhatsApp Business profile | About → the sentence. Business category → website designer.                                                                                           |

**3. Point people at the answer, not at the slogan.** When anyone asks what you
do — a customer, a directory, a journalist — send
`https://easywurld.com.ng/answers#is-easywurld-an-agency`. It says in one
paragraph that this is a studio, not an agency, and it is written to be quoted.

**4. Do not chase the AI Overview directly.** You cannot edit it. You edit the
sources it reads, and you wait. Expect days to weeks, not hours — and expect the
₦5,000 guides to keep appearing in it for a while, because a quotable price
travels further than a description of work.

## When people search “Easyworld” (the wrong spelling)

Many people hear the name as the English words “easy world” and search for
`easyworld`. There is no button that makes a site appear for a misspelling on
request, and nobody can promise it: “easy world” is also a common English
phrase other businesses use. What we can do is teach Google, clearly and in
one place, that the misspelling and the correct name are the same business.

Already in the code:

- `/answers#searched-easyworld` — a short quoted answer: “Easyworld”, without
  the u, is the common misspelling; if the result is `easywurld.com.ng`, it
  is this studio. It flows into the FAQPage markup and the crawler copy.
- The `Organization` schema in `client/index.html` lists `Easyworld` as an
  alternate name alongside the correct name.
- `llms.txt` states the spelling and the misspelling for AI assistants.

What helps from outside the site:

1. **Keep the name spelled Easywurld everywhere.** Profiles, directories and
   social pages should use the correct name. Do not rename a Google Business
   Profile to “Easyworld” to catch the misspelling — Google requires the real
   business name and can suspend a profile that keyword-stuffs it.
2. **Add the spelling sentence where there is room**, for example WhatsApp
   Business or a Facebook About section: “Easywurld is spelled with a u.
   Searches for Easyworld without the u mean us when the result is
   easywurld.com.ng.”
3. **After publishing, ask Google to re-read the pages.** Search Console →
   URL Inspection → `https://easywurld.com.ng/answers#searched-easyworld` and
   the homepage → Request indexing. Then search `easyworld` and
   `easyworld Lagos` in a private window after a few days. Movement takes
   days to weeks, and a generic phrase may still return other businesses.
4. **Typed addresses are a separate problem.** The fixes above help Google
   search. They do not help someone who types `easyworld.com.ng` into the
   address bar. Only owning that domain and redirecting it to the main site
   fixes that. Check the .com.ng price first; it is optional, and one domain
   is enough — do not buy a list of variants.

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
3. The Leads sheet starts filling from `pop-up` and `free review page`
   (months 1–3, once traffic exists).
4. ChatGPT/Perplexity mention Easywurld when you ask about web design in Lagos.
   Test it monthly by asking the same three questions and saving the answers.

Anyone promising faster than that is selling something. The honest levers are:
more real pages answering real questions, more real reviews, more real links
from businesses you actually work with.
