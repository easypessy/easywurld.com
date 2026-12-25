/**
 * Server-render smoke tests.
 *
 * There is no browser in CI, so this renders the pages that carry the forms and
 * the structured data to a string. It catches the failures that matter most:
 * a page that throws, a form that loses a field, an email address that stops
 * appearing, and the JSON-LD blocks that search engines read.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { Route, Router, type RouterProps } from "wouter";
import { describe, expect, it } from "vitest";
import Layout from "@/components/site/Layout";
import About from "./About";
import Answers from "./Answers";
import Contact from "./Contact";
import FreeReview from "./FreeReview";
import Home from "./Home";
import OfferDetail from "./OfferDetail";
import Offers from "./Offers";
import Privacy from "./Privacy";
import Services from "./Services";

/* wouter's memory-location hook relies on useSyncExternalStore, which has no
   server snapshot. A plain hook is all the router needs here: the path is
   fixed, and nothing in these pages navigates during a render. */
/** React escapes quotes in text; compare against decoded text. */
const decode = (html: string) =>
  html
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const render = (path: string, page: React.ReactNode) => {
  const hook: RouterProps["hook"] = () => [path, () => {}];
  return renderToString(
    <Router hook={hook}>
      <Layout>{page}</Layout>
    </Router>
  );
};

describe("pages render", () => {
  it("opens the homepage with a headline, what we do, and one button", async () => {
    const { BRAND, HOME_HERO, svcSlug } = await import("@/data/content");
    const { CATEGORIES } = await import("@/data/types");
    const html = decode(render("/", <Home />));
    const start = html.indexOf('class="home-hero"');
    const hero = html.slice(start, html.indexOf("</section>", start));
    const text = hero.replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
    expect(text).toContain(HOME_HERO.title);
    expect(text).toContain(HOME_HERO.lead);

    // Visitors kept asking what Easywurld does. The headline is a promise, so
    // the first screen also names every service, and each name leads to it.
    expect(HOME_HERO.does.map(d => d.category).sort()).toEqual(
      [...CATEGORIES].sort()
    );
    for (const { name, category } of HOME_HERO.does) {
      expect(hero).toContain(
        `href="/services#${svcSlug(category)}">${name}</a>`
      );
    }

    // It also says one business can buy everything, so the number must be true.
    expect(HOME_HERO.lead).toContain("all seven");
    expect(CATEGORIES).toHaveLength(7);

    expect(hero.match(/class="btn/g)).toHaveLength(1);
    expect(hero).toContain(`href="${BRAND.whatsapp}"`);
  });

  it("renders the answers page with every question", async () => {
    const { ANSWERS } = await import("@/data/answers");
    const html = decode(render("/answers", <Answers />));
    for (const a of ANSWERS) {
      expect(html).toContain(a.question);
      expect(html).toContain(a.short);
    }
    expect(html).toContain('id="website-cost-lagos"');
  });

  it("renders every service in plain words, with its own anchor", async () => {
    const { SERVICES_PAGE, svcSlug } = await import("@/data/content");
    const { CATEGORIES } = await import("@/data/types");
    const html = decode(render("/services", <Services />));

    // The three-second summary has to be on the page, not only in a variable.
    expect(html).toContain(SERVICES_PAGE.inShort.line);
    expect(html).toContain("What you get");

    for (const c of CATEGORIES) {
      const d = SERVICES_PAGE.detail[c];
      expect(html, c).toContain(d.plainName);
      expect(html, c).toContain(d.oneLine);
      expect(html, c).toContain(`id="${svcSlug(c)}"`);
      for (const g of d.goodIf) expect(html, c).toContain(g);
    }

    for (const f of SERVICES_PAGE.faq.items) expect(html).toContain(f.q);
  });

  it("links every pack to the service that does the same job", async () => {
    const { svcSlug } = await import("@/data/content");
    const { OFFERS } = await import("@/data/offers");
    for (const o of OFFERS) {
      const html = render(
        `/offers/${o.slug}`,
        <Route path="/offers/:slug" component={OfferDetail} />
      );
      expect(html, o.slug).toContain(
        `href="/services#${svcSlug(o.related.service)}"`
      );
    }
  });

  /* The owner's rule: ₦5,000 is the only price we show. For anything else,
     people tell us the job first, so not even a range belongs on the site. */
  it("shows no price except ₦5,000", async () => {
    const { OFFERS } = await import("@/data/offers");
    const otherPrices = (text: string) =>
      (
        text.match(/₦\s?\d[\d,.]*[\dkm]|\b(hundred thousand|millions?)\b/gi) ??
        []
      ).filter(price => price !== "₦5,000");

    const pages: [string, React.ReactNode][] = [
      ["/", <Home />],
      ["/services", <Services />],
      ["/offers", <Offers />],
      ["/answers", <Answers />],
      ["/about", <About />],
      ["/contact", <Contact />],
      ["/free-review", <FreeReview />],
      ...OFFERS.map((o): [string, React.ReactNode] => [
        `/offers/${o.slug}`,
        <Route path="/offers/:slug" component={OfferDetail} />,
      ]),
    ];
    for (const [url, page] of pages) {
      const text = decode(render(url, page))
        // Prices drawn inside a sample project belong to the sample.
        .replace(/<svg[\s\S]*?<\/svg>/g, " ")
        .replace(/<[^>]+>/g, " ");
      expect(otherPrices(text), url).toEqual([]);
    }

    const client = path.resolve(import.meta.dirname, "..", "..");
    for (const file of [
      "index.html",
      "public/llms.txt",
      "public/chat/easywurld-chat.js",
    ]) {
      const text = readFileSync(path.join(client, file), "utf8");
      expect(otherPrices(text), file).toEqual([]);
      expect(text, file).not.toContain("priceRange");
    }
  });

  it("renders the contact page with name, email and WhatsApp fields", () => {
    const html = render("/contact", <Contact />);
    expect(html).toContain('name="name"');
    expect(html).toContain('name="email"');
    expect(html).toContain('name="whatsapp"');
    expect(html).toContain('name="consent"');
    expect(html).toContain("info@easywurld.com.ng");
  });

  it("renders the free-review form that feeds the sheet", () => {
    const html = render("/free-review", <FreeReview />);
    expect(html).toContain('name="link"');
    expect(html).toContain('name="email"');
    expect(html).toContain("Send my link");
  });

  it("renders the privacy page, including the address to write to", () => {
    const html = render("/privacy", <Privacy />);
    expect(html).toContain("info@easywurld.com.ng");
    expect(html).toContain("Nigeria Data Protection Act");
  });

  it("puts the email address in the footer of every page", () => {
    const html = render("/", <div />);
    expect(html).toContain("mailto:info@easywurld.com.ng");
    expect(html).toContain("Privacy &amp; data");
    // The footer sign-up is the newsletter waiting list.
    expect(html).toContain("One short email a month");
  });

  it("keeps the lead card out of the server render", () => {
    // It is client-only on purpose: no card in the HTML, no layout shift, and
    // nothing rendered for a visitor who has already given details.
    expect(render("/", <div />)).not.toContain("lead-card");
  });
});
