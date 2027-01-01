import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  Mail,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import { Link } from "wouter";
import { BRAND } from "@/data/content";
import {
  AGENTS,
  LIMITS,
  buildColdEmail,
  buildFollowUp,
  buildWarmReply,
  buildWhatsAppCold,
  dailyPlan,
  phoneIntl,
  scoreLead,
  scoutPlan,
  wordCount,
  type FollowUpKind,
  type LeadLike,
} from "@/lib/salesTeam";
import { Seo, Reveal } from "@/components/site/Layout";

/**
 * The owner's sales console — /sales-team (unlisted, noindex, not in the
 * sitemap or the nav; bookmark it).
 *
 * Every tool runs locally from `client/src/lib/salesTeam.ts`, so the team
 * works the moment the page opens: paste a lead, get a score, an offer match
 * and a ready-to-send reply. If a model key is set in Vercel, "Polish with
 * the model" sends the same input to /api/team and swaps in the model's
 * wording — after the same checks the API applies. If TEAM_SECRET is set,
 * paste it once below; it stays in this browser only.
 *
 * Sending stays human. The buttons build wa.me links and copy text; you
 * press send in WhatsApp or Zoho. Daily counters (this browser's storage)
 * enforce the playbook caps before another draft is marked sent.
 */

type Tab = "qualify" | "outreach" | "scout" | "today";
type Counters = { day: string; whatsapp: number; email: number };

const todayKey = () => new Date().toISOString().slice(0, 10);

function loadCounters(): Counters {
  try {
    const raw = localStorage.getItem("easywurld-team-counters");
    if (raw) {
      const c = JSON.parse(raw) as Counters;
      if (c.day === todayKey()) return c;
    }
  } catch {
    /* storage unavailable — counters just start at zero */
  }
  return { day: todayKey(), whatsapp: 0, email: 0 };
}

async function copyText(text: string, setDone: (v: boolean) => void) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  setDone(true);
  setTimeout(() => setDone(false), 1800);
}

function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={() => void copyText(text, setDone)}
    >
      {done ? <Check size={16} /> : <Copy size={16} />}{" "}
      {done ? "Copied" : label}
    </button>
  );
}

const preStyle: React.CSSProperties = {
  whiteSpace: "pre-wrap",
  background: "var(--white)",
  border: "1px solid var(--line)",
  borderRadius: 4,
  padding: 16,
  fontSize: "var(--t-sm)",
  lineHeight: 1.55,
  margin: "10px 0 14px",
};

