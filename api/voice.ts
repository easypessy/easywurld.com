/**
 * /api/voice — the Calls Desk behind a Twilio number (and the tap-to-talk
 * button: same TwiML, browser/app leg).
 *
 * Twilio answers an inbound call by POSTing here. Every reply is TwiML:
 * a short spoken turn, a speech <Gather> for the next answer, and — when the
 * conversation ends or the caller wants a person — a <Record> voicemail so
 * the facts are never lost. Answers travel statelessly in the action URL
 * (`step`, `business`, `need`, `timeline`, `number`), so the same script
 * runs in Twilio, in the console simulator, and behind a streaming provider
 * later. The words themselves come from `callStep` in salesTeam.ts.
 *
 * POST params that matter: SpeechResult (what the caller said),
 * RecordingUrl + TranscriptionText (the voicemail), From, CallDuration.
 * GET is a health check, like /api/lead.
 *
 * Env: TWILIO_AUTH_TOKEN (signatures checked when the header is present),
 * MODEL_API_KEY (optional spoken polish, same checks as chat). The number
 * itself lives in Twilio; point its voice webhook at
 * https://easywurld.com.ng/api/voice — setup in docs/calls-whatsapp-agents.md.
 * Outbound cold calling is deliberately absent: the desk answers, it does
 * not dial strangers.
 */
import {
  forwardCallLog,
  twilioSignatureOk,
  xmlEscape,
} from "./_lib/channels.js";
import {
  callGreeting,
  callStep,
  type CallCollected,
} from "../client/src/lib/salesTeam.js";
import { modelConfigured, runAgent } from "./_lib/team.js";

type Req = {
  method?: string;
  url?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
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

const paramsOf = (body: unknown): Record<string, string> => {
  if (typeof body === "string")
    return Object.fromEntries(new URLSearchParams(body));
  if (body && typeof body === "object") {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(body as Record<string, unknown>))
      out[k] = Array.isArray(v) ? String(v[0] ?? "") : String(v ?? "");
    return out;
  }
  return {};
};

const twiml = (res: Res, inner: string) => {
  res.setHeader("content-type", "text/xml");
  return res
    .status(200)
    .end(`<?xml version="1.0" encoding="UTF-8"?><Response>${inner}</Response>`);
};

const actionUrl = (
  step: string | number,
  collected: CallCollected,
  extra: Record<string, string> = {}
) => {
  const qs = new URLSearchParams({ step: String(step), ...extra });
  if (collected.business) qs.set("business", collected.business);
  if (collected.need) qs.set("need", collected.need);
  if (collected.timeline) qs.set("timeline", collected.timeline);
  if (collected.number) qs.set("number", collected.number);
  return `/api/voice?${qs.toString()}`;
};

const gatherXml = (say: string, action: string) =>
  `<Gather input="speech" action="${xmlEscape(action)}" method="POST" speechTimeout="auto" timeout="8"><Say>${xmlEscape(say)}</Say></Gather>`;

const voicemailXml = (say: string, collected: CallCollected) =>
  `<Say>${xmlEscape(say)}</Say>` +
  `<Record action="${xmlEscape(actionUrl("log", collected))}" method="POST" maxLength="45" playBeep="true" transcribe="true" transcribeCallback="${xmlEscape(actionUrl("log", collected))}" finishOnKey="#"/>` +
  `<Say>Thank you. Goodbye.</Say>`;

export default async function handler(req: Req, res: Res) {
  if (req.method === "OPTIONS") {
    res.status(204);
    res.end();
    return;
  }

  if (req.method === "GET") {
    const configured = Boolean((process.env.TWILIO_AUTH_TOKEN ?? "").trim());
    return res.status(200).json({
      ok: true,
      configured,
      message: configured
        ? "Calls Desk is connected to Twilio. Inbound calls get the spoken flow; voicemails are logged."
        : "Calls Desk is in simulator mode. Point a Twilio voice webhook at /api/voice (docs/calls-whatsapp-agents.md) to take live calls; the script and simulator already work.",
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const url = new URL(req.url ?? "/api/voice", "https://easywurld.com.ng");
  const params = paramsOf(req.body);

  // Twilio signature, enforced when Twilio sends it and we hold the token.
  const authToken = (process.env.TWILIO_AUTH_TOKEN ?? "").trim();
  const signature = header(req, "x-twilio-signature");
  if (authToken && signature) {
    const fullUrl = `https://${header(req, "host") || "easywurld.com.ng"}${url.pathname}${url.search}`;
    if (!twilioSignatureOk(authToken, fullUrl, params, signature))
      return res
        .status(403)
        .json({ ok: false, error: "Bad Twilio signature." });
  }

  const stepRaw = url.searchParams.get("step") ?? "start";
  const collected: CallCollected = {
    business: url.searchParams.get("business") ?? undefined,
    need: url.searchParams.get("need") ?? undefined,
    timeline: url.searchParams.get("timeline") ?? undefined,
    number: url.searchParams.get("number") ?? undefined,
  };

  /* Voicemail finished: log it, say goodbye, hang up. */
  if (stepRaw === "log") {
    const transcript =
      params.TranscriptionText ||
      (params.RecordingUrl
        ? `Voicemail recording: ${params.RecordingUrl}`
        : "");
    const logged = await forwardCallLog({
      from: params.From ?? collected.number ?? "",
      business: collected.business,
      need: collected.need,
      timeline: collected.timeline,
      transcript,
      duration: params.CallDuration,
    });
    return twiml(
      res,
      `<Say>Thank you. We have your message and will reply today.</Say><Hangup/>${logged ? "" : "<!-- log: webhook not configured -->"}`
    );
  }

  /* First contact: greeting + first question. */
  if (stepRaw === "start") {
    return twiml(res, gatherXml(callGreeting(), actionUrl(1, collected)));
  }

  /* A spoken answer arrived: advance the shared call script. */
  const step = Number(stepRaw) - 1; // action step=1 answered question 0
  const utterance = params.SpeechResult ?? "";
  const turn0 = callStep(step, utterance, collected);
  // Optional spoken polish — same brief and checks as chat, 40-word cap.
  let say = turn0.say;
  if (modelConfigured()) {
    const polished = await runAgent("calls", {
      step,
      utterance,
      collected,
    });
    if (polished.mode === "model") say = polished.text;
  }

  if (turn0.done) {
    return twiml(
      res,
      turn0.recordVoicemail
        ? voicemailXml(say, turn0.collected)
        : `<Say>${xmlEscape(say)}</Say><Hangup/>`
    );
  }

  // Silence twice in a row: stop interrogating, take a voicemail instead.
  const retry = Number(url.searchParams.get("retry") ?? 0);
  if (!utterance.trim() && retry >= 1) {
    return twiml(
      res,
      voicemailXml(
        "I am sorry, I cannot hear you well. Leave your name and number after the tone, and we will call you back.",
        turn0.collected
      )
    );
  }

  return twiml(
    res,
    gatherXml(
      say,
      actionUrl(turn0.step + 1, turn0.collected, { retry: String(retry + 1) })
    )
  );
}
