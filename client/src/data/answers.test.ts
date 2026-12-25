import { describe, expect, it } from "vitest";
import { ANSWERS, ANSWERS_PAGE, answersJsonLd } from "./answers";
import {
  normalisePhone,
  validateLead,
  type LeadInput,
} from "../../../api/_lib/leads";

const good: LeadInput = {
  name: "Chidera Okonkwo",
  email: "Chidera@Example.com ",
  whatsapp: "0803 000 0000",
  source: "pop-up",
  interest: "review",
  consent: true,
  elapsed: 12_000,
};

const answerJsonLdText = () => JSON.stringify(answersJsonLd().mainEntity);

describe("answers page", () => {
  it("has no duplicate anchors", () => {
    const slugs = ANSWERS.map(a => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every answer a standalone short answer", () => {
    for (const a of ANSWERS) {
      const words = a.short.trim().split(/\s+/).length;
      // Long enough to be a complete answer, short enough to be quoted whole.
      expect(words, `${a.slug} short answer length`).toBeGreaterThan(25);
      expect(words, `${a.slug} short answer length`).toBeLessThanOrEqual(80);
      expect(a.question.trim().endsWith("?"), `${a.slug} is a question`).toBe(
        true
      );
      expect(a.detail.length, a.slug).toBeGreaterThan(0);
    }
  });

  it("builds FAQPage schema from the same answers the page renders", () => {
    const data = answersJsonLd();
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(ANSWERS.length);
    for (const entity of data.mainEntity) {
      expect(entity.name.endsWith("?")).toBe(true);
      expect(entity.acceptedAnswer.text.length).toBeGreaterThan(80);
    }
  });

  it("catches the common misspelling people search for", () => {
    const answer = ANSWERS.find(a => a.slug === "searched-easyworld");
    expect(answer, "searched-easyworld answer exists").toBeDefined();
    expect(answer?.question).toContain("Easyworld");
    expect(answer?.short).toContain("Easywurld");
    expect(answer?.short).toContain("easywurld.com.ng");
    expect(answerJsonLdText()).toContain("Easyworld");
  });

  it("has a title and description that fit a search result", () => {
    expect(ANSWERS_PAGE.seo.title.length).toBeLessThan(70);
    expect(ANSWERS_PAGE.seo.description.length).toBeLessThan(170);
  });
});

describe("lead validation", () => {
  it("accepts a normal lead and normalises the email", () => {
    const result = validateLead(good);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.lead.name).toBe("Chidera Okonkwo");
      expect(result.lead.email).toBe("chidera@example.com");
      expect(result.lead.whatsappIntl).toBe("+2348030000000");
      expect(result.lead.consent).toBe(true);
    }
  });

  it("treats a filled honeypot as a bot, without an error status", () => {
    const result = validateLead({ ...good, company: "Acme" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.status).toBe(200);
  });

  it("treats an instant submit as a bot", () => {
    const result = validateLead({ ...good, elapsed: 120 });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.status).toBe(200);
  });

  it("requires a name and a real email", () => {
    expect(validateLead({ ...good, name: "A" }).ok).toBe(false);
    expect(validateLead({ ...good, email: "chidera@" }).ok).toBe(false);
    expect(validateLead({ ...good, email: "" }).ok).toBe(false);
  });

  it("rejects an unreadable WhatsApp number instead of storing it", () => {
    const result = validateLead({ ...good, whatsapp: "0803" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.status).toBe(422);
  });

  it("allows the WhatsApp number to be left out", () => {
    const result = validateLead({ ...good, whatsapp: "" });
    expect(result.ok).toBe(true);
  });

  it("only counts consent when it is an explicit true", () => {
    const yes = validateLead({ ...good, consent: "true" });
    const no = validateLead({ ...good, consent: "on" });
    expect(yes.ok && yes.lead.consent).toBe(true);
    expect(no.ok && no.lead.consent).toBe(false);
  });

  it("keeps the campaign context that tells us which page worked", () => {
    const result = validateLead({
      ...good,
      page: "/offers/clear-homepage-blueprint?utm_source=instagram",
      referrer: "https://instagram.com/",
      utm: { source: "instagram", medium: "social", campaign: "offers" },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.lead.utm.source).toBe("instagram");
      expect(result.lead.page).toContain("utm_source=instagram");
    }
  });

  it("caps oversized input instead of trusting it", () => {
    const result = validateLead({ ...good, message: "x".repeat(9000) });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.lead.message.length).toBeLessThanOrEqual(3000);
  });
});

describe("phone normalisation", () => {
  it("handles the three ways Nigerians write a number", () => {
    expect(normalisePhone("0803 069 0837")).toBe("+2348030690837");
    expect(normalisePhone("+234 803 069 0837")).toBe("+2348030690837");
    expect(normalisePhone("2348030690837")).toBe("+2348030690837");
  });

  it("refuses what it cannot read", () => {
    expect(normalisePhone("0803")).toBe("");
    expect(normalisePhone("not a number")).toBe("");
  });
});
