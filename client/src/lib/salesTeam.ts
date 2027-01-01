/**
 * The Easywurld sales team — the shared brain, with no React and no secrets.
 *
 * Five specialists and a manager, each with one narrow job:
 *
 *   receptionist  answers on the site chat, qualifies, hands over to WhatsApp
 *   scout         turns "find me restaurants in Lekki" into a search plan
 *   writer        drafts WhatsApp and email outreach from the playbooks
 *   qualifier     scores a lead, picks the next action, matches an offer
 *   followup      day-3 / day-4 / day-10 messages — never past the limit
 *   manager       turns today's numbers into a thirty-minute plan
 *
 * Everything here is deterministic on purpose. The same lead always gets the
 * same score and the same draft, with or without a model key, in tests, in
 * the dashboard and in the API. When a model key is set, `api/_lib/team.ts`
 * may polish the words — it may not change the score, the limits, or invent a
 * fact. The rules that bound every agent live in `docs/ai-sales-team.md` and
 * in the playbooks this file is built from:
 *
 *   docs/whatsapp-playbook.md  (10–15 new WhatsApp numbers a day)
 *   docs/email-playbook.md     (10–25 emails a day, two cold, two follow-ups)
 *   README.md honesty rules    (no client, result or price without evidence)
 *
 * Nothing in here sends a message. A person presses send — that is what keeps
 * the WhatsApp number and the domain alive.
 */
import { OFFERS, OFFER_PRICE, type Offer } from "../data/offers.js";

/* ------------------------------------------------------------------ limits */

/** The caps from the playbooks. Agents refuse or warn past these; they do
 *  not quietly send more. */
export const LIMITS = {
  whatsappPerDay: 15,
  emailPerDay: 25,
  coldEmailsMax: 2,
  warmFollowupsMax: 2,
  whatsappWords: 70,
  coldEmailWords: 120,
  chatWords: 80,
  /** Meta gives each business number 1,000 free service replies a month. */
  whatsappFreePerMonth: 1000,
  /** One spoken turn on a call. Short is not rude; long is unlistenable. */
  callTurnWords: 40,
} as const;

/* ------------------------------------------------------------------ agents */

export type AgentId =
  | "receptionist"
  | "whatsapp"
  | "calls"
  | "scout"
  | "writer"
  | "qualifier"
  | "followup"
  | "manager";

export type Agent = {
  id: AgentId;
  name: string;
  job: string;
  runs: string;
  limit: string;
};

export const AGENTS: Agent[] = [
  {
    id: "receptionist",
    name: "Receptionist",
    job: "Answers visitors on the site chat, asks what business they run, and moves warm chats to WhatsApp or the form.",
    runs: "On the website, whenever someone types a question.",
    limit: "About 80 words. Never quotes a service price.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Desk",
    job: "Answers every inbound WhatsApp chat, day and night: price questions, qualify, book the free check, hand over to a person on request.",
    runs: "On the business WhatsApp number, the moment a message lands.",
    limit: "Inbound is unlimited. Cold outbound stays at the playbook cap.",
  },
  {
    id: "calls",
    name: "Calls Desk",
    job: "Answers calls in a calm spoken voice: three short questions, the price rule, then a callback or a voicemail with the facts captured.",
    runs: "On the answering number and the tap-to-talk button, 24 hours a day.",
    limit: "Short spoken turns. A human takes over on request, or at close.",
  },
  {
    id: "scout",
    name: "Scout",
    job: "Turns one trade and one area into a search plan: where to look, and the one true thing to note about each business.",
    runs: "Before outreach, ten minutes a day.",
    limit: "Finds no one by itself. A person opens each business.",
  },
  {
    id: "writer",
    name: "Writer",
    job: "Drafts the first WhatsApp message and the cold email, from the one true thing you saw. Refuses when there is none.",
    runs: "When the Scout hands over a qualified business.",
    limit: "70 words on WhatsApp, 120 by email. One business per draft.",
  },
  {
    id: "qualifier",
    name: "Qualifier",
    job: "Scores every lead, names the next action, and matches the one ₦5,000 offer or service that fits. Sets the sheet status.",
    runs: "The moment a form or chat lands.",
    limit: "Scores only what the person gave. Missing facts become questions.",
  },
  {
    id: "followup",
    name: "Follow-up",
    job: "Writes the day-3 note, the day-4 nudge and the day-10 close — and stops dead at the limit, or when they say stop.",
    runs: "Each morning, for whoever went quiet.",
    limit: "Two follow-ups warm, two emails cold. Then stop.",
  },
  {
    id: "manager",
    name: "Manager",
    job: "Reads today's counters — replies waiting, follow-ups due, sends left — and writes the thirty-minute plan, replies first.",
    runs: "First thing each working day.",
    limit: "Thirty minutes. Replies outrank new outreach, always.",
  },
];

/* --------------------------------------------------------------- text_util */

export const wordCount = (text: string): number =>
  text.trim() ? text.trim().split(/\s+/).length : 0;

export const firstNameOf = (name = ""): string =>
  name.trim().split(/\s+/)[0] ?? "";

/** Digits only, Nigerian forms normalised the sheet-friendly way. */
export const phoneIntl = (raw = ""): string => {
  const d = raw.replace(/[\s().+-]/g, "");
  if (!/^\d{7,15}$/.test(d)) return "";
  if (d.startsWith("234")) return d;
  if (d.startsWith("0") && d.length === 11) return `234${d.slice(1)}`;
  return d;
};

const EMAILISH = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
export const emailOk = (raw = ""): boolean => EMAILISH.test(raw.trim());

