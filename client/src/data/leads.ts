/**
 * The lead-capture copy. One place, so the slide-in card, the contact form and
 * the footer sign-up cannot promise different things.
 *
 * The promises are load-bearing: the site says what it stores, why, and how to
 * get it removed. If the behaviour changes, this file changes with it.
 */

export const LEAD_COPY = {
  card: {
    kicker: "Free, and useful either way",
    title: "Get the three-point website check.",
    body: "Send your link and we reply on WhatsApp within a day: what is costing you enquiries, what to fix first, and what to leave alone. No call, no deck, no charge.",
    submit: "Send me the check",
    later: "Not now",
    privacy:
      "Name and email only, plus a WhatsApp number if you want the faster reply.",
  },
  fields: {
    name: { label: "Your name", placeholder: "Chidera Okonkwo" },
    email: { label: "Email", placeholder: "you@yourbusiness.com" },
    whatsapp: {
      label: "WhatsApp number",
      placeholder: "0803 000 0000",
      hint: "Optional — but this is how we actually reply.",
    },
    business: { label: "Business name", placeholder: "Optional" },
    need: { label: "What do you need help with?" },
    link: {
      label: "Website or social link",
      placeholder: "@yourbusiness or https://…",
      hint: "Optional, but it saves us asking later.",
    },
    message: {
      label: "What are you trying to solve?",
      placeholder: "One or two sentences is plenty.",
    },
    consent: {
      label:
        "You can contact me about this enquiry by email or WhatsApp. No list, no spam.",
    },
  },
  /** Shown after a successful submit, and used as the WhatsApp hand-off text. */
  sent: {
    title: "Got it. We'll be in touch.",
    body: "Your details are with us. If you want a faster reply, the same message is one tap away on WhatsApp.",
    whatsapp: "Continue on WhatsApp",
  },
  /** Shown when the submission was not filed in the sheet. Honest, and it still
   *  gets the person to a human. */
  handoff: {
    title: "One tap and it's with us.",
    body: "Send it on WhatsApp — the message is already written, and it reaches a person straight away.",
    whatsapp: "Send it on WhatsApp",
    email: "Or email it to info@easywurld.com.ng",
  },
  errors: {
    name: "Please add your name.",
    email: "That email address looks incomplete.",
    whatsapp:
      "That number looks incomplete. Include the country code or start with 0.",
    consent: "Tick the box so we know we may reply.",
    network: "That did not send. Try again, or message us on WhatsApp.",
  },
  footer: {
    title: "One short email a month. Sometimes less.",
    body: "What we changed on a real site, and why. Nothing else. Unsubscribe in one click.",
    submit: "Send it to me",
    placeholder: "you@yourbusiness.com",
  },
  privacyNote:
    "We keep your name, email and — if you give it — your WhatsApp number, so we can reply to you. Nothing is sold, and nothing is shared. Ask us to delete it any time.",
} as const;
