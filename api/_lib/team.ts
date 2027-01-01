/**
 * The sales-team runner shared by /api/chat (visitor-facing) and /api/team
 * (the owner's dashboard).
 *
 * Two modes, and the difference matters:
 *
 *   rules  deterministic drafts and scores from `client/src/lib/salesTeam.ts`.
 *          Always available, no key, no cost. This is the fallback and the
 *          floor — every answer still works with the model switched off.
 *   model  a free-tier chat model (Gemini Flash, Groq and OpenRouter all
 *          speak the same OpenAI-compatible API) phrases the reply under the
 *          same knowledge brief and guardrails.
 *
 * A model reply is only used if it passes every check the rules impose:
 * word limit, no invented price (the ₦5,000 offers are the only prices that
 * may appear), no promised result, and the playbook openers stripped. If it
 * fails — or the provider is down, slow or unconfigured — the rules draft is
 * returned and `mode: "rules"` says so. Nothing here ever sends a message.
 *
 * Environment (Vercel → Settings → Environment Variables):
 *   MODEL_API_KEY     free key from Google AI Studio, Groq or OpenRouter
 *   MODEL_BASE_URL    optional; defaults to Gemini's OpenAI-compatible URL
 *   MODEL_NAME        optional; defaults to gemini-2.0-flash
 *   TEAM_SECRET       optional; when set, /api/team requires it in the
 *                     x-team-secret header (the dashboard sends it)
 */
import { OFFERS, OFFER_PRICE } from "../../client/src/data/offers.js";
import {
  AGENTS,
  LIMITS,
  buildColdEmail,
  buildFollowUp,
  buildWarmReply,
  buildWhatsAppCold,
  callStep,
  dailyPlan,
  guardText,
  matchOffer,
  matchService,
  receptionistReply,
  scoreLead,
  scoutPlan,
  whatsappReply,
  wordCount,
  type AgentId,
  type Draft,
  type LeadLike,
} from "../../client/src/lib/salesTeam.js";

/* Brand facts mirror BRAND in client/src/data/content.ts. Copied rather than
   imported on purpose: the API functions ship on their own on Vercel, and
   content.ts pulls page copy with it. If a fact here changes, change both. */
const BRAND = {
  name: "Easywurld",
  phoneDisplay: "0905 069 0837",
  email: "info@easywurld.com.ng",
  country: "Nigeria",
  city: "Lagos",
  hours: "Mo-Sa 09:00-18:00",
} as const;

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type AgentResult = {
  agent: AgentId;
  mode: "model" | "rules";
  text: string;
  subject?: string;
  data: Record<string, unknown>;
};

/* ------------------------------------------------------------ model config */

const modelKey = () => (process.env.MODEL_API_KEY ?? "").trim();
export const modelConfigured = () => modelKey().length > 0;

const modelBase = () =>
  (
    process.env.MODEL_BASE_URL ??
    "https://generativelanguage.googleapis.com/v1beta/openai"
  ).replace(/\/+$/, "");
const modelName = () =>
  (process.env.MODEL_NAME ?? "gemini-2.0-flash").trim() || "gemini-2.0-flash";

/** One OpenAI-compatible chat completion. Null on any failure — the caller
 *  falls back to the rules draft rather than failing the visitor. */
