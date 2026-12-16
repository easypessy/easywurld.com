import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/content";
import { LEAD_COPY } from "@/data/leads";
import { rememberLeadSubmitted } from "@/lib/leadStore";

type Variant = "card" | "brief" | "review" | "footer";

export type LeadFormProps = {
  /** Where this form lives. Written into the sheet, so say something useful. */
  source: string;
  /** What the person is being asked for: project, review or newsletter. */
  interest: "project" | "review" | "newsletter";
  variant?: Variant;
  /** Brief asks the full set of questions; the card asks the minimum. */
  askBusiness?: boolean;
  askMessage?: boolean;
  askLink?: boolean;
  /** When given, "what do you need help with" becomes a select. */
  needOptions?: readonly string[];
  submitLabel?: string;
  /** Called after a successful save, so a parent card can close itself. */
  onSaved?: () => void;
};

const EMAILISH = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const readUtm = () => {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  return {
    source: p.get("utm_source") ?? "",
    medium: p.get("utm_medium") ?? "",
    campaign: p.get("utm_campaign") ?? "",
  };
};

/** Meta Pixel's standard "Lead" event, if the pixel loaded. */
function trackLead(interest: string) {
  const w = window as unknown as { fbq?: (...args: unknown[]) => void };
  w.fbq?.("track", "Lead", { content_category: interest });
}

