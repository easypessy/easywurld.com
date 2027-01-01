/**
 * The two always-on desks: how they chat, and what they cost.
 * WhatsApp: price answered plainly, human exit honoured, STOP obeyed.
 * Calls: three questions, price without derailing, voicemail at the exits.
 * Cost: first 1,000 WhatsApp replies free; pay-per-use after; tap-to-talk
 * beats per-turn gathers once calls are more than a trickle.
 */
import { describe, expect, it } from "vitest";
import {
  NGN_PER_USD,
  callStep,
  costEstimate,
  whatsappReply,
  wordCount,
} from "./salesTeam";

const wa = (t: string) => whatsappReply([{ role: "user", content: t }]);

describe("WhatsApp Desk", () => {
  it("answers price with the ₦5,000 rule and no other figure", () => {
    const r = wa("How much does a website cost?");
    expect(r.intent).toBe("price");
    for (const a of r.text.match(/₦\s*[\d,]+/g) ?? [])
      expect(a.replace(/[^\d]/g, "")).toBe("5000");
    expect(wordCount(r.text)).toBeLessThanOrEqual(110);
  });

  it("hands over to a human on request", () => {
    const r = wa("Can I talk to a person please?");
    expect(r.intent).toBe("human");
    expect(r.handoff).toBe(true);
  });

  it("obeys STOP instantly, with no pitch", () => {
    const r = wa("STOP");
    expect(r.intent).toBe("stop");
    expect(r.text).toContain("removed");
    expect(wordCount(r.text)).toBeLessThanOrEqual(30);
  });

  it("acknowledges urgency without losing the question", () => {
    const r = wa("I need a website this week");
    expect(r.intent).toBe("urgent");
    expect(r.text.toLowerCase()).toContain("soon");
  });

  it("matches a lost-chats problem to the Playbook, without page links", () => {
    const r = wa("My customers message me on WhatsApp and I lose chats");
    expect(r.matchedOffer?.slug).toBe("chat-to-customer-playbook");
    expect(r.text).not.toContain("/offers/");
  });
});

describe("Calls Desk", () => {
  it("walks business → need → timeline → number → close", () => {
    let turn = callStep(0, "I run a restaurant in Lekki", {});
    expect(turn.step).toBe(1);
    expect(turn.say).toContain("fix first");
    expect(turn.collected.business).toContain("restaurant");

    turn = callStep(
      turn.step,
      "People cannot see our menu or prices",
      turn.collected
    );
    expect(turn.step).toBe(2);
    expect(turn.say).toContain("When do you want it done");

    turn = callStep(turn.step, "this week", turn.collected);
    expect(turn.step).toBe(3);
    expect(turn.say).toContain("WhatsApp number");

    turn = callStep(turn.step, "0803 000 0000", turn.collected);
    expect(turn.done).toBe(true);
    expect(turn.collected.number).toContain("0803");
    expect(wordCount(turn.say)).toBeLessThanOrEqual(45);
  });

  it("answers price without advancing the script", () => {
    const turn = callStep(0, "How much does it cost?", {});
    expect(turn.intent).toBe("price");
    expect(turn.step).toBe(0);
    expect(turn.say).toContain("five thousand naira");
    expect(turn.say).toContain("What does your business do");
  });

  it("jumps to a callback when a human is asked for", () => {
    const turn = callStep(1, "Can I talk to a person?", { business: "Bakery" });
    expect(turn.done).toBe(true);
    expect(turn.intent).toBe("human");
    expect(turn.recordVoicemail).toBe(true); // no number captured yet
  });

  it("closes politely when the caller is not interested", () => {
    const turn = callStep(0, "Not interested, thank you", {});
    expect(turn.done).toBe(true);
    expect(turn.intent).toBe("not-interested");
  });

  it("repeats instead of guessing on unclear audio", () => {
    const turn = callStep(2, "", {});
    expect(turn.done).toBe(false);
    expect(turn.say).toContain("did not catch");
  });
});

describe("cost model", () => {
  it("keeps light WhatsApp use free inside Meta's 1,000", () => {
    const est = costEstimate({
      waChatsPerDay: 10,
      waRepliesPerChat: 3,
      callsPerDay: 0,
      callMinutes: 3,
      callMode: "browser",
    });
    expect(est.waRepliesPerMonth).toBe(900);
    const waLine = est.lines.find(l => l.label.includes("WhatsApp replies"));
    expect(waLine?.monthlyUSD).toBe(0);
  });

  it("charges only the replies past the free thousand", () => {
    const est = costEstimate({
      waChatsPerDay: 50,
      waRepliesPerChat: 4,
      callsPerDay: 0,
      callMinutes: 3,
      callMode: "browser",
    });
    expect(est.waRepliesPerMonth).toBe(6000);
    const waLine = est.lines.find(l => l.label.includes("WhatsApp replies"));
    expect(waLine?.monthlyUSD).toBeCloseTo(5000 * 0.012, 2);
  });

  it("tap-to-talk undercuts gather turns at volume, with no number rental", () => {
    const base = {
      waChatsPerDay: 0,
      waRepliesPerChat: 0,
      callsPerDay: 40,
      callMinutes: 3,
    };
    const browser = costEstimate({ ...base, callMode: "browser" });
    const intl = costEstimate({ ...base, callMode: "intl" });
    const stream = costEstimate({ ...base, callMode: "stream" });
    expect(browser.totalUSD).toBeLessThan(intl.totalUSD);
    expect(stream.totalUSD).toBeLessThan(intl.totalUSD);
    expect(browser.lines.some(l => l.label.includes("rental"))).toBe(true);
  });

  it("converts to naira at the planning rate", () => {
    const est = costEstimate({
      waChatsPerDay: 20,
      waRepliesPerChat: 4,
      callsPerDay: 10,
      callMinutes: 3,
      callMode: "browser",
    });
    expect(est.totalNGN).toBeCloseTo(est.totalUSD * NGN_PER_USD, 0);
    expect(est.totalUSD).toBeGreaterThan(0);
  });
});