async function callModel(
  messages: ChatMessage[],
  maxTokens = 320
): Promise<string | null> {
  const key = modelKey();
  if (!key) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12_000);
  try {
    const res = await fetch(`${modelBase()}/chat/completions`, {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: modelName(),
        messages,
        temperature: 0.4,
        max_tokens: maxTokens,
      }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = json.choices?.[0]?.message?.content?.trim();
    return text ? text : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* --------------------------------------------------------------- knowledge */

/** The brief every agent shares. Built from the site's own data files so the
 *  agents and the pages cannot drift apart: offers, brand facts, services. */
export const knowledgeBrief = (): string => {
  const offers = OFFERS.map(
    o =>
      `- ${o.name} (₦${OFFER_PRICE}, /offers/${o.slug}): ${o.tagline} For: ${o.buyer}`
  ).join("\n");
  return [
    `You work for ${BRAND.name}, a small digital studio in ${BRAND.city}, ${BRAND.country}. Line: "Simplify. Optimize. Grow."`,
    `Contact: WhatsApp ${BRAND.phoneDisplay} (fastest, usually same day), email ${BRAND.email}. Hours ${BRAND.hours}. Remote elsewhere.`,
    "",
    "Seven services, plain names: a plan for your marketing; a website that works; one page that sells one thing; simple systems so messages get answered; posts you can keep up with; the words; reports and slides.",
    "How work runs: Understand, Simplify, Build, Optimize. A landing page is about a week; a small business site two to four weeks. The usual delay is the client's content.",
    "",
    `The only prices you may ever mention are the ${OFFERS.length} offers at ₦${OFFER_PRICE} each:`,
    offers,
    "",
    "Free offer: a three-point website check — what costs enquiries, what to fix first, what to leave alone. No call needed.",
    "Portfolio: 49 projects, labelled Client / Concept / Sample. Never claim client names, results, rankings, revenue, awards or partnerships. Easywurld publishes none.",
    "",
    "Hard rules:",
    "- Never invent a price, timeline, discount or deadline. Service work is priced after the job is known.",
    "- Never promise rankings, traffic, leads, customers or sales.",
    '- Never write "I hope this finds you well", "Dear sir/ma", emoji, or hype words (delve, unlock, leverage, seamless, revolutionize).',
    "- Plain simple English. Sentences under 15 words where you can. British spelling.",
    "- If a fact is not in this brief, say so plainly and offer WhatsApp.",
    '- Visitor-facing text: never say "AI" or "automation" (the offer name The Everyday AI Prompt Desk is the one exception).',
  ].join("\n");
};

/* ------------------------------------------------------------------ checks */

/** Any ₦ amount that is not the offer price is an invented price. */
const inventedPrice = (text: string): boolean => {
  const amounts = text.match(/₦\s*[\d,]+/g) ?? [];
  return amounts.some(a => a.replace(/[^\d]/g, "") !== String(OFFER_PRICE));
};

const passesChecks = (
  text: string,
  maxWords: number,
  publicFacing: boolean
): boolean => {
  if (!text.trim()) return false;
  if (wordCount(text) > maxWords) return false;
  if (inventedPrice(text)) return false;
  if (
    /guarantee[ds]?\s+(you|more|traffic|sales|leads|customers|ranking)/i.test(
      text
    )
  )
    return false;
  if (publicFacing && /\bautomation(s)?\b/i.test(text)) return false;
  return true;
};

const withDraft = (r: AgentResult, d: Draft): AgentResult => ({
  ...r,
  text: d.text,
  subject: d.subject,
});

/* ------------------------------------------------------------------ runner */

type Input = Record<string, unknown>;
const str = (v: unknown) =>
  typeof v === "string" ? v : v == null ? "" : String(v);

export async function runAgent(
  agent: AgentId,
  input: Input = {},
  messages?: ChatMessage[]
): Promise<AgentResult> {
  const publicFacing =
    agent === "receptionist" || agent === "whatsapp" || agent === "calls";
  let result: AgentResult;

  switch (agent) {
    case "receptionist": {
      const msgs = messages ?? [
        { role: "user" as const, content: str(input.message) },
      ];
      const history = msgs.filter(m => m.role !== "system");
      result = {
        agent,
        mode: "rules",
        text: receptionistReply(history),
        data: {
          matchedOffer: matchOffer(history.map(m => m.content).join(" ")),
          matchedService: matchService(history.map(m => m.content).join(" ")),
        },
      };
      break;
    }
    case "whatsapp": {
      const msgs = messages ?? [
        { role: "user" as const, content: str(input.message) },
      ];
      const history = msgs.filter(m => m.role !== "system");
      const wa = whatsappReply(history);
      result = {
        agent,
        mode: "rules",
        text: wa.text,
        data: {
          intent: wa.intent,
          handoff: wa.handoff,
          matchedOffer: wa.matchedOffer,
        },
      };
      break;
    }
    case "calls": {
      const turn = callStep(
        Number(input.step ?? 0),
        str(input.utterance ?? input.message),
        (input.collected ?? {}) as never
      );
      result = {
        agent,
        mode: "rules",
        text: turn.say,
        data: {
          step: turn.step,
          collected: turn.collected,
          done: turn.done,
          recordVoicemail: turn.recordVoicemail,
          intent: turn.intent,
        },
      };
      break;
    }
    case "qualifier": {
      const lead = (input.lead ?? input) as LeadLike;
      const q = scoreLead(lead);
      const warm = buildWarmReply(
        lead as LeadLike & { senderName?: string; observed?: string }
      );
      result = {
        agent,
        mode: "rules",
        text: q.action,
        data: {
          ...q,
          whatsappDraft: warm.whatsapp.text,
          emailSubject: warm.email.subject,
          emailDraft: warm.email.text,
        },
      };
      break;
    }
    case "scout": {
      const plan = scoutPlan(str(input.trade), str(input.area));
      result = {
        agent,
        mode: "rules",
        text: [
          `Search: ${plan.queries.join(" · ")}`,
          "",
          ...plan.checklist.map((c, i) => `${i + 1}. ${c}`),
        ].join("\n"),
        data: { ...plan },
      };
      break;
    }
    case "writer": {
      const channel = str(input.channel) || "whatsapp";
      const base = {
        senderName: str(input.senderName),
        contact: str(input.contact),
        business: str(input.business),
        observed: str(input.observed),
      };
      const draft =
        channel === "email"
          ? buildColdEmail({ ...base, verb: str(input.verb) || undefined })
          : buildWhatsAppCold({
              ...base,
              trade: str(input.trade),
              siteOrPage: str(input.siteOrPage),
            });
      result = withDraft(
        {
          agent,
          mode: "rules",
          text: "",
          data: {
            channel,
            words: draft.words,
            ok: draft.ok,
            missing: draft.missing ?? [],
            note: draft.note ?? "",
          },
        },
        draft
      );
      if (!draft.ok)
        result.text =
          `I need one true thing you saw before I can draft this. ${draft.note ?? ""}`.trim();
      break;
    }
    case "followup": {
      const kind = (str(input.kind) || "warm-day3") as Parameters<
        typeof buildFollowUp
      >[0]["kind"];
      const draft = buildFollowUp({
        kind,
        contact: str(input.contact),
        business: str(input.business),
        observed: str(input.observed),
        sent: Number(input.sent ?? 0),
        senderName: str(input.senderName),
      });
      result = withDraft(
        {
          agent,
          mode: "rules",
          text: "",
          data: {
            kind,
            words: draft.words,
            ok: draft.ok,
            note: draft.note ?? "",
          },
        },
        draft
      );
      if (!draft.ok) result.text = draft.note ?? "";
      break;
    }
    case "manager": {
      const steps = dailyPlan({
        repliesWaiting: Number(input.repliesWaiting ?? 0),
        followUpsDue: Number(input.followUpsDue ?? 0),
        reviewsToSend: Number(input.reviewsToSend ?? 0),
        whatsappSentToday: Number(input.whatsappSentToday ?? 0),
        emailSentToday: Number(input.emailSentToday ?? 0),
      });
      const minutes = steps.reduce((n, s) => n + s.minutes, 0);
      result = {
        agent,
        mode: "rules",
        text: steps
          .map(s => `${s.title} (${s.minutes} min)\n${s.body}`)
          .join("\n\n"),
        data: { steps, totalMinutes: minutes, limits: LIMITS },
      };
      break;
    }
  }

  /* Model polish: receptionist and writer only, and only inside the rules.
     Scores, plans, refusals and caps above are never rewritten by a model. */
  const polishable =
    (agent === "receptionist" ||
      agent === "whatsapp" ||
      agent === "calls" ||
      agent === "writer") &&
    result.text.trim().length > 0 &&
    result.data.ok !== false;
  if (!polishable || !modelConfigured()) return result;

  const maxWords =
    agent === "receptionist"
      ? LIMITS.chatWords
      : agent === "whatsapp"
        ? 110
        : agent === "calls"
          ? LIMITS.callTurnWords
          : str(input.channel) === "email"
            ? LIMITS.coldEmailWords
            : LIMITS.whatsappWords;

  const jobText =
    agent === "receptionist" || agent === "whatsapp"
      ? "answer in plain simple English, qualify (business type + need), and end with one clear next step (the free check, a callback, or the matching ₦5,000 offer). Simple Pidgin is welcome if the client writes in it — keep it respectful and clear."
      : agent === "calls"
        ? "write ONE spoken sentence-turn of at most 40 words. Say prices as words (five thousand naira). Ask at most one question. No lists, no links, no spelling out web addresses."
        : "rewrite the draft below in the same plain voice. Keep every fact, keep it under the word limit, add no new claim, price or greeting.";
  const system = knowledgeBrief() + `\n\nYour job now: ${jobText}`;

  const convo: ChatMessage[] =
    (agent === "receptionist" || agent === "whatsapp") && messages
      ? [
          { role: "system", content: system },
          ...messages.filter(m => m.role !== "system").slice(-6),
        ]
      : [
          { role: "system", content: system },
          { role: "user", content: `Draft to improve:\n${result.text}` },
        ];

  const raw = await callModel(convo);
  if (!raw) return result;
  const cleaned = guardText(raw, { publicFacing });
  if (!passesChecks(cleaned, maxWords, publicFacing)) return result;
  return { ...result, mode: "model", text: cleaned };
}

export const agentIds = (): AgentId[] => AGENTS.map(a => a.id);
