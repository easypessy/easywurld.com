/**
 * The channel endpoints' contracts:
 *  - WhatsApp: Meta's verify handshake, then dry-run replies (no token set)
 *    that carry the Desk's intent and the ₦5,000 price rule.
 *  - Voice: TwiML greeting + speech gather, the script advancing with the
 *    caller's answers carried in the action URL, price questions that do
 *    not derail, and Twilio signature enforcement.
 */
import { afterEach, describe, expect, it } from "vitest";
import voiceHandler from "../../../api/voice";
import whatsappHandler from "../../../api/whatsapp";
import { twilioSignature } from "../../../api/_lib/channels";

type Body = Record<string, unknown>;

const call = async (
  handler: typeof whatsappHandler,
  method: string,
  opts: { body?: Body; url?: string; headers?: Record<string, string> } = {}
) => {
  let payload: Body = {};
  let text = "";
  let code = 200;
  const headers: Record<string, string> = {};
  const res = {
    status(c: number) {
      code = c;
      return this;
    },
    setHeader(k: string, v: string) {
      headers[k.toLowerCase()] = v;
    },
    json(b: Body) {
      payload = b;
    },
    end(chunk?: string) {
      text = chunk ?? "";
    },
  };
  await handler(
    {
      method,
      url: opts.url ?? "/api/whatsapp",
      body: opts.body ?? {},
      headers: opts.headers ?? {},
    } as never,
    res as never
  );
  return { code, payload, text, headers };
};

const waEnvelope = (text: string) => ({
  entry: [
    {
      changes: [
        {
          value: {
            messages: [
              {
                from: "2348030000000",
                id: "wamid.1",
                type: "text",
                text: { body: text },
              },
            ],
          },
        },
      ],
    },
  ],
});

afterEach(() => {
  delete process.env.WHATSAPP_VERIFY_TOKEN;
  delete process.env.WHATSAPP_ACCESS_TOKEN;
  delete process.env.WHATSAPP_PHONE_ID;
  delete process.env.WHATSAPP_APP_SECRET;
  delete process.env.TWILIO_AUTH_TOKEN;
  delete process.env.MODEL_API_KEY;
  delete process.env.LEADS_WEBHOOK_URL;
});

describe("/api/whatsapp", () => {
  it("completes Meta's verification handshake", async () => {
    process.env.WHATSAPP_VERIFY_TOKEN = "test-verify-token";
    const ok = await call(whatsappHandler, "GET", {
      url: "/api/whatsapp?hub.mode=subscribe&hub.verify_token=test-verify-token&hub.challenge=CH42",
    });
    expect(ok.code).toBe(200);
    expect(ok.text).toBe("CH42");

    const bad = await call(whatsappHandler, "GET", {
      url: "/api/whatsapp?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=CH42",
    });
    expect(bad.code).toBe(403);
  });

  it("health check reports dry-run until Meta credentials are set", async () => {
    const { payload } = await call(whatsappHandler, "GET");
    expect(payload.configured).toBe(false);
    expect(String(payload.message)).toContain("dry-run");
  });

  it("answers an inbound price chat in dry-run, with intent", async () => {
    const { code, payload } = await call(whatsappHandler, "POST", {
      body: waEnvelope("How much does a website cost?"),
    });
    expect(code).toBe(200);
    expect(payload.configured).toBe(false);
    const replies = payload.replies as {
      reply: string;
      intent: string;
      sent: boolean;
    }[];
    expect(replies).toHaveLength(1);
    expect(replies[0].intent).toBe("price");
    expect(replies[0].sent).toBe(false);
    expect(replies[0].reply).toContain("₦5,000");
  });

  it("STOP gets the removal reply, not a pitch", async () => {
    const { payload } = await call(whatsappHandler, "POST", {
      body: waEnvelope("STOP"),
    });
    const replies = payload.replies as { reply: string; intent: string }[];
    expect(replies[0].intent).toBe("stop");
    expect(replies[0].reply).toContain("removed");
  });
});

describe("/api/voice", () => {
  it("health check reports simulator mode without Twilio credentials", async () => {
    const { payload } = await call(voiceHandler, "GET", { url: "/api/voice" });
    expect(payload.configured).toBe(false);
  });

  it("greets and gathers the first answer", async () => {
    const { code, text, headers } = await call(voiceHandler, "POST", {
      url: "/api/voice?step=start",
      body: { From: "+2348030000000", CallSid: "CA1" },
    });
    expect(code).toBe(200);
    expect(headers["content-type"]).toContain("text/xml");
    expect(text).toContain("<Gather");
    expect(text).toContain("What does your business do?");
  });

  it("advances the script and carries the answer forward", async () => {
    const { text } = await call(voiceHandler, "POST", {
      url: "/api/voice?step=1",
      body: {
        SpeechResult: "I run a restaurant in Lekki",
        From: "+2348030000000",
      },
    });
    expect(text).toContain("fix first");
    expect(decodeURIComponent(text)).toContain("business=I+run+a+restaurant");
  });

  it("answers price in spoken words without advancing", async () => {
    const { text } = await call(voiceHandler, "POST", {
      url: "/api/voice?step=1",
      body: { SpeechResult: "How much does it cost?" },
    });
    expect(text).toContain("five thousand naira");
    expect(decodeURIComponent(text)).toContain("step=1");
    expect(text).toContain("What does your business do?");
  });

  it("enforces Twilio signatures when a token is set", async () => {
    process.env.TWILIO_AUTH_TOKEN = "test-auth-token";
    const url = "/api/voice?step=start";
    const body = { From: "+2348030000000" };
    const good = twilioSignature(
      "test-auth-token",
      `https://easywurld.com.ng${url}`,
      body
    );
    const ok = await call(voiceHandler, "POST", {
      url,
      body,
      headers: { "x-twilio-signature": good },
    });
    expect(ok.code).toBe(200);

    const bad = await call(voiceHandler, "POST", {
      url,
      body,
      headers: { "x-twilio-signature": "bogus" },
    });
    expect(bad.code).toBe(403);
  });
});
