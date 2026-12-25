/**
 * The plain-English rule, enforced.
 *
 * The services page exists for one reader: someone who is not going to read a
 * services page. The owner's brief was "not too much grammar, something a five
 * year old can read and understand", so the limit is mechanical rather than a
 * matter of taste:
 *
 *   - no sentence longer than 15 words,
 *   - no jargon from BANNED, anywhere,
 *   - answers on one screen, not three.
 *
 * If a future edit breaks one of these, this test fails and names the string.
 * Rewrite the sentence instead of relaxing the rule.
 */
import { describe, expect, it } from "vitest";
import { CATEGORIES } from "./types";
import {
  DESCRIPTION,
  HOME_HERO,
  HOME_SERVICES,
  SERVICES_PAGE,
  servicesFaqJsonLd,
  servicesJsonLd,
  svcSlug,
} from "./content";

const MAX_SENTENCE_WORDS = 15;
const MAX_WORD_LENGTH = 13;

/** Words that mean nothing to a stranger, or mean three things at once. */
const BANNED = [
  "strategy",
  "strategic",
  "solution",
  "solutions",
  "leverage",
  "synergy",
  "holistic",
  "seamless",
  "bespoke",
  "innovative",
  "optimisation",
  "optimization",
  "optimise",
  "optimize",
  "deliverable",
  "deliverables",
  "ecosystem",
  "funnel",
  "journey",
  "positioning",
  "scalable",
  "empower",
  "robust",
  "stakeholder",
  "stakeholders",
  "paradigm",
  "methodology",
  "ideation",
  "curation",
  "best-in-class",
  "cutting-edge",
  "state-of-the-art",
  "artificial intelligence",
];

type Snippet = { where: string; text: string };

const snippets = (): Snippet[] => {
  const out: Snippet[] = [];
  const add = (where: string, text: string | undefined) => {
    if (text && text.trim()) out.push({ where, text: text.trim() });
  };

  add("DESCRIPTION", DESCRIPTION);
  add("HOME_HERO.lead", HOME_HERO.lead);
  HOME_HERO.does.forEach((d, i) => add(`HOME_HERO.does[${i}]`, d.name));
  HOME_SERVICES.items.forEach((s, i) => {
    add(`HOME_SERVICES[${i}].title`, s.title);
    add(`HOME_SERVICES[${i}].body`, s.body);
  });

  const p = SERVICES_PAGE;
  add("seo.description", p.seo.description);
  add("lead", p.lead);
  add("inShort.line", p.inShort.line);
  p.inShort.items.forEach((s, i) => {
    add(`inShort[${i}].title`, s.title);
    add(`inShort[${i}].body`, s.body);
  });

  for (const c of CATEGORIES) {
    const d = p.detail[c];
    add(`${c}.plainName`, d.plainName);
    add(`${c}.oneLine`, d.oneLine);
    add(`${c}.blurb`, d.blurb);
    d.goodIf.forEach((g, i) => add(`${c}.goodIf[${i}]`, g));
    d.youGet.forEach((y, i) => add(`${c}.youGet[${i}]`, y));
    add(`${c}.deliver`, d.deliver);
  }

  p.faq.items.forEach((f, i) => {
    add(`faq[${i}].q`, f.q);
    add(`faq[${i}].a`, f.a);
  });
  p.pricing.paragraphs.forEach((t, i) => add(`pricing[${i}]`, t));

  return out;
};

const sentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

const words = (text: string) => text.split(/\s+/).filter(Boolean);

