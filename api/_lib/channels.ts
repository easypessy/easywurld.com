/**
 * Plumbing for the two always-on desks: WhatsApp (`/api/whatsapp`) and
 * Calls (`/api/voice`). Pure helpers plus two best-effort forwards — nothing
 * here decides what to say; that is `salesTeam.ts` via `runAgent` in
 * `./team.ts`. Nothing here sends a cold message either: WhatsApp replies
 * only inside Meta's 24-hour customer window, calls only answer.
 */
import { createHmac } from "node:crypto";

/* -------------------------------------------------------------- whatsapp */

/** One inbound WhatsApp text, lifted out of Meta's webhook envelope. */
export type WaInbound = { from: string; id: string; text: string };

export function parseWhatsAppInbound(body: unknown): WaInbound[] {
  const out: WaInbound[] = [];
  const entries = (body as { entry?: unknown[] })?.entry;
  if (!Array.isArray(entries)) return out;
  for (const entry of entries) {
    const changes = (entry as { changes?: unknown[] })?.changes;
    if (!Array.isArray(changes)) continue;
    for (const change of changes) {
      const messages = (change as { value?: { messages?: unknown[] } })?.value
        ?.messages;
      if (!Array.isArray(messages)) continue;
      for (const m of messages) {
        const msg = m as {
          from?: string;
          id?: string;
          type?: string;
          text?: { body?: string };
        };
        if (msg.type === "text" && msg.text?.body && msg.from) {
          out.push({ from: msg.from, id: msg.id ?? "", text: msg.text.body });
        }
      }
    }
  }
  return out;
}

/** Meta signs webhook POSTs with HMAC-SHA256 in `x-hub-signature-256`. */
export function metaSignatureOk(
  appSecret: string,
  rawBody: string,
  signatureHeader: string
): boolean {
  const expected =
    "sha256=" + createHmac("sha256", appSecret).update(rawBody).digest("hex");
  return signatureHeader === expected;
}

/* ------------------------------------------------------------------ twilio */

/** Twilio's request signature: base64 HMAC-SHA1 of URL + sorted POST params. */
export function twilioSignature(
  authToken: string,
  url: string,
  params: Record<string, string>
): string {
  let data = url;
  for (const key of Object.keys(params).sort()) data += key + params[key];
  return createHmac("sha1", authToken).update(data).digest("base64");
}

export const twilioSignatureOk = (
  authToken: string,
  url: string,
  params: Record<string, string>,
  header: string
): boolean => twilioSignature(authToken, url, params) === header;

export const xmlEscape = (s: string): string =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/* -------------------------------------------------------------- call logging */

/**
 * Best effort: hand the call to the same Apps Script that writes the Leads
 * sheet (kind: "call" — see docs/calls-whatsapp-agents.md for the one-tab
 * addition). Returns false quietly when the webhook is not configured, in
 * rules mode the call still happened and the transcript is in the response.
 */
export async function forwardCallLog(call: {
  from: string;
  business?: string;
  need?: string;
  timeline?: string;
  transcript: string;
  duration?: string;
}): Promise<boolean> {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-easywurld-key": process.env.LEADS_WEBHOOK_KEY ?? "",
      },
      body: JSON.stringify({
        kind: "call",
        secret: process.env.LEADS_WEBHOOK_KEY ?? "",
        name: "Phone call",
        whatsapp: call.from,
        business: call.business ?? "",
        need: call.need ?? "",
        message: [
          call.transcript ? `Transcript: ${call.transcript}` : "",
          call.timeline ? `Timeline: ${call.timeline}` : "",
          call.duration ? `Duration seconds: ${call.duration}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
        source: "phone call",
        interest: "project",
        consent: false,
        receivedAt: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
