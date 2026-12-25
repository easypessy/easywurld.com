/**
 * POST /api/lead — the one place the website records a person.
 *
 * Every form on the site (the slide-in card, the contact brief, the free-review
 * form and the footer sign-up) posts here with a name, an email and — as often
 * as the person will give it — a WhatsApp number. The lead is validated, then
 * forwarded to a Google Apps Script web app that writes a row in the
 * "Easywurld Leads" sheet and emails a notification.
 *
 * Setup, and what to do when a lead does not arrive:
 * docs/leads-sheet-webhook.md
 *
 * Environment variables (Vercel → Settings → Environment Variables):
 *   LEADS_WEBHOOK_URL   the Apps Script /exec URL
 *   LEADS_WEBHOOK_KEY   any long random string, matched inside the script
 *
 * Without them the site still works: every form falls back to WhatsApp and the
 * endpoint answers 200 with { stored: false }.
 */

/* The ".js" is needed on Vercel, where every file runs on its own. Without it
   the function crashes on start, and only there. */
import {
  clientKey,
  forward,
  throttled,
  validateLead,
  webhookConfigured,
  type LeadInput,
} from "./_lib/leads.js";

type Req = {
  method?: string;
  body?: LeadInput | string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};

type Res = {
  status: (code: number) => Res;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};

const parseBody = (body: Req["body"]): LeadInput => {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as LeadInput;
    } catch {
      return {};
    }
  }
  return body;
};

export default async function handler(req: Req, res: Res) {
  // The site and the endpoint are served from the same origin, so no CORS
  // header is needed — and no wildcard CORS is offered to other sites.
  if (req.method === "OPTIONS") {
    res.status(204);
    res.end();
    return;
  }

  /* Health check. Open /api/lead in a browser (or curl it) to see whether the
     form is actually wired to the spreadsheet. No secret is exposed — just
     whether the two environment variables reached this deployment. */
  if (req.method === "GET") {
    const configured = webhookConfigured();
    return res.status(200).json({
      ok: true,
      configured,
      message: configured
        ? "Lead capture is connected. Submissions are written to the sheet."
        : "Lead capture is NOT connected. Set LEADS_WEBHOOK_URL and LEADS_WEBHOOK_KEY in Vercel, then redeploy. Forms fall back to WhatsApp until then.",
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = parseBody(req.body);

  if (throttled(clientKey(req))) {
    return res.status(429).json({
      ok: false,
      error: "Too many submissions. Try again in a few minutes.",
    });
  }

  const checked = validateLead(body);

  if (!checked.ok) {
    // Bots get a 200 and no clue. People get a sentence they can act on.
    if (checked.status === 200)
      return res.status(200).json({ ok: true, stored: false });
    return res.status(checked.status).json({ ok: false, error: checked.error });
  }

  const result = await forward(checked.lead);
  return res.status(200).json({
    ok: true,
    stored: result.stored,
    id: checked.lead.id,
    // The browser uses this to hand the person to WhatsApp instead of telling
    // them their details were received when they were not.
    ...(result.stored ? {} : { reason: result.reason ?? "not-configured" }),
  });
}