/**
 * Last-line guardrail for anything a model (or a tired human) hands back.
 * Removes the padded openers the playbooks ban, strips emoji, drops any
 * sentence that promises a result, and — for visitor-facing text — takes out
 * the words the chat brief bans, except inside the one offer name that
 * carries them. Prices are checked separately in `api/_lib/team.ts`.
 */
export const guardText = (
  text: string,
  opts: { publicFacing?: boolean } = {}
): string => {
  let out = text;
  // Protect the offer name before scrubbing the banned words from chat copy.
  out = out.replace(/The Everyday AI Prompt Desk/g, "\u0001OFFER7\u0001");
  out = out
    .replace(/i hope this (message |mail )?finds you well/gi, "Good morning")
    .replace(/([\uD83C-\uDBFF][\uDC00-\uDFFF])|[\u2600-\u27BF]/g, "")
    .replace(/\bdelve\b/gi, "look at")
    .replace(/\bunlock\b/gi, "open up")
    .replace(/\bleverage\b/gi, "use")
    .replace(/\bempower\b/gi, "help")
    .replace(/\brevolutioni[sz]e\b/gi, "change");
  if (opts.publicFacing) {
    out = out
      .replace(/\bautomation(s)?\b/gi, "simple system$1")
      .replace(/\bAI\b/g, "smart");
  }
  out = out.replace(/\u0001OFFER7\u0001/g, "The Everyday AI Prompt Desk");
  // No sentence may promise a result the studio cannot evidence.
  out = out
    .split(/(?<=[.!?])\s+/)
    .filter(
      s =>
        !/guarantee[ds]?\s+(you|more|traffic|sales|leads|customers|ranking)/i.test(
          s
        ) && !/will (double|triple) your/i.test(s)
    )
    .join(" ");
  return out
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

/* ------------------------------------------------------------ offer match */

/** Hand-tuned signals per offer slug. Keyword scoring, order matters. */
const OFFER_SIGNALS: Record<string, string[]> = {
  "chat-to-customer-playbook": [
    "whatsapp",
    "dm",
    "dms",
    "instagram message",
    "enquiries pile",
    "reply to customers",
    "follow up chats",
    "follow-up chats",
    "how much replies",
    "messages come in",
    "go cold",
    "lost chats",
    "chat-to-customer",
  ],
  "clear-homepage-blueprint": [
    "homepage",
    "home page",
    "visitors leave",
    "people leave my site",
    "unclear what we do",
    "ten seconds",
    "10 seconds",
    "rewrite my site",
    "website words",
    "first screen",
  ],
  "30-day-content-engine": [
    "content calendar",
    "post ideas",
    "30-day content",
    "social media posts",
    "what to post",
    "blank page every week",
    "content engine",
    "hooks",
  ],
  "one-offer-landing-page-kit": [
    "landing page",
    "sales page",
    "one page",
    "single page",
    "one offer",
    "launch my offer",
    "ads page",
  ],
  "lagos-local-visibility-starter": [
    "google business",
    "google maps",
    "find me on google",
    "local search",
    "google profile",
    "show up on google",
    "search results",
    "local visibility",
  ],
  "clear-message-workbook": [
    "what to say",
    "our message",
    "message is unclear",
    "who to talk to",
    "say it in one sentence",
    "clear message",
    "positioning",
  ],
  "everyday-ai-prompt-desk": [
    "prompts",
    "prompt desk",
    "copy-paste prompts",
    "everyday tasks",
    "write faster",
    "prompt-writing",
  ],
  "proposal-and-report-template-pack": [
    "proposal",
    "quote template",
    "report template",
    "slides",
    "presentation",
    "template pack",
    "proposal pack",
  ],
  "website-launch-and-care-handbook": [
    "new website",
    "build a website",
    "build my site",
    "i need a website",
    "domain",
    "launch my website",
    "website launch",
    "care handbook",
  ],
};

export type OfferMatch = {
  slug: string;
  name: string;
  keyword: string;
  tagline: string;
  price: number;
  url: string;
  score: number;
};

export const matchOffer = (text = ""): OfferMatch | null => {
  const hay = ` ${text.toLowerCase()} `;
  let best: Offer | null = null;
  let bestScore = 0;
  for (const offer of OFFERS) {
    const signals = OFFER_SIGNALS[offer.slug] ?? [];
    let score = 0;
    for (const s of signals) if (hay.includes(s)) score += 2;
    // Word-boundary, not substring — and no heavier than one signal: the
    // MESSAGE keyword alone must not outvote an actual "WhatsApp" problem.
    if (new RegExp(`\\b${offer.keyword.toLowerCase()}\\b`).test(hay))
      score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = offer;
    }
  }
  if (!best || bestScore === 0) return null;
  return {
    slug: best.slug,
    name: best.name,
    keyword: best.keyword,
    tagline: best.tagline,
    price: OFFER_PRICE,
    url: `/offers/${best.slug}`,
    score: bestScore,
  };
};

/** The seven services in plain names, matched the same way. */
const SERVICE_SIGNALS: {
  plain: string;
  category: string;
  signals: string[];
}[] = [
  {
    plain: "A plan for your marketing",
    category: "Digital Marketing",
    signals: [
      "marketing plan",
      "who to sell to",
      "ads",
      "advertising",
      "strategy",
    ],
  },
  {
    plain: "A website that works",
    category: "Web Design",
    signals: ["website", "web design", "site build", "redesign", "new site"],
  },
  {
    plain: "One page that sells one thing",
    category: "Landing Pages",
    signals: ["landing page", "sales page", "one page"],
  },
  {
    plain: "Simple systems",
    category: "Business Systems",
    signals: [
      "whatsapp replies",
      "follow-up system",
      "enquiry desk",
      "systems",
      "follow up",
    ],
  },
  {
    plain: "Posts you can keep up with",
    category: "Social Media",
    signals: ["social media", "instagram", "posts", "content"],
  },
  {
    plain: "The words",
    category: "Copywriting",
    signals: [
      "copywriting",
      "write the words",
      "rewrite",
      "emails",
      "captions",
    ],
  },
  {
    plain: "Reports and slides",
    category: "Reports & Presentations",
    signals: ["report", "slides", "presentation", "deck"],
  },
];

