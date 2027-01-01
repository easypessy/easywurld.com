/**
 * /api/chat — the Receptionist agent behind the site chat widget.
 *
 * The widget (`client/public/chat/easywurld-chat.js`) POSTs
 * `{ messages: [{ role: "user", content }] }` and expects `{ reply }`.
 * Quick-reply buttons never reach this endpoint; only free-form typing does.
 *
 * Without MODEL_API_KEY it still answers, from the deterministic rules in
 * `client/src/lib/salesTeam.ts` — the same facts the site publishes, the
 * ₦5,000 offer price the only figure it may quote. With a key, a free-tier
 * model phrases the answer under the same brief and checks
 * (`api/_lib/team.ts`), and any reply that fails a check falls back to rules.
 *
 * Health check: GET this URL in a browser — `configured` says whether a
 * model key reached the deployment; `false` just means rules mode.
 */
import { clientKey, throttled } from "./_lib/leads.js";
import {
  agentIds,
  modelConfigured,
  runAgent,
  type ChatMessage,
} from "./_lib/team.js";

type Req = {
  method?: string;
  body?: { messages?: ChatMessage[] } | string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};

type Res = {
  status: (code: number) => Res;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};

const cleanMessages = (body: Req["body"]): ChatMessage[] => {
  let parsed: { messages?: unknown } = {};
  if (typeof body === "string") {
    try {
      parsed = JSON.parse(body) as { messages?: unknown };
    } catch {
      parsed = {};
    }
  } else if (body && typeof body === "object") {
    parsed = body;
  }
  const list = Array.isArray(parsed.messages) ? parsed.messages : [];
  return list
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        typeof m === "object" &&
        ((m as ChatMessage).role === "user" ||
          (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string"
    )
    .slice(-8)
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
};

export default async function handler(req: Req, res: Res) {
  if (req.method === "OPTIONS") {
    res.status(204);
    res.end();
    return;
  }

  if (req.method === "GET") {
    const configured = modelConfigured();
    return res.status(200).json({
      ok: true,
      configured,
      message: configured
        ? "Chat is connected to a model. Answers are checked against the knowledge brief before they are shown."
        : "Chat is in rules mode. It answers from the published facts; set MODEL_API_KEY in Vercel for free-form model answers.",
      agents: agentIds(),
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  if (throttled(clientKey(req), 20, 10 * 60_000)) {
    return res.status(429).json({
      ok: false,
      error:
        "Too many messages. Try again in a few minutes, or WhatsApp us on 0905 069 0837.",
    });
  }

  const messages = cleanMessages(req.body);
  const lastUser =
    [...messages].reverse().find(m => m.role === "user")?.content ?? "";
  if (!lastUser.trim()) {
    return res.status(422).json({ ok: false, error: "Please type a message." });
  }

  const result = await runAgent("receptionist", {}, messages);
  return res.status(200).json({
    ok: true,
    reply: result.text,
    mode: result.mode,
    offer: result.data.matchedOffer ?? null,
  });
}
