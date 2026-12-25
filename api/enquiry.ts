/**
 * POST /api/enquiry — legacy brief endpoint.
 *
 * The current contact form posts to `/api/lead` (see `api/lead.ts`). This file
 * stays because someone with an old cached page, or a bookmarked copy of the
 * old bundle, can still submit a brief. It translates the old field names into
 * the lead shape and forwards it to the same spreadsheet webhook, so nothing
 * lands in two different places.
 *
 * Remove this file only once `/api/enquiry` has shown no traffic for a month.
 */

/* The ".js" is needed on Vercel, where every file runs on its own. Without it
   the function crashes on start, and only there. */
import { forward, type CleanLead } from "./_lib/leads.js";

type Req = {
  method?: string;
  body?: Record<string, unknown>;
};

type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
};

const EMAILISH = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const b = req.body ?? {};
  const str = (k: string) => String(b[k] ?? "").trim();

  // Same honeypot field name as before.
  if (str("company")) return res.status(200).json({ ok: true, stored: false });

  const name = str("name");
  const contact = str("contact");
  if (!name)
    return res.status(422).json({ ok: false, error: "Name is required." });
  if (!contact)
    return res
      .status(422)
      .json({ ok: false, error: "A way to reach you is required." });

  const isEmail = EMAILISH.test(contact);
  const now = new Date();

  const lead: CleanLead = {
    id: `${now.toISOString().slice(0, 10).replace(/-/g, "")}-legacy`,
    receivedAt: now.toISOString(),
    name,
    email: isEmail ? contact.toLowerCase() : "",
    whatsapp: isEmail ? "" : contact,
    whatsappIntl: "",
    business: str("business"),
    need: str("service"),
    message: [str("problem"), str("link") && `Link: ${str("link")}`]
      .filter(Boolean)
      .join("\n\n"),
    source: "contact (legacy form)",
    interest: "project",
    consent: true,
    page: str("page") || "/contact",
    referrer: "",
    utm: { source: "", medium: "", campaign: "" },
  };

  const result = await forward(lead);
  return res.status(200).json({ ok: true, stored: result.stored });
}