export default function LeadForm({
  source,
  interest,
  variant = "card",
  askBusiness = false,
  askMessage = false,
  askLink = false,
  needOptions,
  submitLabel,
  onSaved,
}: LeadFormProps) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  /* "saved" means a row exists in the sheet. "handoff" means it did not reach
     the sheet, so we send the person to WhatsApp with the message written. */
  const [delivery, setDelivery] = useState<"saved" | "handoff">("saved");
  const [handoff, setHandoff] = useState("");
  const [error, setError] = useState("");
  /* Labels are human ("free review page"); ids must not contain whitespace. */
  const uid = source.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const shownAt = useRef(Date.now());
  const nameRef = useRef<HTMLInputElement>(null);
  const f = LEAD_COPY.fields;

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const waText = useMemo(
    () =>
      encodeURIComponent(
        "Hello Easywurld, I just sent my details through your website. I'd like the free 3-point website review."
      ),
    []
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (get("company")) {
      // Honeypot. A bot filled a field it cannot see.
      setState("done");
      return;
    }

    const name = get("name");
    const email = get("email");
    const whatsapp = get("whatsapp");

    if (name.length < 2) return setError(LEAD_COPY.errors.name);
    if (!EMAILISH.test(email)) return setError(LEAD_COPY.errors.email);
    if (whatsapp && whatsapp.replace(/\D/g, "").length < 7)
      return setError(LEAD_COPY.errors.whatsapp);
    if (data.get("consent") !== "on") return setError(LEAD_COPY.errors.consent);

    setError("");
    setState("sending");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          business: get("business"),
          need: get("need"),
          message: get("message"),
          link: get("link"),
          source,
          interest,
          consent: true,
          page: window.location.pathname + window.location.search,
          referrer: document.referrer,
          utm: readUtm(),
          elapsed: Date.now() - shownAt.current,
          company: "",
        }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        stored?: boolean;
        reason?: string;
      };

      if (!res.ok || json.ok === false) {
        setError(json.error ?? LEAD_COPY.errors.network);
        setState("idle");
        return;
      }

      rememberLeadSubmitted();
      trackLead(interest);

      /* The endpoint answers ok:true even when the spreadsheet webhook is not
         configured (see docs/leads-sheet-webhook.md). Do not tell someone their
         details are in when they are not: hand them to WhatsApp with the same
         message, so the lead still exists somewhere a person will read. */
      if (json.stored === false) {
        setDelivery("handoff");
        setHandoff(
          [
            "Hello Easywurld, I just filled the form on your website.",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            whatsapp ? `WhatsApp: ${whatsapp}` : "",
            get("business") ? `Business: ${get("business")}` : "",
            get("need") ? `Needs help with: ${get("need")}` : "",
            get("link") ? `Link: ${get("link")}` : "",
            get("message") ? `Message: ${get("message")}` : "",
          ]
            .filter(Boolean)
            .join("\n")
        );
        console.warn(
          "[easywurld] lead not stored:",
          json.reason ?? "unknown",
          "— set LEADS_WEBHOOK_URL and LEADS_WEBHOOK_KEY in Vercel."
        );
      } else {
        setDelivery("saved");
      }

      setState("done");
      form.reset();
      onSaved?.();
    } catch {
      setError(LEAD_COPY.errors.network);
      setState("idle");
    }
  }

  if (state === "done") {
    if (delivery === "handoff") {
      const text = encodeURIComponent(handoff);
      return (
        <div className="lead-done" role="status" aria-live="polite">
          <span
            className="lead-done-mark lead-done-mark-alt"
            aria-hidden="true"
          >
            <MessageCircle size={18} />
          </span>
          <div>
            <p className="lead-done-title">{LEAD_COPY.handoff.title}</p>
            <p className="lead-done-body">{LEAD_COPY.handoff.body}</p>
            <a
              className="btn btn-wa"
              href={`${BRAND.whatsapp}?text=${text}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 14 }}
            >
              <MessageCircle size={17} /> {LEAD_COPY.handoff.whatsapp}
            </a>
            <p style={{ marginTop: 10 }}>
              <a
                className="textlink"
                href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                  "Enquiry from the website"
                )}&body=${text}`}
              >
                {LEAD_COPY.handoff.email}
              </a>
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="lead-done" role="status" aria-live="polite">
        <span className="lead-done-mark" aria-hidden="true">
          <Check size={18} />
        </span>
        <div>
          <p className="lead-done-title">{LEAD_COPY.sent.title}</p>
          <p className="lead-done-body">{LEAD_COPY.sent.body}</p>
          <a
            className="btn btn-wa"
            href={`${BRAND.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: 14 }}
          >
            <MessageCircle size={17} /> {LEAD_COPY.sent.whatsapp}
          </a>
        </div>
      </div>
    );
  }

  const compact = variant === "card" || variant === "footer";

  return (
    <form
      onSubmit={submit}
      className={`lead-form lead-form-${variant}`}
      noValidate
    >
      {/* Honeypot — hidden from people, ignored by screen readers. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`company-${uid}`}>Company</label>
        <input
          id={`company-${uid}`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={compact ? "lead-grid" : undefined}>
        <div className="field">
          <label htmlFor={`name-${uid}`}>{f.name.label}</label>
          <input
            ref={nameRef}
            id={`name-${uid}`}
            name="name"
            required
            autoComplete="name"
            placeholder={f.name.placeholder}
          />
        </div>

        <div className="field">
          <label htmlFor={`email-${uid}`}>{f.email.label}</label>
          <input
            id={`email-${uid}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder={f.email.placeholder}
          />
        </div>

        <div className="field">
          <label htmlFor={`whatsapp-${uid}`}>{f.whatsapp.label}</label>
          <input
            id={`whatsapp-${uid}`}
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={f.whatsapp.placeholder}
          />
          {variant !== "footer" && (
            <span className="hint">{f.whatsapp.hint}</span>
          )}
        </div>

        {askBusiness && (
          <div className="field">
            <label htmlFor={`business-${uid}`}>{f.business.label}</label>
            <input
              id={`business-${uid}`}
              name="business"
              autoComplete="organization"
              placeholder={f.business.placeholder}
            />
          </div>
        )}

        {variant === "brief" && (
          <div className="field">
            <label htmlFor={`need-${uid}`}>{f.need.label}</label>
            {needOptions ? (
              <select
                id={`need-${uid}`}
                name="need"
                defaultValue={needOptions[0]}
              >
                {needOptions.map(option => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                id={`need-${uid}`}
                name="need"
                placeholder="Website, SEO, WhatsApp follow-up…"
              />
            )}
          </div>
        )}

        {(variant === "review" || askLink) && (
          <div className="field">
            <label htmlFor={`link-${uid}`}>{f.link.label}</label>
            <input
              id={`link-${uid}`}
              name="link"
              placeholder={f.link.placeholder}
            />
          </div>
        )}

        {askMessage && (
          <div className="field">
            <label htmlFor={`message-${uid}`}>{f.message.label}</label>
            <textarea
              id={`message-${uid}`}
              name="message"
              rows={variant === "brief" ? 4 : 3}
              placeholder={f.message.placeholder}
            />
          </div>
        )}
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>{f.consent.label}</span>
      </label>

      <button
        type="submit"
        className="btn btn-solid"
        disabled={state === "sending"}
        style={{
          width: compact ? "100%" : undefined,
          justifyContent: "center",
        }}
      >
        {state === "sending"
          ? "Sending…"
          : (submitLabel ??
            (interest === "newsletter"
              ? LEAD_COPY.footer.submit
              : LEAD_COPY.card.submit))}
        <ArrowUpRight size={17} />
      </button>

      {error && (
        <p role="alert" className="lead-error">
          {error}
        </p>
      )}
    </form>
  );
}
