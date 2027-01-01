/**
 * /api/team — the internal sales agents, for the owner's console at
 * /sales-team. The Receptionist (visitor-facing) lives at /api/chat; this
 * endpoint runs Scout, Writer, Qualifier, Follow-up and Manager.
 *
 *   POST { agent: "qualifier", input: { lead: { name, email, whatsapp, … } } }
 *   POST { agent: "writer",    input: { channel, business, contact, observed } }
 *   POST { agent: "followup",  input: { kind, contact, sent } }
 *   POST { agent: "scout",     input: { trade, area } }
 *   POST { agent: "manager",   input: { repliesWaiting, followUpsDue, … } }
 *
 * Always answers — with or without a model key — from the deterministic
 * rules in `client/src/lib/salesTeam.ts`. A configured model may polish the
 * Writer's words; it cannot change a score, lift a cap, or invent a price
 * (see `api/_lib/team.ts`).
 *
 * Set TEAM_SECRET in Vercel to lock this endpoint down: the console then
 * sends it in the `x-team-secret` header. Without it the endpoint is open —
 * fine while it only returns drafts, not fine once a paid model is attached,
 * so set the secret when you set the key. GET is the health check, like
 * /api/lead: it reports whether a model and a secret reached this deployment.
 */
import { AGENTS, LIMITS, type AgentId } from "../client/src/lib/salesTeam.js";
import { clientKey, throttled } from "./_lib/leads.js";
import { agentIds, modelConfigured, runAgent } from "./_lib/team.js";

type Req = {
  method?: string;
  body?: { agent?: string; input?: Record<string, unknown> } | string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};

type Res = {
  status: (code: number) => Res;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};

const parseBody = (
  body: Req["body"]
): { agent?: string; input?: Record<string, unknown> } => {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as {
        agent?: string;
        input?: Record<string, unknown>;
      };
    } catch {
      return {};
    }
  }
  return body;
};

const header = (req: Req, name: string): string => {
  const v = req.headers?.[name];
  return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
};

export default async function handler(req: Req, res: Res) {
  if (req.method === "OPTIONS") {
    res.status(204);
    res.end();
    return;
  }

  const secretProtected = Boolean((process.env.TEAM_SECRET ?? "").trim());

  if (req.method === "GET") {
    const configured = modelConfigured();
    return res.status(200).json({
      ok: true,
      configured,
      secretProtected,
      message: configured
        ? "AI team is connected to a model. Drafts are still checked against the playbook limits."
        : "AI team is in rules mode. Scoring and drafts work now; set MODEL_API_KEY in Vercel to let a model phrase the drafts.",
      agents: AGENTS.map(a => ({ id: a.id, name: a.name, job: a.job })),
      limits: LIMITS,
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  if (
    secretProtected &&
    header(req, "x-team-secret") !== (process.env.TEAM_SECRET ?? "").trim()
  ) {
    return res
      .status(401)
      .json({
        ok: false,
        error: "Team key missing or wrong. Paste it in the console.",
      });
  }

  if (throttled(clientKey(req), 30, 10 * 60_000)) {
    return res
      .status(429)
      .json({
        ok: false,
        error: "Too many calls. Try again in a few minutes.",
      });
  }

  const { agent, input } = parseBody(req.body);
  if (!agent || !agentIds().includes(agent as AgentId)) {
    return res.status(422).json({
      ok: false,
      error: `Pick an agent: ${agentIds().join(", ")}.`,
    });
  }
  if (agent === "receptionist") {
    return res.status(422).json({
      ok: false,
      error:
        "The Receptionist lives at /api/chat — it needs a conversation, not one input.",
    });
  }

  const result = await runAgent(agent as AgentId, input ?? {});
  return res.status(200).json({ ok: true, ...result });
}