export const matchService = (
  text = ""
): { plain: string; category: string; url: string } | null => {
  const hay = text.toLowerCase();
  let best: (typeof SERVICE_SIGNALS)[number] | null = null;
  let bestScore = 0;
  for (const s of SERVICE_SIGNALS) {
    const score = s.signals.reduce(
      (n, sig) => n + (hay.includes(sig) ? 1 : 0),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  if (!best || bestScore === 0) return null;
  return { plain: best.plain, category: best.category, url: "/services" };
};

/* --------------------------------------------------------------- qualifier */

export type LeadLike = {
  name?: string;
  business?: string;
  trade?: string;
  area?: string;
  email?: string;
  whatsapp?: string;
  need?: string;
  message?: string;
  link?: string;
  timeline?: string;
  source?: string;
};

export type QualScore = {
  score: number; // 0–100
  tier: "Hot" | "Warm" | "Nurture" | "Ask first";
  action: string;
  /** Outreach-tab status word from docs/email-playbook.md. */
  sheetStatus: string;
  missing: string[];
  nextQuestions: string[];
  matchedOffer: OfferMatch | null;
  matchedService: ReturnType<typeof matchService>;
  reasons: string[];
};

const URGENT =
  /\b(today|this week|urgent|asap|now|right away|immediately|next few days)\b/i;
const LATER =
  /\b(next month|later|just checking|exploring|when i have time)\b/i;

export function scoreLead(lead: LeadLike): QualScore {
  const reasons: string[] = [];
  const missing: string[] = [];
  let score = 0;

  if (phoneIntl(lead.whatsapp ?? "")) {
    score += 25;
    reasons.push("WhatsApp number given — the fastest reply path (+25).");
  } else {
    missing.push("a WhatsApp number");
  }

  if (emailOk(lead.email ?? "")) {
    score += 20;
    reasons.push("Readable email given (+20).");
  } else {
    missing.push("a readable email");
  }

  const detail = `${lead.need ?? ""} ${lead.message ?? ""}`.trim();
  if (detail.length >= 20) {
    score += 20;
    reasons.push("Said what is wrong in their own words (+20).");
  } else if (detail.length > 0) {
    score += 8;
    reasons.push("Gave a short need — one more fact would help (+8).");
  } else {
    missing.push("what they need help with");
  }

  if ((lead.link ?? "").trim()) {
    score += 15;
    reasons.push("Sent a site or page to look at (+15).");
  } else {
    missing.push("their website or social link");
  }

  if ((lead.business ?? "").trim() || (lead.trade ?? "").trim()) {
    score += 10;
    reasons.push("Named the business or trade (+10).");
  } else {
    missing.push("the business name and trade");
  }

  const when = `${lead.timeline ?? ""} ${detail}`;
  if (URGENT.test(when)) {
    score += 20;
    reasons.push("Words that say soon (+20).");
  } else if (LATER.test(when)) {
    score += 5;
    reasons.push("Timing sounds later (+5).");
  } else if ((lead.timeline ?? "").trim()) {
    score += 10;
    reasons.push("Gave a timeline (+10).");
  }

  score = Math.min(100, score);
  const text = `${lead.need ?? ""} ${lead.message ?? ""} ${lead.business ?? ""} ${lead.trade ?? ""}`;
  const matchedOffer = matchOffer(text);
  const matchedService = matchService(text);

  const tier: QualScore["tier"] =
    score >= 70
      ? "Hot"
      : score >= 45
        ? "Warm"
        : score >= 25
          ? "Nurture"
          : "Ask first";

  const action =
    tier === "Hot"
      ? "Reply within the hour. Answer their question in one sentence, then offer the free three-point check."
      : tier === "Warm"
        ? "Reply today with the warm first message (Writer), and send the first point of the check free."
        : tier === "Nurture"
          ? "Send the warm reply today. One follow-up at day 3 is enough until they engage."
          : "Send one short message asking the missing questions below. Do not pitch yet.";

  const sheetStatus =
    tier === "Hot" || tier === "Warm"
      ? "Replied"
      : tier === "Nurture"
        ? "New"
        : "New";

  const nextQuestions: string[] = [];
  if (missing.includes("a WhatsApp number"))
    nextQuestions.push("What WhatsApp number should we reply on?");
  if (missing.includes("their website or social link"))
    nextQuestions.push("What is your website or Instagram page?");
  if (missing.includes("what they need help with"))
    nextQuestions.push("What are you trying to fix first?");
  if (missing.includes("the business name and trade"))
    nextQuestions.push("What does your business do, and where?");
  if (!lead.timeline?.trim() && tier !== "Ask first")
    nextQuestions.push("When do you want this done by?");

  return {
    score,
    tier,
    action,
    sheetStatus,
    missing,
    nextQuestions: nextQuestions.slice(0, 3),
    matchedOffer,
    matchedService,
    reasons,
  };
}

/* ------------------------------------------------------------------ writer */

export type Draft = {
  ok: boolean;
  text: string;
  subject?: string;
  words: number;
  /** Why a draft was refused — the agent asks instead of inventing. */
  missing?: string[];
  note?: string;
};

const firstOr = (v = "") => v.trim();

export function buildWhatsAppCold(input: {
  senderName?: string;
  contact?: string;
  business: string;
  trade?: string;
  siteOrPage?: string;
  observed: string;
}): Draft {
  const observed = firstOr(input.observed);
  if (!observed)
    return {
      ok: false,
      text: "",
      words: 0,
      missing: ["observed — the one true thing you saw on their site or page"],
      note: "No observed fact, no message. Open the business first; the bracket is the whole message.",
    };
  const first = firstOr(input.contact) || "there";
  const sender = firstOr(input.senderName);
  const where = firstOr(input.siteOrPage) || "your page";
  const text =
    `Good morning ${first}.` +
    (sender
      ? ` My name is ${sender} from Easywurld.`
      : " I am from Easywurld.") +
    ` I opened ${where} on my phone. ${observed}` +
    `\n\nI build websites for small businesses in Lagos. If you want, I will send you three things to fix — free, no call needed. Should I send them?` +
    `\n\nIf you would rather I did not message, say "stop" and I will remove your number.`;
  return { ok: true, text: guardText(text), words: wordCount(text) };
}

export function buildColdEmail(input: {
  senderName?: string;
  contact?: string;
  business: string;
  observed: string;
  verb?: string; // eat / buy / book — from the playbook subject line pattern
}): Draft {
  const observed = firstOr(input.observed);
  if (!observed)
    return {
      ok: false,
      text: "",
      words: 0,
      missing: ["observed — the one true thing you saw"],
      note: "No observed fact, no email. If you cannot name one true thing, do not send.",
    };
  const first = firstOr(input.contact) || "there";
  const sender = firstOr(input.senderName) || "Easywurld";
  const business = firstOr(input.business) || "your business";
  const subject = `${business} on a phone`;
  const text =
    `Hi ${first},\n\n` +
    `I opened ${business} on my phone. ${observed}\n\n` +
    `For someone deciding where to ${firstOr(input.verb) || "buy"} tonight, that is usually where they leave.\n\n` +
    `I build websites for small businesses in Lagos. If it is useful, I will send you three specific things to fix — free, no call, no obligation. Reply "send it" and it comes this week.\n\n` +
    `${sender}, Easywurld · easywurld.com.ng · 0905 069 0837\n\n` +
    `If you would rather not hear from me again, reply "stop" and I will remove you.`;
  return { ok: true, text: guardText(text), subject, words: wordCount(text) };
}

/** The reply to someone who filled a form — playbook "Message 4" / Email 1. */
export function buildWarmReply(
  lead: LeadLike & { senderName?: string; observed?: string }
): { whatsapp: Draft; email: Draft } {
  const first = firstNameOf(lead.name ?? "") || "there";
  const sender = firstOr(lead.senderName);
  const sign = sender ? `${sender}, Easywurld` : "Easywurld";
  const site = firstOr(lead.link) || "your site";
  const observed = firstOr(lead.observed);

  const whatsappText =
    `Thanks ${first}, I got your message.` +
    (observed
      ? ` I had a quick look at ${site}. One thing I noticed: ${observed}`
      : ` I will send you the three-point check on ${site} today — a voice note plus three written points.`) +
    `\n\nNothing to pay, and no call needed. ${sign}`;

  const ask = firstOr(lead.need) || "your message";
  const emailText =
    `Hi ${first},\n\nThanks for the message about ${ask}.` +
    (observed
      ? `\n\nI had a look at ${site}. One thing I noticed: ${observed} That is worth fixing whether or not we work together.`
      : `\n\nI will look at ${site} today and send the three-point check: what costs you enquiries, what to fix first, and what to leave alone.`) +
    `\n\nDo you want me to send the full check? It is free, and it comes back as a voice note and three written points. No call needed.\n\n${sign} · 0905 069 0837`;

  const wa = guardText(whatsappText);
  const em = guardText(emailText);
  return {
    whatsapp: { ok: true, text: wa, words: wordCount(wa) },
    email: {
      ok: true,
      text: em,
      subject: `Re: your message about ${ask}`,
      words: wordCount(em),
    },
  };
}

/* --------------------------------------------------------------- follow-up */

export type FollowUpKind =
  "warm-day3" | "warm-day10" | "cold-day4" | "whatsapp-day4";

/** How many messages may already have gone. The agent stops at the cap. */
export const followUpCap = (kind: FollowUpKind): number =>
  kind.startsWith("warm") ? LIMITS.warmFollowupsMax : LIMITS.coldEmailsMax;

export function buildFollowUp(input: {
  kind: FollowUpKind;
  contact?: string;
  business?: string;
  observed?: string;
  /** Messages already sent in this thread. At the cap, we stop. */
  sent?: number;
  senderName?: string;
}): Draft {
  const sent = input.sent ?? 0;
  const cap = followUpCap(input.kind);
  if (sent >= cap)
    return {
      ok: false,
      text: "",
      words: 0,
      note: `Limit reached (${cap} messages). Stop here and set the sheet status to Closed. A third chase breaks the promise on /privacy.`,
    };
  const first = firstOr(input.contact) || "there";
  const sender = firstOr(input.senderName);
  const sign = sender ? sender : "Easywurld";

  if (input.kind === "warm-day3") {
    const fix =
      firstOr(input.observed) || "One thing on your site is worth fixing first";
    const text = `Hi ${first}, following up once.\n\nHere is the first point from the check, free, so you can act on it today: ${fix}.\n\nIf you want the other two, reply "send it" and I will do the rest this week.\n\n${sign}`;
    const g = guardText(text);
    return {
      ok: true,
      text: g,
      subject: "Re: your message",
      words: wordCount(g),
      note: `Follow-up ${sent + 1} of ${cap}.`,
    };
  }
  if (input.kind === "warm-day10") {
    const text = `Hi ${first},\n\nI do not want to keep landing in your inbox. Should I close this for now?\n\nIf the timing is wrong, that is a fine answer — say "not now" and I will leave it. If something changed, tell me what and I will pick it back up.\n\n${sign}`;
    const g = guardText(text);
    return {
      ok: true,
      text: g,
      subject: "Should I close this?",
      words: wordCount(g),
      note: `Last message allowed (${cap} follow-ups). After this: stop.`,
    };
  }
  if (input.kind === "whatsapp-day4") {
    const text = `${first}, I do not want to disturb you. The three free fixes offer still stands. If now is not the time, just say "not now" and I will leave it.`;
    const g = guardText(text);
    return {
      ok: true,
      text: g,
      words: wordCount(g),
      note: `Follow-up ${sent + 1} of ${cap}.`,
    };
  }
  // cold-day4 — same thread, one line.
  const business = firstOr(input.business);
  const text = `Hi ${first}, one follow-up and then I will leave it.\n\nThe offer stands: three specific things to fix, free. If now is not the time, reply "not now" and I will not chase it.\n\n${sign}`;
  const g = guardText(text);
  return {
    ok: true,
    text: g,
    words: wordCount(g),
    subject: business ? `Re: ${business} on a phone` : "Re: my last email",
    note: `Email ${sent + 1} of ${cap}. Two cold emails, then stop.`,
  };
}

/* ------------------------------------------------------------------- scout */

export type ScoutPlan = {
  trade: string;
  area: string;
  mapsUrl: string;
  queries: string[];
  checklist: string[];
  disqualify: string[];
  sheetRowHint: string;
};

export function scoutPlan(trade = "", area = ""): ScoutPlan {
  const t = firstOr(trade) || "small business";
  const a = firstOr(area) || "Lagos";
  const q = encodeURIComponent(`${t} in ${a}`).replace(/%20/g, "+");
  return {
    trade: t,
    area: a,
    mapsUrl: `https://www.google.com/maps/search/${q}`,
    queries: [
      `${t} in ${a}`,
      `${t} near ${a}`,
      `best ${t} ${a}`,
      `${t} ${a} instagram`,
    ],
    checklist: [
      "Open the listing on your phone. Does it load fast?",
      "Find one true thing: no prices, slow menu, old last post, no order button, wrong hours.",
      "Is there a website, or only Instagram / Facebook? Page-only businesses come first.",
      'Write that one thing in the sheet\'s "What I saw" column before you message.',
      "Skip anyone whose site is already good. Ten qualified beats thirty copied.",
    ],
    disqualify: [
      "Website already fast, clear and current — leave them alone.",
      "No public business contact, or a personal number from a friend's list.",
      "You cannot name one true thing you actually saw.",
    ],
    sheetRowHint:
      "Outreach tab: Date · Business · Trade · Area · Contact · Email · What I saw · Emails sent · Last contact · Reply · Status · Notes.",
  };
}

/* ----------------------------------------------------------------- manager */

export type DayCounters = {
  repliesWaiting: number;
  followUpsDue: number;
  reviewsToSend: number;
  whatsappSentToday: number;
  emailSentToday: number;
};

export type PlanStep = { minutes: number; title: string; body: string };

export function dailyPlan(c: DayCounters): PlanStep[] {
  const steps: PlanStep[] = [];
  const waLeft = Math.max(0, LIMITS.whatsappPerDay - c.whatsappSentToday);
  const emLeft = Math.max(0, LIMITS.emailPerDay - c.emailSentToday);

  if (c.repliesWaiting > 0)
    steps.push({
      minutes: 8,
      title: `Replies first — ${c.repliesWaiting} waiting`,
      body: "Answer every reply before anything new. A reply answered fast is the whole sale.",
    });
  if (c.followUpsDue > 0)
    steps.push({
      minutes: 7,
      title: `Follow-ups due — ${c.followUpsDue}`,
      body: "Day-3 and day-10 warm notes, day-4 cold nudges. Check the cap before you write; stop means stop.",
    });
  if (c.reviewsToSend > 0)
    steps.push({
      minutes: 5,
      title: `Free checks to send — ${c.reviewsToSend}`,
      body: "Voice note plus three written points, same day as promised. The check is the product.",
    });
  steps.push({
    minutes: 10,
    title: "New outreach, inside the caps",
    body:
      `WhatsApp: ${c.whatsappSentToday}/${LIMITS.whatsappPerDay} sent today (${waLeft} left). ` +
      `Email: ${c.emailSentToday}/${LIMITS.emailPerDay} sent today (${emLeft} left). ` +
      "One trade, one area, one true thing each. Ten good beats fifty copied.",
  });
  return steps;
}

/* ------------------------------------------------------------ receptionist */

/**
 * The no-key brain for the site chat. Short answers from the same facts the
 * site publishes — the ₦5,000 offer price is the only price it may quote.
 * With a model key, `api/chat.ts` lets the model phrase these, under the
 * same rules; without one, this runs and the chat still sells.
 */
export function receptionistReply(
  messages: { role: string; content: string }[]
): string {
  const last =
    [...messages].reverse().find(m => m.role === "user")?.content ?? "";
  const t = last.toLowerCase();
  const offer = matchOffer(last);
  const cap = (s: string) => guardText(s, { publicFacing: true });

  if (
    /\b(hi|hello|good (morning|afternoon|evening)|hey)\b/.test(t) &&
    t.length < 40
  )
    return cap(
      "Hello. Tell me what your business does and what you need help with, and I will point you to the right starting place."
    );

  if (/(how much|cost|price|charge|fee)/.test(t)) {
    if (offer)
      return cap(
        `${offer.name} is ₦5,000, once. It is a do-it-yourself pack: ${offer.tagline} See it at ${offer.url}. For a website or service job, price depends on the job — tell me your business type and what you need, and we will reply with a figure.`
      );
    return cap(
      "The nine guides and packs on the Offers page are ₦5,000 each. A website or service job depends on the job, so we quote after we know the work. Tell me your business type and what you need, and we will send a figure."
    );
  }

  if (
    /(how long|time|duration|when)/.test(t) &&
    /(take|long|done|ready|finish)/.test(t)
  )
    return cap(
      "A landing page is usually about a week. A small business site takes two to four weeks. The usual hold-up is content — photos, text and prices."
    );

  if (/(offer|guide|pack|₦|naira|5000|5,000)/.test(t)) {
    if (offer)
      return cap(
        `For that, start with ${offer.name} — ₦5,000. ${offer.tagline} It is at ${offer.url}. If you would rather talk it through first, WhatsApp is 0905 069 0837.`
      );
    return cap(
      "There are nine ₦5,000 packs — for WhatsApp replies, your homepage, Google visibility, posts, proposals and more. Tell me the problem you are fixing and I will name the one that fits, or see them all at /offers."
    );
  }

  if (offer)
    return cap(
      `That sounds like ${offer.name} territory — ₦5,000, and you can start today. ${offer.tagline} Details are at ${offer.url}. Want the free three-point check first? The form below takes a minute.`
    );

  if (/(website|web design|site)/.test(t))
    return cap(
      "We build fast, clear websites for small businesses in Lagos. If you have a site, the free three-point check shows what to fix first. If you are starting out, the Website Launch & Care Handbook is ₦5,000 at /offers/website-launch-and-care-handbook."
    );

  if (/(google|find me|maps|search)/.test(t))
    return cap(
      "Being found starts with a clear Google Business Profile and page titles Google can read. The Lagos Local Visibility Starter is ₦5,000 at /offers/lagos-local-visibility-starter, or ask for the free check."
    );

  if (/(whatsapp|dm|reply|replies|follow)/.test(t))
    return cap(
      "Most lost sales in chat are slow replies and forgotten follow-ups. The Chat-to-Customer Playbook (₦5,000) gives you 36 scripts and a tracker at /offers/chat-to-customer-playbook."
    );

  if (/(work|portfolio|example|see your|projects)/.test(t))
    return cap(
      "The Projects page shows 49 builds, most opening the real site or document. Anything not paid client work is labelled concept or sample — we do not pass practice work off as client work."
    );

  if (/(where|based|lagos|location|contact|call|phone|number)/.test(t))
    return cap(
      "We are in Lagos, Nigeria, and work remotely too. WhatsApp is fastest: 0905 069 0837, usually answered the same day. Email is info@easywurld.com.ng."
    );

  if (/(free|review|check|audit)/.test(t))
    return cap(
      "The three-point check is free: what costs you enquiries, what to fix first, and what to leave alone. Leave your name, email and site — or your WhatsApp number — and we reply within a day."
    );

  return cap(
    "I can point you to the right help. Tell me what your business does and what you are trying to fix — a website, Google visibility, chat replies, posts, or words — and I will name one starting place."
  );
}

/* --------------------------------------------------------- whatsapp desk */

/**
 * The WhatsApp Desk brain for inbound chats. Same facts and price rule as
 * the Receptionist, plus the two things WhatsApp chats need that a web form
 * does not: an instant "talk to a person" exit, and a STOP that ends the
 * conversation for good. Inbound volume is unlimited — the client started
 * the chat; the cold-outbound caps in the playbook still apply to messages
 * Easywurld starts.
 */
export type WaIntent =
  "stop" | "human" | "price" | "urgent" | "greeting" | "thanks" | "other";

export type WaReply = {
  text: string;
  intent: WaIntent;
  handoff: boolean;
  matchedOffer: OfferMatch | null;
};

/**
 * A price QUESTION, not the word "prices" inside a problem statement
 * ("people cannot see our prices" is a need, not a price ask).
 */
const isPriceQuestion = (t: string): boolean =>
  /\b(how much|what does it cost|what will it cost|your price|your cost|your charges?)\b/.test(
    t
  ) ||
  /\bprice\b/.test(t) ||
  /\bcost\b/.test(t);

export function whatsappReply(
  messages: { role: string; content: string }[]
): WaReply {
  const last =
    [...messages].reverse().find(m => m.role === "user")?.content ?? "";
  const t = last.trim().toLowerCase();
  const matchedOffer = matchOffer(last);

  if (/^(stop|remove|unsubscribe|leave me alone|no more messages)\b/.test(t))
    return {
      text: "Okay, thank you. I have removed your number. We will not message you again.",
      intent: "stop",
      handoff: false,
      matchedOffer: null,
    };

  if (
    /\b(human|real person|someone real|talk to a person|call me|agent please)\b/.test(
      t
    )
  )
    return {
      text: "Of course. I will have a person reply here shortly. While you wait — what business do you run, and what do you need help with? That way the reply can answer you directly.",
      intent: "human",
      handoff: true,
      matchedOffer,
    };

  if (
    /\b(good morning|good afternoon|good evening|hello|hi|hey)\b/.test(t) &&
    t.length < 40
  )
    return {
      text: "Hello, welcome to Easywurld. What does your business do, and what are you trying to fix?",
      intent: "greeting",
      handoff: false,
      matchedOffer: null,
    };

  const urgent = URGENT.test(last);
  const intent: WaIntent = isPriceQuestion(t)
    ? "price"
    : urgent
      ? "urgent"
      : /\b(thank|thanks|great|perfect|that works)\b/.test(t)
        ? "thanks"
        : "other";

  let text = receptionistReply(messages);
  // WhatsApp is a conversation, not a web page: drop the page addresses.
  text = text
    .replace(/\s*at \/offers\/[\w-]+/g, "")
    .replace(/\s*at \/offers\b/g, " on the Offers page")
    .replace(/\s*\/offers\/[\w-]+/g, "");
  if (urgent && intent !== "price")
    // "human" already returned above
    text = `Noted — soon matters. ${text.charAt(0).toLowerCase()}${text.slice(1)}`;

  // "human" returned earlier with handoff: true — never reached here.
  return {
    text: guardText(text, { publicFacing: true }),
    intent,
    handoff: false,
    matchedOffer,
  };
}

/* -------------------------------------------------------------- calls desk */

/**
 * The Calls Desk: a spoken, step-by-step conversation. Each turn is short
 * enough to say out loud. The flow asks exactly three qualifying questions
 * (business, need, timeline), answers price questions without derailing,
 * jumps to a callback on "human", and closes politely on "stop" or
 * "not interested". Anything unanswered ends in a recorded voicemail, so no
 * caller is ever lost to a wrong turn.
 *
 * Stateless by design — the telephony webhook carries `collected` answers
 * from turn to turn in the action URL, so the same engine runs behind
 * Twilio TwiML, a streaming voice provider, or the console simulator.
 */
export type CallCollected = {
  business?: string;
  need?: string;
  timeline?: string;
  number?: string;
};

export type CallTurn = {
  say: string;
  step: number;
  collected: CallCollected;
  done: boolean;
  recordVoicemail: boolean;
  intent: WaIntent | "not-interested" | "number";
};

const CALL_PRICE =
  "Our guides and packs are five thousand naira each. A website or service job depends on the job, so we price it after we know the work.";
const CALL_QUESTIONS = [
  "What does your business do?",
  "What are you trying to fix first?",
  "When do you want it done by?",
  "What WhatsApp number should we reach you on?",
];

export function callGreeting(): string {
  return `Hello, thank you for calling Easywurld. ${CALL_QUESTIONS[0]}`;
}

export function callStep(
  step: number,
  utteranceRaw: string,
  collected: CallCollected = {}
): CallTurn {
  const utterance = utteranceRaw.trim();
  const t = utterance.toLowerCase();
  const next = { ...collected };
  const done = (
    say: string,
    intent: CallTurn["intent"],
    record = false
  ): CallTurn => ({
    say: guardText(say, { publicFacing: true }),
    step: 99,
    collected: next,
    done: true,
    recordVoicemail: record,
    intent,
  });

  if (
    /^(stop|remove|no thanks|not interested|don't call|no longer interested)/.test(
      t
    ) ||
    /\b(not interested|stop calling)\b/.test(t)
  )
    return done(
      "No problem at all. Thank you for your time. We will leave you in peace.",
      "not-interested"
    );

  if (
    /\b(human|real person|someone real|talk to a person|agent please|call me back)\b/.test(
      t
    )
  ) {
    next.number = utterance.match(/(\+?[\d][\d\s-]{7,})/)?.[1]?.trim();
    return done(
      `Of course. I will arrange a callback.${next.number ? ` We have ${next.number}.` : " Please leave your name and number after the tone."} Someone will call you back today.`,
      "human",
      !next.number
    );
  }

  if (!utterance || /^(sorry|i did ?n'?t|speak up|repeat)/.test(t))
    return {
      say: guardText(
        `Sorry, I did not catch that. ${CALL_QUESTIONS[Math.min(step, 3)]}`,
        { publicFacing: true }
      ),
      step,
      collected: next,
      done: false,
      recordVoicemail: false,
      intent: "other",
    };

  if (isPriceQuestion(t))
    return {
      say: guardText(`${CALL_PRICE} ${CALL_QUESTIONS[Math.min(step, 3)]}`, {
        publicFacing: true,
      }),
      step,
      collected: next,
      done: false,
      recordVoicemail: false,
      intent: "price",
    };

  // Store the answer for the question that was just asked, then move on.
  const offer = matchOffer(utterance);
  if (step === 0) next.business = utterance;
  else if (step === 1) next.need = utterance;
  else if (step === 2) next.timeline = utterance;
  else if (step === 3)
    next.number =
      utterance.match(/(\+?[\d][\d\s-]{7,})/)?.[1]?.trim() ?? utterance;

  if (step >= 3) {
    const pitch = offer
      ? `For that, ${offer.name} is five thousand naira and you can start today.`
      : "We also offer a free three-point check of your website — what costs you enquiries, what to fix first, and what to leave alone.";
    return done(
      `Thank you. ${pitch} We will reach you on WhatsApp shortly with the details. Goodbye for now.`,
      "number"
    );
  }

  const urgentPrefix = URGENT.test(utterance) ? "Noted, soon matters. " : "";
  return {
    say: guardText(`${urgentPrefix}${CALL_QUESTIONS[step + 1]}`, {
      publicFacing: true,
    }),
    step: step + 1,
    collected: next,
    done: false,
    recordVoicemail: false,
    intent: URGENT.test(utterance) ? "urgent" : "other",
  };
}

/** End-of-call summary: what to log in the sheet and what happens next. */
export function callSummary(collected: CallCollected, transcript: string) {
  const q = scoreLead({
    business: collected.business ?? "",
    need: collected.need ?? "",
    message: collected.need ?? "",
    whatsapp: collected.number ?? "",
    timeline: collected.timeline ?? "",
  });
  return {
    tier: q.tier,
    score: q.score,
    matchedOffer: q.matchedOffer,
    nextAction:
      q.tier === "Hot" || q.tier === "Warm"
        ? "Call back or WhatsApp within the hour — the answer is already warm."
        : "Send the free three-point check promise by WhatsApp today, then one follow-up if quiet.",
    sheetRow: [
      new Date().toISOString().slice(0, 10),
      collected.business ?? "",
      "Phone call",
      "",
      "",
      collected.number ?? "",
      transcript ? transcript.slice(0, 120) : (collected.need ?? ""),
      "0",
      new Date().toISOString().slice(0, 10),
      "Yes",
      "Replied",
      `Call Desk · ${q.tier} (${q.score}/100)`,
    ].join("\t"),
  };
}

/* -------------------------------------------------------------- cost model */

/**
 * Planning-rate cost model for the two always-on desks. Rates are the
 * published list prices (Meta Oct 2026 rate card; Twilio voice page) with
 * Nigeria's WhatsApp service rate taken at a $0.012 planning assumption —
 * Nigeria sits in Meta's regional pricing, so confirm the exact naira rate
 * on the rate card before budgeting. Tuition: inbound usage is pay-per-use
 * with no seat or message cap; the only fixed cost is the phone number.
 */
export const NGN_PER_USD = 1500;
export const COST_RATES = {
  whatsappServicePerMessage: 0.012, // planning assumption, per delivered reply
  whatsappFreePerMonth: LIMITS.whatsappFreePerMonth,
  numberPerMonth: 1.15,
  inboundMinute: 0.0085, // international/local number, receive
  browserMinute: 0.004, // tap-to-talk: browser/app leg, both directions
  gatherPerUse: 0.02, // Twilio speech gather, per turn
  streamingSttPerMinute: 0.0043, // Deepgram-class streaming transcription
} as const;

export type CostLine = { label: string; monthlyUSD: number; note: string };

export function costEstimate(input: {
  waChatsPerDay: number;
  waRepliesPerChat: number;
  callsPerDay: number;
  callMinutes: number;
  /** intl: clients dial an international answering number.
   *  browser: tap-to-talk from the site or WhatsApp (recommended in NG).
   *  stream: intl number + streaming speech (cheapest at call volume). */
  callMode: "intl" | "browser" | "stream";
}): {
  lines: CostLine[];
  totalUSD: number;
  totalNGN: number;
  waRepliesPerMonth: number;
  callMinutesPerMonth: number;
} {
  const days = 30;
  const clamp = (n: number, max: number) =>
    Math.max(0, Math.min(max, Number.isFinite(n) ? n : 0));
  const chats = clamp(input.waChatsPerDay, 1000);
  const replies = clamp(input.waRepliesPerChat, 20);
  const calls = clamp(input.callsPerDay, 1000);
  const minutes = clamp(input.callMinutes, 30);

  const waRepliesPerMonth = Math.round(chats * days * replies);
  const waPaid = Math.max(
    0,
    waRepliesPerMonth - COST_RATES.whatsappFreePerMonth
  );
  const callMinutesPerMonth = Math.round(calls * days * minutes);

  const lines: CostLine[] = [
    {
      label: "WhatsApp replies (Meta service messages)",
      monthlyUSD: waPaid * COST_RATES.whatsappServicePerMessage,
      note: `First ${COST_RATES.whatsappFreePerMonth.toLocaleString()} replies/month free, then $${COST_RATES.whatsappServicePerMessage} each. Customers' own messages are never charged.`,
    },
    {
      label: "Answering number rental",
      monthlyUSD: input.callMode === "browser" ? 0 : COST_RATES.numberPerMonth,
      note:
        input.callMode === "browser"
          ? "Tap-to-talk needs no rented number — the caller taps Call in your site or WhatsApp."
          : "One international answering number (Twilio has no Nigerian voice numbers).",
    },
  ];

  if (input.callMode === "browser") {
    lines.push({
      label: "Tap-to-talk calls (browser/app leg)",
      monthlyUSD: callMinutesPerMonth * COST_RATES.browserMinute,
      note: "Client taps Call on your site or WhatsApp and talks over data. No international dialling, no number rental needed for these.",
    });
  } else {
    lines.push({
      label: "Call minutes received",
      monthlyUSD: callMinutesPerMonth * COST_RATES.inboundMinute,
      note: "Per minute, rounded up by the carrier. The caller pays their own phone company to reach the number.",
    });
    if (input.callMode === "intl") {
      lines.push({
        label: "Speech turns (listen-and-answer)",
        monthlyUSD: calls * days * 4 * COST_RATES.gatherPerUse,
        note: "About 4 spoken turns per call. Fine for a few calls a day; streaming wins beyond that.",
      });
    } else {
      lines.push({
        label: "Streaming speech-to-text",
        monthlyUSD: callMinutesPerMonth * COST_RATES.streamingSttPerMinute,
        note: "Continuous transcription — cheaper than per-turn gathers once calls pass a few a day.",
      });
    }
  }

  lines.push({
    label: "Hosting + the agents' brain",
    monthlyUSD: 0,
    note: "Runs on the existing Vercel serverless functions. Rules mode is free; model overflow, if ever needed, is fractions of a cent per chat.",
  });

  const totalUSD = lines.reduce((n, l) => n + l.monthlyUSD, 0);
  return {
    lines,
    totalUSD,
    totalNGN: totalUSD * NGN_PER_USD,
    waRepliesPerMonth,
    callMinutesPerMonth,
  };
}