describe("services copy is readable out loud", () => {
  const all = snippets();

  it("has copy to check", () => {
    expect(all.length).toBeGreaterThan(40);
  });

  it(`keeps every sentence under ${MAX_SENTENCE_WORDS} words`, () => {
    const tooLong = all.flatMap(({ where, text }) =>
      sentences(text)
        .map(s => ({ where, s, n: words(s).length }))
        .filter(x => x.n > MAX_SENTENCE_WORDS)
    );
    expect(
      tooLong.map(x => `${x.where}: ${x.n} words — "${x.s}"`),
      "split these sentences"
    ).toEqual([]);
  });

  it(`uses no word longer than ${MAX_WORD_LENGTH} letters`, () => {
    const long = all.flatMap(({ where, text }) =>
      words(text)
        .map(w => w.replace(/[^a-zA-Z-]/g, ""))
        .filter(w => w.length > MAX_WORD_LENGTH)
        .map(w => `${where}: ${w}`)
    );
    expect(long, "swap for a shorter word").toEqual([]);
  });

  it("uses none of the banned jargon", () => {
    const hits = all.flatMap(({ where, text }) =>
      BANNED.filter(w =>
        new RegExp(`(^|[^a-z])${w}([^a-z]|$)`, "i").test(text)
      ).map(w => `${where}: "${w}"`)
    );
    expect(hits, "say it in plain words").toEqual([]);
  });
});

describe("services content structure", () => {
  it("gives every service a reason to choose it and a concrete result", () => {
    for (const c of CATEGORIES) {
      const d = SERVICES_PAGE.detail[c];
      expect(d.plainName.trim(), c).not.toBe("");
      expect(d.oneLine.trim(), c).not.toBe("");
      expect(d.goodIf.length, c).toBeGreaterThanOrEqual(2);
      expect(d.youGet.length, c).toBeGreaterThanOrEqual(3);
      expect(d.items.length, c).toBeGreaterThanOrEqual(6);
    }
  });

  it("answers the obvious questions in a couple of sentences", () => {
    expect(SERVICES_PAGE.faq.items.length).toBeGreaterThanOrEqual(5);
    for (const f of SERVICES_PAGE.faq.items) {
      expect(f.q.endsWith("?"), f.q).toBe(true);
      expect(words(f.a).length, f.q).toBeLessThanOrEqual(40);
    }
  });

  it("states what is sold in the inShort block", () => {
    expect(SERVICES_PAGE.inShort.items.length).toBeGreaterThanOrEqual(3);
    const line = SERVICES_PAGE.inShort.line.toLowerCase();
    for (const claim of ["website", "google", "words", "systems"]) {
      expect(
        line,
        `"${claim}" should appear in the one-line summary`
      ).toContain(claim);
    }
  });
});

describe("services structured data", () => {
  const ld = servicesJsonLd() as {
    itemListElement: {
      position: number;
      item: {
        name: string;
        description: string;
        url: string;
        provider: unknown;
      };
    }[];
  };

  it("lists every service once, with the words the page uses", () => {
    expect(ld.itemListElement).toHaveLength(CATEGORIES.length);
    const urls = ld.itemListElement.map(e => e.item.url);
    expect(new Set(urls).size).toBe(urls.length);
    ld.itemListElement.forEach((e, i) => {
      const c = CATEGORIES[i];
      expect(e.position).toBe(i + 1);
      expect(e.item.name).toBe(SERVICES_PAGE.detail[c].plainName);
      expect(e.item.description).toBe(SERVICES_PAGE.detail[c].oneLine);
      expect(e.item.url).toBe(
        `https://easywurld.com.ng/services#${svcSlug(c)}`
      );
      expect(e.item.provider).toBeTruthy();
    });
  });

  it("mirrors the visible FAQ exactly, so the markup cannot lie", () => {
    const faq = servicesFaqJsonLd() as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faq.mainEntity).toHaveLength(SERVICES_PAGE.faq.items.length);
    faq.mainEntity.forEach((q, i) => {
      expect(q.name).toBe(SERVICES_PAGE.faq.items[i].q);
      expect(q.acceptedAnswer.text).toBe(SERVICES_PAGE.faq.items[i].a);
    });
  });

  it("makes anchors that survive a URL", () => {
    const slugs = CATEGORIES.map(svcSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});
