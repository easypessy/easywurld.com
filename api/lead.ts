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

import {
  clientKey,
  forward,
  throttled,
  validateLead,
  type LeadInput,
} from "./_lib/leads";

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

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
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
  return res
    .status(200)
    .json({ ok: true, stored: result.stored, id: checked.lead.id });
}
