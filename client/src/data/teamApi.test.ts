/**
 * The contract for /api/chat and /api/team — the same honesty rules as
 * /api/lead (see leadApi.test.ts): say plainly whether a model is connected,
 * answer in rules mode without one, refuse to draft without a true
 * observation, stop at the caps, and never quote a price that is not ₦5,000.
 */
import { afterEach, describe, expect, it } from "vitest";
import chatHandler from "../../../api/chat";
import teamHandler from "../../../api/team";

type Body = Record<string, unknown>;

/** Each call is another visitor: one address may only send so many in ten minutes. */
let visitor = 0;

const call = async (
  handler: typeof chatHandler,
  method: string,
  body: Body = {},
  headers: Record<string, string> = {}
) => {
  let payload: Body = {};
  let code = 200;
  const res = {
    status(c: number) {
      code = c;
      return this;
    },
    setHeader() {},
    json(b: Body) {
      payload = b;
    },
    end() {},
  };
  await handler(
    {
      method,
      body,
      headers: { "x-forwarded-for": `10.1.0.${++visitor}`, ...headers },
    } as never,
    res as never
  );
  return { code, payload };
};

afterEach(() => {
  delete process.env.MODEL_API_KEY;
  delete process.env.MODEL_BASE_URL;
  delete process.env.MODEL_NAME;
  delete process.env.TEAM_SECRET;
});

describe("/api/chat (Receptionist)", () => {
  it("health check says rules mode when no model key is set", async () => {
    const { code, payload } = await call(chatHandler, "GET");
    expect(code).toBe(200);
    expect(payload.configured).toBe(false);
    expect(payload.agents).toContain("receptionist");
  });

  it("answers a price question with only the ₦5,000 figure", async () => {
    const { code, payload } = await call(chatHandler, "POST", {
      messages: [{ role: "user", content: "How much does a website cost?" }],
    });
    expect(code).toBe(200);
    expect(payload.mode).toBe("rules");
    const reply = String(payload.reply ?? "");
    expect(reply).toContain("₦5,000");
    for (const a of reply.match(/₦\s*[\d,]+/g) ?? [])
      expect(a.replace(/[^\d]/g, "")).toBe("5000");
  });

  it("matches a problem to its offer", async () => {
    const { payload } = await call(chatHandler, "POST", {
      messages: [
        {
          role: "user",
          content: "People message me on WhatsApp and I lose chats.",
        },
      ],
    });
    const offer = payload.offer as { slug?: string } | null;
    expect(offer?.slug).toBe("chat-to-customer-playbook");
    expect(String(payload.reply)).toContain("Chat-to-Customer Playbook");
  });

  it("rejects an empty message", async () => {
    const { code } = await call(chatHandler, "POST", { messages: [] });
    expect(code).toBe(422);
  });
});

describe("/api/team (internal agents)", () => {
  it("health check reports rules mode, limits and no secret", async () => {
    const { code, payload } = await call(teamHandler, "GET");
    expect(code).toBe(200);
    expect(payload.configured).toBe(false);
    expect(payload.secretProtected).toBe(false);
    expect((payload.limits as { whatsappPerDay: number }).whatsappPerDay).toBe(
      15
    );
  });

  it("qualifier scores a hot lead and drafts the warm reply", async () => {
    const { code, payload } = await call(teamHandler, "POST", {
      agent: "qualifier",
      input: {
        lead: {
          name: "Adaeze Bello",
          business: "Bello Skincare",
          email: "adaeze@example.com",
          whatsapp: "08030000000",
          link: "https://example.com",
          need: "My homepage is unclear and visitors leave without asking the price.",
          timeline: "this week",
        },
      },
    });
    expect(code).toBe(200);
    expect(payload.mode).toBe("rules");
    const data = payload.data as {
      tier?: string;
      score?: number;
      whatsappDraft?: string;
    };
    expect(data.tier).toBe("Hot");
    expect(data.score).toBeGreaterThanOrEqual(70);
    expect(data.whatsappDraft).toContain("Thanks Adaeze");
  });

  it("writer refuses cold outreach with no observed fact", async () => {
    const { payload } = await call(teamHandler, "POST", {
      agent: "writer",
      input: {
        channel: "whatsapp",
        business: "Bello Skincare",
        contact: "Adaeze",
        observed: "",
      },
    });
    const data = payload.data as { ok?: boolean };
    expect(data.ok).toBe(false);
    expect(String(payload.text)).toContain("one true thing");
  });

  it("writer drafts inside the WhatsApp word limit", async () => {
    const { payload } = await call(teamHandler, "POST", {
      agent: "writer",
      input: {
        channel: "whatsapp",
        senderName: "Chidera",
        contact: "Adaeze",
        business: "Bello Skincare",
        siteOrPage: "their Instagram page",
        observed: "There are no prices on any item.",
      },
    });
    const data = payload.data as { ok?: boolean; words?: number };
    expect(data.ok).toBe(true);
    expect(data.words).toBeLessThanOrEqual(70);
  });

  it("followup stops at the cap", async () => {
    const { payload } = await call(teamHandler, "POST", {
      agent: "followup",
      input: { kind: "warm-day3", contact: "Adaeze", sent: 2 },
    });
    const data = payload.data as { ok?: boolean };
    expect(data.ok).toBe(false);
  });

  it("rejects an unknown agent", async () => {
    const { code } = await call(teamHandler, "POST", {
      agent: "closer99",
      input: {},
    });
    expect(code).toBe(422);
  });

  it("requires the team secret when one is set", async () => {
    process.env.TEAM_SECRET = "test-secret-value";
    const denied = await call(teamHandler, "POST", {
      agent: "scout",
      input: { trade: "restaurant", area: "Lekki" },
    });
    expect(denied.code).toBe(401);

    const allowed = await call(
      teamHandler,
      "POST",
      { agent: "scout", input: { trade: "restaurant", area: "Lekki" } },
      { "x-team-secret": "test-secret-value" }
    );
    expect(allowed.code).toBe(200);
    expect(String(allowed.payload.text)).toContain("restaurant");
  });
});
