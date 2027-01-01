/**
 * The sales team's rules, pinned down. These are the behaviours the console,
 * the chat and the APIs all share: match the right ₦5,000 offer, score a
 * lead the same way every time, refuse to draft without a true observation,
 * stop at the follow-up cap, and never quote a price that is not ₦5,000.
 */
import { describe, expect, it } from "vitest";
import {
  buildColdEmail,
  buildFollowUp,
  buildWhatsAppCold,
  dailyPlan,
  guardText,
  matchOffer,
  receptionistReply,
  scoreLead,
  scoutPlan,
  wordCount,
} from "./salesTeam";

const amounts = (t: string) => t.match(/₦\s*[\d,]+/g) ?? [];

describe("matchOffer", () => {
  it("matches a WhatsApp-replies problem to the Chat-to-Customer Playbook", () => {
    const m = matchOffer(
      "People message me on WhatsApp and enquiries pile up, then go cold."
    );
    expect(m?.slug).toBe("chat-to-customer-playbook");
    expect(m?.price).toBe(5000);
    expect(m?.url).toBe("/offers/chat-to-customer-playbook");
  });

  it("matches a Google problem to Local Visibility", () => {
    const m = matchOffer("Customers cannot find me on Google Maps in Lekki.");
    expect(m?.slug).toBe("lagos-local-visibility-starter");
  });

  it("returns null when nothing matches", () => {
    expect(matchOffer("hello there")).toBeNull();
  });
});

describe("scoreLead", () => {
  it("scores a complete, urgent lead as Hot", () => {
    const q = scoreLead({
      name: "Adaeze Bello",
      business: "Bello Skincare",
      email: "adaeze@example.com",
      whatsapp: "08030000000",
      link: "https://instagram.com/belloskincare",
      need: "My homepage is unclear and visitors leave without asking the price.",
      timeline: "this week",
    });
    expect(q.score).toBeGreaterThanOrEqual(70);
    expect(q.tier).toBe("Hot");
    expect(q.action).toContain("within the hour");
    expect(q.matchedOffer?.slug).toBe("clear-homepage-blueprint");
  });

  it("asks first when almost nothing was given, instead of guessing", () => {
    const q = scoreLead({ name: "Adaeze" });
    expect(q.tier).toBe("Ask first");
    expect(q.nextQuestions.length).toBeGreaterThan(0);
    expect(q.missing).toContain("a WhatsApp number");
  });
});

describe("writer drafts", () => {
  it("refuses a cold WhatsApp with no observed fact", () => {
    const d = buildWhatsAppCold({
      business: "Bello Skincare",
      observed: "   ",
    });
    expect(d.ok).toBe(false);
    expect(d.missing?.join(" ")).toContain("observed");
  });

  it("drafts a cold WhatsApp under 70 words with the stop line", () => {
    const d = buildWhatsAppCold({
      senderName: "Chidera",
      contact: "Adaeze",
      business: "Bello Skincare",
      siteOrPage: "their Instagram page",
      observed: "There are no prices on any item.",
    });
    expect(d.ok).toBe(true);
    expect(d.words).toBeLessThanOrEqual(70);
    expect(d.text).toContain("Adaeze");
    expect(d.text).toContain('"stop"');
    expect(d.text).toContain("no prices on any item");
  });

  it("drafts a cold email under 120 words with a subject and way out", () => {
    const d = buildColdEmail({
      contact: "Adaeze",
      business: "Bello Skincare",
      observed: "The menu takes about nine seconds to appear on a phone.",
      verb: "buy",
    });
    expect(d.ok).toBe(true);
    expect(d.subject).toBe("Bello Skincare on a phone");
    expect(d.words).toBeLessThanOrEqual(120);
    expect(d.text).toContain('reply "stop"');
  });
});

describe("follow-up caps", () => {
  it("stops at two warm follow-ups", () => {
    const d = buildFollowUp({ kind: "warm-day3", contact: "Adaeze", sent: 2 });
    expect(d.ok).toBe(false);
    expect(d.note).toContain("Limit reached");
  });

  it("allows the day-10 close as the last warm message", () => {
    const d = buildFollowUp({ kind: "warm-day10", contact: "Adaeze", sent: 1 });
    expect(d.ok).toBe(true);
    expect(d.text).toContain("Should I close this");
  });

  it("stops cold email after two", () => {
    const d = buildFollowUp({
      kind: "cold-day4",
      contact: "Adaeze",
      business: "Bello",
      sent: 2,
    });
    expect(d.ok).toBe(false);
  });
});

describe("guardrails", () => {
  it("strips padded openers and promised results", () => {
    const out = guardText(
      "I hope this finds you well. We guarantee you more customers and traffic. Plain sentence here."
    );
    expect(out.toLowerCase()).not.toContain("i hope this");
    expect(out.toLowerCase()).not.toContain("guarantee you more");
    expect(out).toContain("Plain sentence here.");
  });

  it("receptionist never quotes a price that is not ₦5,000", () => {
    for (const q of [
      "How much does a website cost?",
      "What are your prices?",
      "Do you have offers for WhatsApp replies?",
      "How much is the Chat-to-Customer Playbook?",
    ]) {
      const reply = receptionistReply([{ role: "user", content: q }]);
      for (const a of amounts(reply))
        expect(a.replace(/[^\d]/g, "")).toBe("5000");
      expect(wordCount(reply)).toBeLessThanOrEqual(90);
    }
  });

  it("receptionist keeps the banned public words out", () => {
    const reply = receptionistReply([
      {
        role: "user",
        content: "Can you set up automation for my WhatsApp replies?",
      },
    ]);
    expect(reply.toLowerCase()).not.toContain("automation");
  });

  it("receptionist qualifies instead of pitching blind", () => {
    const reply = receptionistReply([{ role: "user", content: "Hello" }]);
    expect(reply.toLowerCase()).toContain("what your business does");
  });
});

describe("scout and manager", () => {
  it("scout builds Maps searches for one trade and area", () => {
    const p = scoutPlan("restaurant", "Lekki");
    expect(p.mapsUrl).toContain("restaurant+in+Lekki");
    expect(p.checklist.length).toBeGreaterThanOrEqual(4);
    expect(p.disqualify.join(" ")).toContain("leave them alone");
  });

  it("manager puts replies first and stays in thirty minutes", () => {
    const steps = dailyPlan({
      repliesWaiting: 3,
      followUpsDue: 2,
      reviewsToSend: 1,
      whatsappSentToday: 5,
      emailSentToday: 10,
    });
    expect(steps[0].title).toContain("Replies first");
    expect(steps.reduce((n, s) => n + s.minutes, 0)).toBeLessThanOrEqual(30);
    expect(steps.at(-1)?.body).toContain("5/15");
  });
});