export default function SalesTeam() {
  const [tab, setTab] = useState<Tab>("qualify");
  const [counters, setCounters] = useState<Counters>(() => loadCounters());
  const [apiStatus, setApiStatus] = useState<string>("Checking the AI team…");
  const [teamKey, setTeamKey] = useState(
    () => localStorage.getItem("easywurld-team-secret") ?? ""
  );

  useEffect(() => {
    const meta = document.head.querySelector('meta[name="robots"]');
    meta?.setAttribute("content", "noindex,nofollow");
    let live = true;
    fetch("/api/team")
      .then(r => r.json())
      .then((d: { configured?: boolean; secretProtected?: boolean }) => {
        if (!live) return;
        setApiStatus(
          d.configured
            ? "Model connected. Drafts are polished by the model, inside the playbook limits."
            : "Rules mode. Scoring and drafts run now; add a free MODEL_API_KEY in Vercel to let a model phrase them."
        );
      })
      .catch(
        () =>
          live &&
          setApiStatus(
            "Rules mode (local). The team endpoint is not reachable from here."
          )
      );
    return () => {
      live = false;
    };
  }, []);

  const saveCounters = (c: Counters) => {
    setCounters(c);
    try {
      localStorage.setItem("easywurld-team-counters", JSON.stringify(c));
    } catch {
      /* ignore */
    }
  };
  const markSent = (channel: "whatsapp" | "email") =>
    saveCounters({ ...counters, [channel]: counters[channel] + 1 });

  const fetchTeam = async (agent: string, input: Record<string, unknown>) => {
    const res = await fetch("/api/team", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(teamKey ? { "x-team-secret": teamKey } : {}),
      },
      body: JSON.stringify({ agent, input }),
    });
    const data = (await res.json()) as {
      text?: string;
      mode?: string;
      error?: string;
    };
    if (!res.ok)
      throw new Error(data.error ?? "The team endpoint did not answer.");
    return data;
  };

  /* ---------------------------------------------------------- qualify tab */
  const [lead, setLead] = useState<LeadLike>({
    name: "",
    business: "",
    trade: "",
    email: "",
    whatsapp: "",
    need: "",
    message: "",
    link: "",
    timeline: "",
    source: "sales-team console",
  });
  const [observedForWarm, setObservedForWarm] = useState("");
  const [senderName, setSenderName] = useState("");
  const [polishedWa, setPolishedWa] = useState<string | null>(null);
  const [polishError, setPolishError] = useState("");

  const qual = useMemo(() => scoreLead(lead), [lead]);
  const warm = useMemo(
    () => buildWarmReply({ ...lead, senderName, observed: observedForWarm }),
    [lead, senderName, observedForWarm]
  );
  const leadWa = phoneIntl(lead.whatsapp ?? "");
  const waLink = (text: string) =>
    leadWa
      ? `https://wa.me/${leadWa}?text=${encodeURIComponent(text)}`
      : `${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;

  const polishQual = async () => {
    setPolishError("");
    try {
      const r = await fetchTeam("qualifier", {
        lead: { ...lead, senderName, observed: observedForWarm },
      });
      if (r.text) setPolishedWa(r.text);
      else
        setPolishError(
          "No polished draft came back. The rules draft below is ready to send."
        );
    } catch (e) {
      setPolishError(
        e instanceof Error ? e.message : "Polish failed. The rules draft works."
      );
    }
  };

  /* --------------------------------------------------------- outreach tab */
  const [out, setOut] = useState({
    mode: "cold" as "cold" | "warm" | "followup",
    channel: "whatsapp" as "whatsapp" | "email",
    kind: "warm-day3" as FollowUpKind,
    sent: 0,
    contact: "",
    business: "",
    trade: "",
    siteOrPage: "",
    observed: "",
    verb: "",
  });
  const [polishedOut, setPolishedOut] = useState<string | null>(null);

  const outDraft = useMemo(() => {
    if (out.mode === "followup")
      return buildFollowUp({
        kind: out.kind,
        contact: out.contact,
        business: out.business,
        observed: out.observed,
        sent: out.sent,
        senderName,
      });
    if (out.mode === "warm")
      return buildWarmReply({
        name: out.contact,
        business: out.business,
        link: out.siteOrPage,
        need: out.business ? `${out.business}` : "your message",
        observed: out.observed,
        senderName,
      })[out.channel];
    return out.channel === "email"
      ? buildColdEmail({
          senderName,
          contact: out.contact,
          business: out.business,
          observed: out.observed,
          verb: out.verb,
        })
      : buildWhatsAppCold({
          senderName,
          contact: out.contact,
          business: out.business,
          trade: out.trade,
          siteOrPage: out.siteOrPage,
          observed: out.observed,
        });
  }, [out, senderName]);

  const polishOut = async () => {
    setPolishError("");
    try {
      const r = await fetchTeam(
        out.mode === "followup" ? "followup" : "writer",
        out.mode === "followup"
          ? {
              kind: out.kind,
              contact: out.contact,
              business: out.business,
              observed: out.observed,
              sent: out.sent,
              senderName,
            }
          : {
              channel: out.channel,
              contact: out.contact,
              business: out.business,
              trade: out.trade,
              siteOrPage: out.siteOrPage,
              observed: out.observed,
              verb: out.verb,
              senderName,
            }
      );
      if (r.text) setPolishedOut(r.text);
    } catch (e) {
      setPolishError(e instanceof Error ? e.message : "Polish failed.");
    }
  };

  const outChannel: "whatsapp" | "email" =
    out.mode === "followup"
      ? out.kind === "whatsapp-day4"
        ? "whatsapp"
        : "email"
      : out.channel;
  const capLeft =
    outChannel === "whatsapp"
      ? LIMITS.whatsappPerDay - counters.whatsapp
      : LIMITS.emailPerDay - counters.email;

  /* ------------------------------------------------------------ scout tab */
  const [scoutIn, setScoutIn] = useState({ trade: "", area: "" });
  const scout = useMemo(
    () => scoutPlan(scoutIn.trade, scoutIn.area),
    [scoutIn]
  );

  /* ------------------------------------------------------------ today tab */
  const [day, setDay] = useState({
    repliesWaiting: 0,
    followUpsDue: 0,
    reviewsToSend: 0,
  });
  const plan = useMemo(
    () =>
      dailyPlan({
        ...day,
        whatsappSentToday: counters.whatsapp,
        emailSentToday: counters.email,
      }),
    [day, counters]
  );
  const planMinutes = plan.reduce((n, s) => n + s.minutes, 0);

  const setLeadField =
    (k: keyof LeadLike) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setLead(p => ({ ...p, [k]: e.target.value }));

  return (
    <>
      <Seo
        title="Sales team console — Easywurld"
        description="The Easywurld AI sales team: qualify leads, draft outreach inside the playbook limits, scout one trade and area, and run the daily thirty minutes."
        path="/sales-team"
      />

      <section style={{ paddingBottom: 16 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Owner console · bookmark this page</p>
            <h1 style={{ maxWidth: "22ch" }}>The sales team, at work.</h1>
            <p className="lead" style={{ maxWidth: "60ch", marginTop: 16 }}>
              Five specialists and a manager, running on the same facts and
              limits as the playbooks. Paste a lead or a business. Get a score,
              the right offer, and a draft you can send in one tap. Nothing
              sends itself — you press send.
            </p>
            <p className="hint" style={{ marginTop: 10 }}>
              <Clock size={14} style={{ verticalAlign: "-2px" }} /> {apiStatus}
            </p>
          </Reveal>

          <div className="grid-3" style={{ marginTop: 28 }}>
            {AGENTS.map(a => (
              <div className="card" key={a.id} style={{ padding: 18 }}>
                <p className="eyebrow">{a.name}</p>
                <p style={{ fontSize: "var(--t-sm)", lineHeight: 1.5 }}>
                  {a.job}
                </p>
                <p className="hint" style={{ marginTop: 8 }}>
                  {a.runs} <br /> Limit: {a.limit}
                </p>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ marginTop: 20, alignItems: "end" }}>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="team-key">
                Team key (only if TEAM_SECRET is set in Vercel)
              </label>
              <input
                id="team-key"
                type="password"
                autoComplete="off"
                placeholder="Leave blank in rules mode"
                value={teamKey}
                onChange={e => {
                  setTeamKey(e.target.value);
                  try {
                    localStorage.setItem(
                      "easywurld-team-secret",
                      e.target.value
                    );
                  } catch {
                    /* ignore */
                  }
                }}
              />
            </div>
            <p className="hint">
              WhatsApp today: {counters.whatsapp}/{LIMITS.whatsappPerDay} ·
              Email today: {counters.email}/{LIMITS.emailPerDay} · Counters
              reset each day.
            </p>
          </div>

          <div
            className="filters"
            style={{ marginTop: 22 }}
            role="tablist"
            aria-label="Sales tools"
          >
            {(
              [
                ["qualify", "1 · Qualify a lead"],
                ["outreach", "2 · Write outreach"],
                ["scout", "3 · Scout a trade & area"],
                ["today", "4 · Today’s 30 minutes"],
              ] as [Tab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={tab === id ? "on" : ""}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="hint" style={{ marginTop: 4 }}>
            Your name on every draft:{" "}
            <input
              aria-label="Your name for drafts"
              placeholder="e.g. Chidera"
              value={senderName}
              onChange={e => setSenderName(e.target.value)}
              style={{
                border: "1px solid var(--line)",
                borderRadius: 2,
                padding: "4px 8px",
                maxWidth: 180,
              }}
            />
          </p>
          {polishError && (
            <p
              role="alert"
              className="hint"
              style={{ color: "#9b2c2c", marginTop: 8 }}
            >
              {polishError}
            </p>
          )}
        </div>
      </section>

      {tab === "qualify" && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap grid-2" style={{ alignItems: "start" }}>
            <form onSubmit={e => e.preventDefault()}>
              <div className="field">
                <label htmlFor="q-name">Name</label>
                <input
                  id="q-name"
                  value={lead.name ?? ""}
                  onChange={setLeadField("name")}
                  placeholder="Adaeze Bello"
                />
              </div>
              <div className="field">
                <label htmlFor="q-biz">Business + trade</label>
                <input
                  id="q-biz"
                  value={lead.business ?? ""}
                  onChange={setLeadField("business")}
                  placeholder="Bello Skincare — beauty products"
                />
              </div>
              <div className="field">
                <label htmlFor="q-wa">WhatsApp number</label>
                <input
                  id="q-wa"
                  value={lead.whatsapp ?? ""}
                  onChange={setLeadField("whatsapp")}
                  placeholder="0803 000 0000"
                />
              </div>
              <div className="field">
                <label htmlFor="q-email">Email</label>
                <input
                  id="q-email"
                  type="email"
                  value={lead.email ?? ""}
                  onChange={setLeadField("email")}
                  placeholder="adaeze@example.com"
                />
              </div>
              <div className="field">
                <label htmlFor="q-link">Website or social link</label>
                <input
                  id="q-link"
                  value={lead.link ?? ""}
                  onChange={setLeadField("link")}
                  placeholder="@belloskincare or https://…"
                />
              </div>
              <div className="field">
                <label htmlFor="q-need">What do they need?</label>
                <textarea
                  id="q-need"
                  rows={3}
                  value={`${lead.need ?? ""}`}
                  onChange={setLeadField("need")}
                  placeholder="Homepage is unclear; people leave without asking the price."
                />
              </div>
              <div className="field">
                <label htmlFor="q-msg">
                  Their message (paste the form or chat)
                </label>
                <textarea
                  id="q-msg"
                  rows={4}
                  value={lead.message ?? ""}
                  onChange={setLeadField("message")}
                  placeholder="Paste what they actually said…"
                />
              </div>
              <div className="field">
                <label htmlFor="q-time">
                  Timeline words (if they gave any)
                </label>
                <input
                  id="q-time"
                  value={lead.timeline ?? ""}
                  onChange={setLeadField("timeline")}
                  placeholder="this week / next month / not sure"
                />
              </div>
              <div className="field">
                <label htmlFor="q-obs">
                  One true thing you saw (optional, for the reply)
                </label>
                <input
                  id="q-obs"
                  value={observedForWarm}
                  onChange={e => setObservedForWarm(e.target.value)}
                  placeholder="the price list opens as a photo"
                />
              </div>
            </form>

            <div aria-live="polite">
              <p className="eyebrow">Qualifier verdict</p>
              <h2 style={{ fontSize: "var(--t-xl)" }}>
                {qual.score}/100 · {qual.tier}
              </h2>
              <p style={{ marginTop: 8 }}>{qual.action}</p>
              <p className="hint" style={{ marginTop: 6 }}>
                Sheet status: <strong>{qual.sheetStatus}</strong>
                {qual.matchedService && (
                  <> · Service fit: {qual.matchedService.plain}</>
                )}
              </p>
              <ul
                style={{
                  marginTop: 10,
                  fontSize: "var(--t-sm)",
                  lineHeight: 1.6,
                }}
              >
                {qual.reasons.map(r => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {qual.matchedOffer && (
                <p style={{ marginTop: 12 }}>
                  Offer match:{" "}
                  <Link href={qual.matchedOffer.url} className="textlink">
                    {qual.matchedOffer.name}
                  </Link>{" "}
                  — ₦{qual.matchedOffer.price.toLocaleString()}.{" "}
                  {qual.matchedOffer.tagline}
                </p>
              )}
              {qual.nextQuestions.length > 0 && (
                <>
                  <p className="eyebrow" style={{ marginTop: 16 }}>
                    Ask next
                  </p>
                  <ol style={{ fontSize: "var(--t-sm)", lineHeight: 1.6 }}>
                    {qual.nextQuestions.map(q => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </>
              )}

              <p className="eyebrow" style={{ marginTop: 20 }}>
                WhatsApp reply — ready to send (
                {wordCount(polishedWa ?? warm.whatsapp.text)} words)
              </p>
              <pre style={preStyle}>{polishedWa ?? warm.whatsapp.text}</pre>
              <p style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a
                  className="btn btn-wa"
                  href={waLink(polishedWa ?? warm.whatsapp.text)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} /> Open in WhatsApp
                </a>
                <CopyButton
                  text={polishedWa ?? warm.whatsapp.text}
                  label="Copy reply"
                />
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => void polishQual()}
                >
                  <Send size={16} /> Polish with the model
                </button>
              </p>

              <p className="eyebrow" style={{ marginTop: 20 }}>
                Email reply — ready to send ({warm.email.words} words)
              </p>
              <p className="hint">Subject: {warm.email.subject}</p>
              <pre style={preStyle}>{warm.email.text}</pre>
              <CopyButton
                text={`Subject: ${warm.email.subject}\n\n${warm.email.text}`}
                label="Copy email"
              />
            </div>
          </div>
        </section>
      )}

      {tab === "outreach" && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap grid-2" style={{ alignItems: "start" }}>
            <form onSubmit={e => e.preventDefault()}>
              <div className="field">
                <label htmlFor="o-mode">Kind of message</label>
                <select
                  id="o-mode"
                  value={out.mode}
                  onChange={e => {
                    setOut(p => ({
                      ...p,
                      mode: e.target.value as typeof out.mode,
                    }));
                    setPolishedOut(null);
                  }}
                >
                  <option value="cold">
                    Cold — first touch to a business you found
                  </option>
                  <option value="warm">
                    Warm — reply to someone who contacted you
                  </option>
                  <option value="followup">
                    Follow-up — day 3 / 4 / 10, inside the cap
                  </option>
                </select>
              </div>
              {out.mode !== "followup" && (
                <div className="field">
                  <label htmlFor="o-channel">Channel</label>
                  <select
                    id="o-channel"
                    value={out.channel}
                    onChange={e => {
                      setOut(p => ({
                        ...p,
                        channel: e.target.value as "whatsapp" | "email",
                      }));
                      setPolishedOut(null);
                    }}
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </div>
              )}
              {out.mode === "followup" && (
                <>
                  <div className="field">
                    <label htmlFor="o-kind">Which follow-up?</label>
                    <select
                      id="o-kind"
                      value={out.kind}
                      onChange={e => {
                        setOut(p => ({
                          ...p,
                          kind: e.target.value as FollowUpKind,
                        }));
                        setPolishedOut(null);
                      }}
                    >
                      <option value="warm-day3">Warm · day 3 (value)</option>
                      <option value="warm-day10">
                        Warm · day 10 (close — last one)
                      </option>
                      <option value="cold-day4">
                        Cold email · day 4 (one line)
                      </option>
                      <option value="whatsapp-day4">
                        Cold WhatsApp · day 4 (once)
                      </option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="o-sent">
                      Messages already sent in this thread
                    </label>
                    <input
                      id="o-sent"
                      type="number"
                      min={0}
                      max={5}
                      value={out.sent}
                      onChange={e =>
                        setOut(p => ({ ...p, sent: Number(e.target.value) }))
                      }
                    />
                  </div>
                </>
              )}
              <div className="field">
                <label htmlFor="o-contact">Contact first name</label>
                <input
                  id="o-contact"
                  value={out.contact}
                  onChange={e =>
                    setOut(p => ({ ...p, contact: e.target.value }))
                  }
                  placeholder="Adaeze"
                />
              </div>
              <div className="field">
                <label htmlFor="o-biz">Business name</label>
                <input
                  id="o-biz"
                  value={out.business}
                  onChange={e =>
                    setOut(p => ({ ...p, business: e.target.value }))
                  }
                  placeholder="Bello Skincare"
                />
              </div>
              {out.channel === "whatsapp" && out.mode === "cold" && (
                <div className="field">
                  <label htmlFor="o-trade">Trade</label>
                  <input
                    id="o-trade"
                    value={out.trade}
                    onChange={e =>
                      setOut(p => ({ ...p, trade: e.target.value }))
                    }
                    placeholder="skincare"
                  />
                </div>
              )}
              <div className="field">
                <label htmlFor="o-site">Site or page you opened</label>
                <input
                  id="o-site"
                  value={out.siteOrPage}
                  onChange={e =>
                    setOut(p => ({ ...p, siteOrPage: e.target.value }))
                  }
                  placeholder="their Instagram page / website"
                />
              </div>
              <div className="field">
                <label htmlFor="o-obs">The one true thing you saw *</label>
                <textarea
                  id="o-obs"
                  rows={3}
                  value={out.observed}
                  onChange={e =>
                    setOut(p => ({ ...p, observed: e.target.value }))
                  }
                  placeholder="There is no price on any item, and ordering is by DM only."
                />
                <span className="hint">
                  * Required for cold outreach. No true thing, no message — the
                  Writer refuses.
                </span>
              </div>
              {out.channel === "email" && out.mode === "cold" && (
                <div className="field">
                  <label htmlFor="o-verb">
                    Deciding where to… (eat / buy / book)
                  </label>
                  <input
                    id="o-verb"
                    value={out.verb}
                    onChange={e =>
                      setOut(p => ({ ...p, verb: e.target.value }))
                    }
                    placeholder="buy"
                  />
                </div>
              )}
            </form>

            <div aria-live="polite">
              <p className="eyebrow">Writer draft · {outChannel}</p>
              {outDraft.ok ? (
                <>
                  {outDraft.subject && (
                    <p className="hint">Subject: {outDraft.subject}</p>
                  )}
                  <pre style={preStyle}>{polishedOut ?? outDraft.text}</pre>
                  <p className="hint">
                    {wordCount(polishedOut ?? outDraft.text)} words
                    {outDraft.note ? ` · ${outDraft.note}` : ""} ·{" "}
                    {capLeft > 0
                      ? `${capLeft} ${outChannel} sends left today.`
                      : `Daily cap reached for ${outChannel}. Stop for today — the cap protects the number and the domain.`}
                  </p>
                  <p
                    style={{
                      display: "flex",
                      gap: 10,
                      flexWrap: "wrap",
                      marginTop: 12,
                    }}
                  >
                    <CopyButton
                      text={
                        outDraft.subject
                          ? `Subject: ${outDraft.subject}\n\n${polishedOut ?? outDraft.text}`
                          : (polishedOut ?? outDraft.text)
                      }
                      label="Copy draft"
                    />
                    {outChannel === "whatsapp" && (
                      <a
                        className="btn btn-wa"
                        href={`${BRAND.whatsapp}?text=${encodeURIComponent(polishedOut ?? outDraft.text)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle size={17} /> Open in WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => void polishOut()}
                    >
                      <Send size={16} /> Polish with the model
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      disabled={capLeft <= 0}
                      onClick={() => markSent(outChannel)}
                    >
                      <Check size={16} /> Mark sent ({counters[outChannel]}/
                      {outChannel === "whatsapp"
                        ? LIMITS.whatsappPerDay
                        : LIMITS.emailPerDay}
                      )
                    </button>
                  </p>
                </>
              ) : (
                <>
                  <pre style={preStyle}>{outDraft.note}</pre>
                  <ul style={{ fontSize: "var(--t-sm)", lineHeight: 1.6 }}>
                    {(outDraft.missing ?? []).map(m => (
                      <li key={m}>Missing: {m}</li>
                    ))}
                  </ul>
                </>
              )}
              <p className="hint" style={{ marginTop: 14 }}>
                <Mail size={14} style={{ verticalAlign: "-2px" }} /> Warm
                replies: within a day, {LIMITS.warmFollowupsMax} follow-ups at
                most. Cold: {LIMITS.coldEmailsMax} emails or{" "}
                {LIMITS.whatsappPerDay} WhatsApp messages a day, then stop. The
                full rules are in <code>docs/whatsapp-playbook.md</code> and{" "}
                <code>docs/email-playbook.md</code> in this repo.
              </p>
            </div>
          </div>
        </section>
      )}

      {tab === "scout" && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap grid-2" style={{ alignItems: "start" }}>
            <form onSubmit={e => e.preventDefault()}>
              <div className="field">
                <label htmlFor="s-trade">Trade (one per day)</label>
                <input
                  id="s-trade"
                  value={scoutIn.trade}
                  onChange={e =>
                    setScoutIn(p => ({ ...p, trade: e.target.value }))
                  }
                  placeholder="restaurant"
                />
              </div>
              <div className="field">
                <label htmlFor="s-area">Area</label>
                <input
                  id="s-area"
                  value={scoutIn.area}
                  onChange={e =>
                    setScoutIn(p => ({ ...p, area: e.target.value }))
                  }
                  placeholder="Lekki"
                />
              </div>
              <p className="hint">
                The Scout plans the search. You open each business and note one
                true thing — that is what makes the outreach work, and two
                minutes of looking beats any automation.
              </p>
            </form>
            <div aria-live="polite">
              <p className="eyebrow">
                Scout plan · {scout.trade} in {scout.area}
              </p>
              <p
                style={{
                  marginTop: 10,
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <a
                  className="btn btn-solid"
                  href={scout.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Search size={17} /> Open in Google Maps
                </a>
              </p>
              <p className="hint" style={{ marginTop: 12 }}>
                Searches to run:
              </p>
              <ul style={{ fontSize: "var(--t-sm)", lineHeight: 1.6 }}>
                {scout.queries.map(q => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
              <p className="eyebrow" style={{ marginTop: 16 }}>
                For each business
              </p>
              <ol style={{ fontSize: "var(--t-sm)", lineHeight: 1.6 }}>
                {scout.checklist.map(c => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
              <p className="eyebrow" style={{ marginTop: 16 }}>
                Leave alone
              </p>
              <ul style={{ fontSize: "var(--t-sm)", lineHeight: 1.6 }}>
                {scout.disqualify.map(c => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="hint" style={{ marginTop: 12 }}>
                {scout.sheetRowHint}
              </p>
              <CopyButton
                text={`Outreach row — ${scout.trade} · ${scout.area}\nDate\tBusiness\tTrade\tArea\tContact\tEmail\tWhat I saw\tEmails sent\tLast contact\tReply\tStatus\tNotes\n\t\t${scout.trade}\t${scout.area}\t\t\t\t0\t\t\tNew\t`}
                label="Copy sheet row starter"
              />
            </div>
          </div>
        </section>
      )}

      {tab === "today" && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap grid-2" style={{ alignItems: "start" }}>
            <form onSubmit={e => e.preventDefault()}>
              <div className="field">
                <label htmlFor="d-replies">Replies waiting</label>
                <input
                  id="d-replies"
                  type="number"
                  min={0}
                  value={day.repliesWaiting}
                  onChange={e =>
                    setDay(p => ({
                      ...p,
                      repliesWaiting: Number(e.target.value),
                    }))
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="d-follow">Follow-ups due today</label>
                <input
                  id="d-follow"
                  type="number"
                  min={0}
                  value={day.followUpsDue}
                  onChange={e =>
                    setDay(p => ({
                      ...p,
                      followUpsDue: Number(e.target.value),
                    }))
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="d-reviews">
                  Free checks promised / to send
                </label>
                <input
                  id="d-reviews"
                  type="number"
                  min={0}
                  value={day.reviewsToSend}
                  onChange={e =>
                    setDay(p => ({
                      ...p,
                      reviewsToSend: Number(e.target.value),
                    }))
                  }
                />
              </div>
              <p className="hint">
                Sent today so far: WhatsApp {counters.whatsapp}/
                {LIMITS.whatsappPerDay} · Email {counters.email}/
                {LIMITS.emailPerDay}.{" "}
                <button
                  type="button"
                  className="textlink"
                  onClick={() =>
                    saveCounters({ day: todayKey(), whatsapp: 0, email: 0 })
                  }
                >
                  Reset counters
                </button>
              </p>
            </form>
            <div aria-live="polite">
              <p className="eyebrow">
                Manager plan · about {planMinutes} minutes
              </p>
              <ol
                style={{
                  marginTop: 12,
                  lineHeight: 1.5,
                  fontSize: "var(--t-sm)",
                }}
              >
                {plan.map(s => (
                  <li key={s.title} style={{ marginBottom: 12 }}>
                    <strong>{s.title}</strong> — {s.body}
                  </li>
                ))}
              </ol>
              <p className="hint">
                Count weekly, not by opens: replies per 20 sent · checks sent ·
                jobs won. Under one reply per 20 means the first line or the
                targeting is wrong — fix that, not the volume.
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
