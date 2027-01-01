/**
 * /api/whatsapp — the WhatsApp Desk webhook (Meta Cloud API).
 *
 * GET  verification handshake when Meta subscribes this webhook URL.
 *      With no hub params it is the health check, like /api/lead.
 * POST an inbound message envelope. For each text, the WhatsApp Desk agent
 *      (`whatsappReply` rules, or a checked model phrasing via runAgent)
 *      drafts the reply. If WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_ID are
 *      set, the reply is sent back through Meta's Graph API inside the
 *      24-hour customer window; otherwise the endpoint answers in dry-run
 *      mode with the replies it *would* send — the console simulator and
 *      the tests use exactly this.
 *
 * Inbound is unlimited and always answered (that is the point of the desk).
 * This endpoint never starts a cold chat: Meta only allows business replies
 * inside the window a customer opened, and the playbook caps outbound
 * first-touch messages at 15 a day from a human using the Writer drafts.
 *
 * Setup (one-time, ~20 minutes): docs/calls-whatsapp-agents.md.
 * Env: WHATSAPP_VERIFY_TOKEN, WHATSAPP_APP_SECRET (optional but recommended,
 *      checked when Meta signs the raw body), WHATSAPP_ACCESS_TOKEN,
 *      WHATSAPP_PHONE_ID. Memory per customer (conversation history across
 *      messages) is the phase-2 Supabase step — v1 answers each inbound
 *      message on its own, plus the facts in that message.
 */
import { metaSignatureOk, parseWhatsAppInbound } from "./_lib/channels.js";
import { runAgent } from "./_lib/team.js";

type Req = {
  method?: string;
  url?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  rawBody?: string;
};

type Res = {
  status: (code: number) => Res;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: (chunk?: string) => void;
};

const header = (req: Req, name: string): string => {
  const v = req.headers?.[name];
  return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
};

const sendConfigured = () =>
  Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_ID);

async function sendWhatsApp(to: string, text: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_ID}/messages`,
      {
        method: "POST",
        headers: {
          authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to,
          type: "text",
          text: { body: text },
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export default async function handler(req: Req, res: Res) {
  if (req.method === "OPTIONS") {
    res.status(204);
    res.end();
    return;
  }

  const url = new URL(req.url ?? "", "https://easywurld.com.ng");

  if (req.method === "GET") {
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge");
    if (mode || token || challenge) {
      const expected = (process.env.WHATSAPP_VERIFY_TOKEN ?? "").trim();
      if (mode === "subscribe" && expected && token === expected && challenge) {
        res.setHeader("content-type", "text/plain");
        return res.status(200).end(challenge);
      }
      return res.status(403).json({ ok: false, error: "Verification failed." });
    }
    const configured = sendConfigured();
    return res.status(200).json({
      ok: true,
      configured,
      message: configured
        ? "WhatsApp Desk is connected. Inbound chats get a checked reply inside Meta's 24-hour window."
        : "WhatsApp Desk is in dry-run mode. Set WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_ID in Vercel (docs/calls-whatsapp-agents.md) to send live replies; inbound handling and the simulator already work.",
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  // Signature check when we have the raw body Meta signed. Some runtimes
  // only hand us the parsed body — then we cannot verify and proceed, which
  // the docs flag as the reason to keep the verify token + app review tight.
  const secret = (process.env.WHATSAPP_APP_SECRET ?? "").trim();
  const signature = header(req, "x-hub-signature-256");
  if (secret && signature && typeof req.rawBody === "string") {
    if (!metaSignatureOk(secret, req.rawBody, signature))
      return res.status(401).json({ ok: false, error: "Bad signature." });
  }

  const inbound = parseWhatsAppInbound(req.body);
  const configured = sendConfigured();
  const replies: {
    to: string;
    reply: string;
    mode: string;
    intent: string;
    sent: boolean;
  }[] = [];

  for (const msg of inbound) {
    const result = await runAgent("whatsapp", {}, [
      { role: "user", content: msg.text },
    ]);
    let sent = false;
    if (configured) sent = await sendWhatsApp(msg.from, result.text);
    replies.push({
      to: msg.from,
      reply: result.text,
      mode: result.mode,
      intent: String(result.data.intent ?? "other"),
      sent,
    });
  }

  return res.status(200).json({
    ok: true,
    configured,
    received: inbound.length,
    sent: replies.filter(r => r.sent).length,
    replies,
  });
}
