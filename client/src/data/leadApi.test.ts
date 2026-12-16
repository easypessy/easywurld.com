/**
 * The contract the site relies on: the endpoint must be honest about whether a
 * lead was actually stored. Anyone debugging "the sheet is empty" starts at
 * GET /api/lead, so that answer has to be trustworthy.
 */
import { afterEach, describe, expect, it } from "vitest";
import handler from "../../../api/lead";

type Body = Record<string, unknown>;

const call = async (method: string, body: Body = {}) => {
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
    { method, body, headers: {}, socket: {} } as never,
    res as never
  );
  return { code, payload };
};

const valid: Body = {
  name: "Chidera Okonkwo",
  email: "chidera@example.com",
  whatsapp: "08030000000",
  source: "test",
  interest: "project",
  consent: true,
  elapsed: 15_000,
};

afterEach(() => {
  delete process.env.LEADS_WEBHOOK_URL;
  delete process.env.ENQUIRY_WEBHOOK_URL;
});

describe("GET /api/lead", () => {
  it("says it is not connected when no webhook is configured", async () => {
    const { code, payload } = await call("GET");
    expect(code).toBe(200);
    expect(payload.configured).toBe(false);
    expect(String(payload.message)).toContain("NOT connected");
  });

  it("says it is connected once the variable exists", async () => {
    process.env.LEADS_WEBHOOK_URL =
      "https://script.google.com/macros/s/test/exec";
    const { payload } = await call("GET");
    expect(payload.configured).toBe(true);
  });
});

describe("POST /api/lead", () => {
  it("accepts a lead but admits nothing was stored, with a reason", async () => {
    const { code, payload } = await call("POST", valid);
    expect(code).toBe(200);
    expect(payload.ok).toBe(true);
    expect(payload.stored).toBe(false);
    // This is what makes the browser offer WhatsApp instead of "Got it".
    expect(payload.reason).toBe("not-configured");
  });

  it("rejects a lead without a usable email", async () => {
    const { code, payload } = await call("POST", {
      ...valid,
      email: "chidera@",
    });
    expect(code).toBe(422);
    expect(payload.ok).toBe(false);
  });

  it("answers a bot with a quiet 200", async () => {
    const { code, payload } = await call("POST", { ...valid, company: "Acme" });
    expect(code).toBe(200);
    expect(payload.stored).toBe(false);
    expect(payload.reason).toBeUndefined();
  });
});
