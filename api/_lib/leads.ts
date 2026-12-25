/**
 * Shared plumbing for the two lead endpoints (`/api/lead` and the older
 * `/api/enquiry`). Kept in one module so validation, bot checks and the
 * forward-to-a-spreadsheet step cannot drift apart.
 *
 * Nothing here stores anything. A lead is validated, normalised and then
 * forwarded to LEADS_WEBHOOK_URL — the Google Apps Script web app documented in
 * docs/leads-sheet-webhook.md, which appends the row to the "Easywurld Leads"
 * sheet and emails a notification. Without that variable set, the endpoint says
 * `{ stored: false }` and the site keeps working.
 *
 * Never put a secret in this file; every value is read from the environment.
 */

export type LeadInput = Record<string, unknown>;

export type CleanLead = {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  whatsapp: string;
  whatsappIntl: string;
  business: string;
  need: string;
  message: string;
  source: string;
  interest: string;
  consent: boolean;
  page: string;
  referrer: string;
  utm: { source: string; medium: string; campaign: string };
};

export type Validation =
  { ok: true; lead: CleanLead } | { ok: false; status: number; error: string };

const EMAILISH = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
/** Spaces, dots, dashes, brackets and a leading + are all people-typed noise. */
const PHONE_NOISE = /[\s().-]/g;

export const KINDS = [
  "project",
  "review",
  "newsletter",
  "pop-up",
  "footer",
  "contact",
  "free review",
] as const;

/** Trim, cap the stored length, and never let a control character through. */
const clean = (value: unknown, max = 2000) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);

/**
 * Nigerian mobile numbers arrive as `0803…`, `+234803…` or `234803…`.
 * Store what the person typed *and* a single international form, because the
 * person reading the sheet wants to tap the second one.
 */
export function normalisePhone(raw: string): string {
  const digits = raw.replace(PHONE_NOISE, "").replace(/^\+/, "");
  if (!/^\d{7,15}$/.test(digits)) return "";
  if (digits.startsWith("234")) return `+${digits}`;
  if (digits.startsWith("0") && digits.length === 11)
    return `+234${digits.slice(1)}`;
  return `+${digits}`;
}

export function validateLead(body: LeadInput, now = new Date()): Validation {
  // Honeypot. Real people never see this field; a bot fills every input.
  if (clean(body.company)) return { ok: false, status: 200, error: "ignored" };

  // A form submitted in under a second was not filled in by a person.
  const elapsed = Number(body.elapsed);
  if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < 900) {
    return { ok: false, status: 200, error: "ignored" };
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const whatsappRaw = clean(body.whatsapp ?? body.contact, 40);
  const whatsappIntl = whatsappRaw ? normalisePhone(whatsappRaw) : "";

  if (name.length < 2)
    return { ok: false, status: 422, error: "Please add your name." };
  if (!EMAILISH.test(email))
    return {
      ok: false,
      status: 422,
      error: "That email address looks incomplete.",
    };

  // A number we cannot read is worse than no number: people assume we will
  // call and we cannot. Ask instead of storing something unusable.
  if (whatsappRaw && !whatsappIntl)
    return {
      ok: false,
      status: 422,
      error:
        "That WhatsApp number looks incomplete. Include the country code or start with 0.",
    };

  // Consent has to be an explicit yes on the client. A missing and a false
  // value are treated the same: no permission, no follow-up.
  const consent = body.consent === true || body.consent === "true";

  const utmIn = (body.utm ?? {}) as Record<string, unknown>;

  // The sheet has no column for a link, so it goes with the message.
  const link = clean(body.link, 300);

  return {
    ok: true,
    lead: {
      id: `${now.toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,
      receivedAt: now.toISOString(),
      name,
      email,
      whatsapp: whatsappRaw,
      whatsappIntl,
      business: clean(body.business, 160),
      need: clean(body.need ?? body.service, 160),
      message: [
        clean(body.message ?? body.problem, 2600),
        link && `Link: ${link}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      source: clean(body.source, 60) || "unknown",
      interest: clean(body.interest, 40) || "project",
      consent,
      page: clean(body.page, 300),
      referrer: clean(body.referrer, 300),
      utm: {
        source: clean(utmIn.source, 80),
        medium: clean(utmIn.medium, 80),
        campaign: clean(utmIn.campaign, 80),
      },
    },
  };
}

/** Best-effort, in-memory, per-instance throttle. Not a security boundary —
 *  the honeypot and elapsed check do the real bot filtering — but it stops a
 *  single script from writing fifty rows into the sheet in a minute. */
const hits = new Map<string, number[]>();
export function throttled(
  key: string,
  limit = 6,
  windowMs = 10 * 60_000
): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter(t => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

export type WebhookResult = {
  stored: boolean;
  /** Why it was not stored. Shown to the browser so it can fall back instead of
   *  pretending the lead was filed. */
  reason?: "not-configured" | "webhook-error";
};

/** True once the spreadsheet webhook is wired up. Used by the health check. */
export const webhookConfigured = () =>
  Boolean(process.env.LEADS_WEBHOOK_URL ?? process.env.ENQUIRY_WEBHOOK_URL);

/** Did the script really write the row? Google answers 200 even when the
 *  script refused, or when it sent a sign-in page instead, so the status alone
 *  proves nothing. A "duplicate" is a double tap: the first one is saved. */
async function saved(res: Response): Promise<boolean> {
  if (!res.ok) return false;
  const answer = (await res.json()) as { stored?: boolean; reason?: string };
  return answer.stored === true || answer.reason === "duplicate";
}

export async function forward(lead: CleanLead): Promise<WebhookResult> {
  const url = process.env.LEADS_WEBHOOK_URL ?? process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return { stored: false, reason: "not-configured" };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        // The Apps Script checks this against its own copy of the same value.
        "x-easywurld-key": process.env.LEADS_WEBHOOK_KEY ?? "",
      },
      body: JSON.stringify({
        kind: "lead",
        secret: process.env.LEADS_WEBHOOK_KEY ?? "",
        ...lead,
      }),
      // Nobody should stare at "Sending…" because Google is slow.
      signal: AbortSignal.timeout(20_000),
    });
    if (await saved(res)) return { stored: true };
  } catch {
    /* Not JSON, no answer, or no connection: not saved. */
  }
  return { stored: false, reason: "webhook-error" };
}

/** Read the client address Vercel puts on the request, for the throttle key. */
export function clientKey(req: {
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}): string {
  const fwd = req.headers?.["x-forwarded-for"];
  const first = Array.isArray(fwd) ? fwd[0] : fwd;
  return (
    (first ? String(first).split(",")[0].trim() : "") ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}
