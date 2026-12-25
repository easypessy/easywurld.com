/**
 * EASYWURLD — single source of truth for every word on the site.
 *
 * Before this module existed, page copy was hard-coded inside the page
 * components and the homepage copy existed in three places (index.html
 * `#prerender`, Home.tsx and HomeHero.tsx). Changing one sentence meant
 * editing TSX in several files and keeping the copies in sync by hand.
 *
 * Now: edit the copy here, and the page, the crawler-facing pre-render and
 * the structured data all follow. Nothing in this file may invent a client,
 * a result, a testimonial or a statistic — see README.md.
 */

import { CATEGORIES } from "./types";
import type { Category } from "./types";
import { ANSWERS } from "./answers";

/* ------------------------------------------------------------------ brand */

export const BRAND = {
  name: "Easywurld",
  slogan: "Simplify. Optimize. Grow.",
  phoneDisplay: "0905 069 0837",
  phoneIntl: "+2349050690837",
  whatsapp: "https://wa.me/2349050690837",
  /** On Zoho Mail. The only public address; nothing else is monitored. */
  email: "info@easywurld.com.ng",
  emailHref: "mailto:info@easywurld.com.ng",
  country: "Nigeria",
  city: "Lagos",
  hours: "Mo-Sa 09:00-18:00",
} as const;

/** Public origin. Overridable so attaching a custom domain is a one-line
 *  change (VITE_SITE_URL) rather than an edit across four files.
 *  `import.meta.env` is absent when this module is loaded from vite.config.ts
 *  (vitest, sitemap script), so it is read defensively. */
const ENV =
  (import.meta as { env?: Record<string, string | undefined> }).env ?? {};

export const SITE_URL = ENV.VITE_SITE_URL ?? "https://easywurld.com.ng";

/** One-line description used wherever a short summary is needed. */
export const DESCRIPTION =
  "We build websites for small businesses in Lagos. We help people find you on Google and " +
  "write the words. We also set up simple systems so no message is lost.";

/* ------------------------------------------------------------------- home */

const HERO_TITLE_LINES = ["We create", "visibility for", "Lagos businesses."];
const HERO_LEAD_LINES = [
  "We help customers find you.",
  "Start with one service or get all seven.",
];

export const HOME_HERO = {
  /** One entry per line on a wide screen; a phone wraps them again to fit.
   *  The type size (.home-hero in index.css) is worked out from the longest
   *  line, so look at both when these words change. */
  titleLines: HERO_TITLE_LINES,
  title: HERO_TITLE_LINES.join(" "),
  /** "Visibility" does not tell a stranger what we do, so this list has to.
   *  Everyday names, main service first, one for every Category. */
  doesLabel: "What we do",
  does: [
    { name: "Websites", category: "Web Design" },
    { name: "Sales pages", category: "Landing Pages" },
    { name: "Writing", category: "Copywriting" },
    { name: "Social media posts", category: "Social Media" },
    { name: "Marketing plans", category: "Digital Marketing" },
    { name: "WhatsApp replies", category: "Business Systems" },
    { name: "Reports and slides", category: "Reports & Presentations" },
  ] satisfies { name: string; category: Category }[],
  /** What visibility is for, then: one business can get everything here. */
  leadLines: HERO_LEAD_LINES,
  lead: HERO_LEAD_LINES.join(" "),
  primary: "Message us on WhatsApp",
};

/** Title tag and meta description for the homepage. Kept here so the static
 *  shell in index.html and the per-route <Seo> component cannot disagree. */
export const HOME_SEO = {
  title: "Easywurld — websites and Google help for Lagos businesses",
  description: DESCRIPTION,
};

export const MARQUEE = [
  "Strategy",
  "Web design",
  "Landing pages",
  "Business systems",
  "Social media",
  "Copywriting",
  "Reports & decks",
  "Lagos, Nigeria",
];

export const HOME_PROBLEMS = {
  eyebrow: "01 / What usually brings people here",
  title: "Four problems, over and over.",
  items: [
    {
      title: "People can't tell what you do",
      body: "Your business grew and changed. The website still says what you said three years ago.",
    },
    {
      title: "Your work is good, your website isn't",
      body: "People who know you say yes. Strangers look you up, find nothing to trust, and leave.",
    },
    {
      title: "Messages come in, then go cold",
      body: "That is not a lead problem. It is a follow-up problem, and nobody owns it.",
    },
    {
      title: "Everything gets done twice",
      body: "The same questions, the same quotes, the same posts. All typed out again by hand.",
    },
  ],
};

export const HOME_SERVICES = {
  eyebrow: "02 / What we do",
  title: "Seven things we do.",
  items: [
    {
      n: "01",
      title: "A plan for your marketing",
      category: "Digital Marketing" as Category,
      body: "Who to talk to, what to say, and where. Written down on one page.",
    },
    {
      n: "02",
      title: "A website that works",
      category: "Web Design" as Category,
      body: "Fast on a phone. Says what you do in ten seconds. You own it.",
    },
    {
      n: "03",
      title: "One page that sells one thing",
      category: "Landing Pages" as Category,
      body: "One offer, one button. No confusing menu.",
    },
    {
      n: "04",
      title: "Simple systems",
      category: "Business Systems" as Category,
      body: "So messages get answered and sorted, even when you are asleep.",
    },
    {
      n: "05",
      title: "Posts you can keep up with",
      category: "Social Media" as Category,
      body: "One month of posts, planned and written. Not a blank page every week.",
    },
    {
      n: "06",
      title: "The words",
      category: "Copywriting" as Category,
      body: "Your site, your offers and your emails, in plain English.",
    },
    {
      n: "07",
      title: "Reports and slides",
      category: "Reports & Presentations" as Category,
      body: "Your numbers and ideas, in a document people finish.",
    },
  ],
};

export const HOME_WORK = {
  eyebrow: "03 / Selected work",
  title: "Real designs, with the thinking behind them.",
  note:
    "Easywurld is a young studio. Every project below is a concept or sample build, and each " +
    "card says so. We don't list client names, testimonials or numbers we can't prove.",
};

export const HOME_PROCESS = {
  eyebrow: "04 / How we work",
  title: "Understand. Simplify. Build. Optimize.",
  intro:
    "Four steps, in order. You get something you can hold at the end of each one. We don't " +
    "start until we agree on the real problem. Most briefs only describe the symptom.",
  items: [
    {
      title: "Understand",
      body: "We learn about your business, your customers and the real problem. It is often not the one you first described.",
    },
    {
      title: "Simplify",
      body: "We find the message that matters and cut everything getting in its way.",
    },
    {
      title: "Build",
      body: "We make the thing. Clear, working, and easy to keep running.",
    },
    {
      title: "Optimize",
      body: "We check what works, fix what doesn't, and hand you something you can run.",
    },
  ],
  figure: {
    src: "/demo/img/consultant-desk.jpg",
    alt: "A desk with an open notebook, a laptop and a printed report, ready for a planning session.",
    caption: "Every stage ends with something written down.",
  },
};

export const HOME_WHY = {
  eyebrow: "05 / Why work with Easywurld",
  title: "Small enough to care about the little things.",
  figure: {
    src: "/demo/img/firm-office.jpg",
    alt: "A meeting table with a written plan set out for review.",
    caption: "One team, from the first call to handover.",
  },
  paragraphs: [
    "You talk to the person doing the work. Nobody passes messages along, and no one new takes over after the first meeting.",
    "We do the plan, the design, the words and the systems. So the parts fit together, instead of being split between three people who never talk.",
    "And we tell you when something is not worth paying for. A cheaper answer that fixes the problem beats a bigger bill.",
  ],
  link: "More about how we work",
};

export const HOME_CTA = {
  title: "Tell us what you're trying to solve.",
  lead: "A question, half an idea, or a project ready to start. WhatsApp is the fastest way to reach us.",
  whatsapp: "Message us on WhatsApp",
  review: "Get a free 3-point review",
  contact: "Use the form instead",
};

/* --------------------------------------------------------------- services */

export const SERVICES_PAGE = {
  seo: {
    title: "What we do — websites, Google help and words | Easywurld",
    description:
      "We build websites for small businesses in Lagos. We help people find you on Google, " +
      "write the words, and set up simple systems. Plain names, plain prices, in writing.",
  },
  eyebrow: "Services",
  title: "What we do, in plain words.",
  lead:
    "Seven things. Most people start with a website, then want to be found on Google. " +
    "You can take one thing, or all of them.",
  /* The three-second version. This is the block a stranger, a search result or an
     AI assistant should be able to repeat back correctly. */
  inShort: {
    eyebrow: "In one line",
    line:
      "We build your website and help people find it on Google. We write the words. " +
      "We set up simple systems so no message is lost.",
    items: [
      {
        title: "We build websites",
        body: "Fast, clear, and it works on a cheap phone.",
      },
      {
        title: "We help people find you on Google",
        body: "Page titles, a Google Business Profile, and a site Google can read.",
      },
      {
        title: "We write the words",
        body: "Your site, your offers, your posts, your emails.",
      },
      {
        title: "We set up simple systems",
        body: "So messages get answered and nobody is forgotten.",
      },
    ],
  },
  detail: {
    "Digital Marketing": {
      plainName: "A plan for your marketing",
      oneLine: "We pick who to talk to, what to say, and where to say it.",
      blurb:
        "Most small businesses talk to everybody, so nobody listens. We choose the right people " +
        "and the right words, then write it down.",
      goodIf: [
        "You are not sure who your customer really is.",
        "You pay for ads and nothing comes back.",
      ],
      youGet: [
        "One page you can follow without us",
        "The words to use on your site and posts",
        "A list of what to stop paying for",
      ],
      items: [
        "Who to sell to",
        "What to say",
        "Where to say it",
        "Google words to target",
        "Launch plans",
        "What to stop paying for",
        "A one-page plan",
        "A monthly check",
      ],
      deliver: "A plan on one page, in words you can use.",
    },
    "Web Design": {
      plainName: "A website that works",
      oneLine: "We build a fast site that says what you do in ten seconds.",
      blurb:
        "A stranger looks you up and decides in a few seconds. Your site has to answer three " +
        "things fast. What you do, who it is for, and how to reach you.",
      goodIf: [
        "Your site is old, slow, or broken on a phone.",
        "People still ask what you do after they see it.",
      ],
      youGet: [
        "A site you own, on your own domain",
        "The words written for you",
        "Works on cheap Android phones",
      ],
      items: [
        "Business websites",
        "Service pages",
        "Small shop sites",
        "Portfolio sites",
        "Booking pages",
        "Mobile first build",
        "You can edit the text",
        "Google and speed basics",
      ],
      deliver: "A working site you can change yourself, without calling us.",
    },
    "Landing Pages": {
      plainName: "One page that sells one thing",
      oneLine: "One page, one offer, one button, so people know what to do.",
      blurb:
        "When you are launching something or running adverts, a big website gets in the way. " +
        "One page asks for one action and answers the doubt that stops it.",
      goodIf: [
        "You are running an advert or a launch.",
        "People visit but nobody messages.",
      ],
      youGet: [
        "One page, built around one action",
        "The doubts answered before they are asked",
        "A thank-you page with the next step",
      ],
      items: [
        "One-offer pages",
        "Launch pages",
        "Advert landing pages",
        "Event sign-up",
        "Booking pages",
        "Quotes and enquiries",
        "Price and payment links",
        "Thank-you pages",
      ],
      deliver: "One page, built to get a reply.",
    },
    "Business Systems": {
      plainName: "Simple systems so nothing is lost",
      oneLine:
        "Simple tools that answer and sort messages while you are busy or asleep.",
      blurb:
        "You cannot answer at 11pm. A simple system can take the message and answer the usual " +
        "questions. It can tell you in the morning. It also has to know what it must not answer.",
      goodIf: [
        "Messages arrive at night and go cold.",
        "You type the same five answers every day.",
      ],
      youGet: [
        "A written flow of what happens to each message",
        "The replies, written in your words",
        "A written limit on what it will not answer",
      ],
      items: [
        "WhatsApp auto-reply",
        "The same ten questions, answered",
        "New enquiries sorted",
        "Booking reminders",
        "Follow-up messages",
        "Simple internal tools",
        "Handover notes",
        "Limits written down",
      ],
      deliver: "A workflow on paper, and the tool set up to match it.",
    },
    "Social Media": {
      plainName: "Posts you can keep up with",
      oneLine:
        "We plan and write a month of posts you can actually keep up with.",
      blurb:
        "A plan that needs five free evenings a week will fail in week two. We plan for the " +
        "time you really have. You get templates you can run alone.",
      goodIf: [
        "You post for two weeks, then go quiet.",
        "You never know what to post next.",
      ],
      youGet: [
        "A month of posts, planned",
        "Captions written in your voice",
        "Templates you can edit on your phone",
      ],
      items: [
        "One month of posts",
        "Post ideas and hooks",
        "Captions in plain words",
        "Simple picture templates",
        "A posting rhythm",
        "What to post each week",
        "Saved replies for messages",
        "A short handover guide",
      ],
      deliver: "A calendar, templates, and rules you can run yourself.",
    },
    Copywriting: {
      plainName: "The words for your site",
      oneLine:
        "We write the words for your site, offers and emails in plain English.",
      blurb:
        "Words are the cheapest thing to fix and the thing most sites get wrong. We write short " +
        "sentences, real prices and no clever lines that mean nothing.",
      goodIf: [
        "Your site says a lot and explains nothing.",
        "You do not like writing, or you never have time.",
      ],
      youGet: [
        "Final words in a document you can paste",
        "Titles and descriptions for Google",
        "A short guide so you can write more",
      ],
      items: [
        "Website words",
        "Offer and price pages",
        "Email sequences",
        "Product descriptions",
        "Service descriptions",
        "Google titles and descriptions",
        "Question and answer pages",
        "A guide to write more",
      ],
      deliver: "Finished words, ready to paste.",
    },
    "Reports & Presentations": {
      plainName: "Reports and slides people read",
      oneLine:
        "We turn your numbers and ideas into a report or slide deck people finish.",
      blurb:
        "A report nobody reads is a waste of a week. We cut the padding and put the point first. " +
        "Then we design it for the screen or the printer it will be seen on.",
      goodIf: [
        "Your report is due and the words are not written.",
        "Your slides are full of text nobody reads.",
      ],
      youGet: [
        "A finished document or deck",
        "A template you can reuse",
        "The short version on one page",
      ],
      items: [
        "Business reports",
        "Project and school reports",
        "Proposals",
        "Pitch decks",
        "Training slides",
        "One-page summaries",
        "Templates you can reuse",
        "Printing-ready files",
      ],
      deliver: "A finished document and a template, so the next one is quick.",
    },
  } as Record<
    Category,
    {
      plainName: string;
      oneLine: string;
      blurb: string;
      goodIf: string[];
      youGet: string[];
      items: string[];
      deliver: string;
    }
  >,
  /* Written for the person who does not want to read a services page. One
     question per doubt, answered in a sentence or two. */
  faq: {
    eyebrow: "Plain answers",
    title: "Questions about the work.",
    items: [
      {
        q: "What does Easywurld actually do?",
        a: "We build websites for small businesses in Lagos. We also help you show up on Google and write the words. On top of that, we set up simple systems so messages do not get lost.",
      },
      {
        q: "How much does a website cost?",
        a: "It depends on the job, so we ask before we give a price. Tell us what you need on WhatsApp. You get a price in writing before any work starts.",
      },
      {
        q: "Can I start with just one page?",
        a: "Yes. A one-page site is a normal first job. You can add pages later without paying someone to start again.",
      },
      {
        q: "What is SEO, in plain words?",
        a: "It is how you show up when someone types what you sell into Google. Good page titles and real words do most of the work. So do a Google Business Profile and a fast site.",
      },
      {
        q: "Do you only work with businesses in Lagos?",
        a: "No. We are in Lagos and most work happens on WhatsApp, calls and email. A video call works the same from anywhere.",
      },
      {
        q: "How do I start?",
        a: "Send a WhatsApp message saying what you sell and what is not working. You get an answer the same day. The price comes after we know the job.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "What it costs",
    paragraphs: [
      "We do not put one price on this page. A one-page site and a seven-page site are not the same job. You get a number in writing before work starts. It says what is included, and what is not.",
      "Send a short message on WhatsApp about the problem. We ask a few questions, then give you a price. If it is not a job we should take, we will say so.",
    ],
    cta: "Ask for a price",
  },
};

/** Anchor id for a service block. One rule, so a shared link cannot rot. */
export const svcSlug = (c: Category) =>
  c.replace(/[^a-z0-9]+/gi, "-").toLowerCase();

/**
 * The seven services, stated in the shape Google and AI assistants read.
 * "Nobody knows us" is a visibility problem, not a copy problem: this tells a
 * crawler what is sold, where, and by whom, in the same words the page uses.
 */
export const servicesJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Services",
  itemListElement: CATEGORIES.map((c, i) => {
    const d = SERVICES_PAGE.detail[c];
    return {
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: d.plainName,
        description: d.oneLine,
        serviceType: c,
        url: `${SITE_URL}/services#${svcSlug(c)}`,
        areaServed: [
          { "@type": "City", name: BRAND.city },
          { "@type": "Country", name: BRAND.country },
        ],
        provider: {
          "@type": "ProfessionalService",
          name: BRAND.name,
          url: SITE_URL,
          telephone: BRAND.phoneIntl,
          email: BRAND.email,
        },
      },
    };
  }),
});

/** FAQPage for the plain questions on the services page. Generated from the
 *  array that renders the page, so the markup can never drift from the words. */
export const servicesFaqJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SERVICES_PAGE.faq.items.map(f => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

/* ------------------------------------------------------------------ about */

export const ABOUT_PAGE = {
  seo: {
    title: "About Easywurld — A small digital studio in Lagos",
    description:
      "One team for the website, the words, the social media and the follow-up.",
  },
  eyebrow: "About",
  title: "A small studio that cares about the details.",
  intro: [
    "Easywurld is a small digital studio in Lagos. We work with small businesses that want careful work, without the drama that usually comes with it.",
    "We started the studio because we kept seeing the same thing. A business hires a designer, a writer, someone for social media, and a developer. Each one does good work. But they don't talk to each other. So the business ends up saying four different things in four different voices.",
    "So we keep the plan, the design, the words and the systems in one place. Not because we are better at all four than a specialist would be. But because the gaps between them are where small businesses lose the most money.",
  ],
  honest: {
    title: "What we are honest about",
    paragraphs: [
      "We are a young studio. All the work on this site is concept or sample work, and every project says so on its card. We have no client logos to show you. We have not made up testimonials, and we don't quote sales numbers we can't prove.",
    ],
    projectsLink: "projects",
    after:
      "Each one has a case study that explains the problem, the choice we made, and what we would change. That tells you more than a wall of logos.",
  },
  turnDown: {
    title: "What we turn down",
    body:
      "Work that needs a claim we can't back up. Systems that pretend to be a person where that " +
      "matters — health, money, anything with a legal result. And if the honest answer is that " +
      "you don't need us yet, we will say so.",
  },
  how: {
    eyebrow: "How we work",
    title: "Four steps, in order. Each one ends with something real.",
    columns: [
      [
        {
          title: "You talk to the person doing the work",
          body: "Nobody passes messages along for us, and no one new takes over after the first meeting. The person you talk to first is the person who does the work.",
        },
        {
          title: "Everything is handed to you",
          body: "Templates, content plans, guides. If you can't run it after we leave, we have given you a problem, not a solution.",
        },
      ],
      [
        {
          title: "We write things down",
          body: "We put the decisions, the scope, the price and what is not included in writing, before any work starts. Most arguments in this business are really missing paperwork.",
        },
        {
          title: "We will tell you to spend less",
          body: "If a smaller job fixes the problem, that is what we will suggest. It is a smaller bill for us and a better result for you. The second one matters more.",
        },
      ],
    ],
  },
  cta: {
    title: "Tell us what you're trying to solve.",
    whatsapp: "Message us on WhatsApp",
    contact: "Send a brief",
  },
};

/* ---------------------------------------------------------------- contact */

export const CONTACT_PAGE = {
  seo: {
    title: "Contact Easywurld — Start a project",
    description:
      "Email info@easywurld.com.ng, WhatsApp 0905 069 0837, or send a short brief. Tell us what " +
      "you are trying to solve and we reply the same working day.",
  },
  eyebrow: "Contact",
  title: "Tell us what you're trying to solve.",
  lead:
    "A question, half an idea, or a project ready to start. WhatsApp is the fastest way to " +
    "reach us. We usually reply the same day.",
  whatsappTitle: "Straight to WhatsApp",
  whatsappBody:
    "If you would rather just talk, skip the form. Tell us the problem in one sentence and we " +
    "will take it from there.",
  emailTitle: "Or send an email",
  emailBody:
    "Plain email works too. It is the same inbox we read every working day, usually the same " +
    "day you write.",
  nextTitle: "What happens next",
  next: [
    "We reply with questions, or tell you it is not a good fit.",
    "A short call. Fifteen minutes, no slide deck.",
    "A written plan and a price, before anything starts.",
  ],
  /* Reworded from "most of our clients are one WhatsApp message and one time
     zone away", which implied a client base that does not exist yet. */
  location:
    "We are based in Lagos, Nigeria. We work with businesses anywhere, but most " +
    "conversations start with one WhatsApp message.",
  form: {
    /* The field labels and hints live in data/leads.ts — one copy for the
       contact form, the free-review form, the slide-in card and the footer. */
    kicker: "Send a short brief",
    submit: "Send the brief",
    footnote:
      "We save your name, email and — if you add one — your WhatsApp number so we can reply. " +
      "Nothing is sold or shared. Ask us to delete it any time.",
    whatsappInstead: "Prefer WhatsApp? Send it there instead",
  },
  fallbackService: "Not sure yet",
};

/* ------------------------------------------------------------- free review */

export const FREE_REVIEW_PAGE = {
  seo: {
    title: "Free website review for Lagos businesses | Easywurld",
    description:
      "Send us your link. Within 24 hours you get a voice note and three points: what is " +
      "costing you enquiries, what to fix first, and what to leave alone. No charge, no sales call.",
  },
  eyebrow: "Free website review",
  title: "Send us your link. We'll tell you what's costing you enquiries.",
  lead:
    "Within 24 hours you get a voice note and three points: what is costing you enquiries, " +
    "what to fix first, and what to leave alone for now.",
  cta: "Send my link on WhatsApp",
  meta: "Free · 24 hours · No sales call",
  whatsappTemplate:
    "Hello Easywurld, I'd like the free 3-point website review.\n\nMy site: \nMy business: \nWhat we sell: ",
  get: {
    eyebrow: "What you get",
    title: "Three things, and nothing you have to sign up for.",
    items: [
      {
        n: "01",
        title: "A voice note",
        body: "Sixty to ninety seconds, recorded while we look at your site on a real phone. Not a document nobody opens.",
      },
      {
        n: "02",
        title: "Three points, written down",
        body: "The one costing you enquiries. The easy one you can fix this week. And the one to leave alone for now.",
      },
      {
        n: "03",
        title: "An honest answer",
        body: "If your site is fine, or the person who built it is doing a good job, we say so. That is a useful result too.",
      },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Three steps. You only do the first one.",
    steps: [
      {
        title: "Send your link",
        body: "WhatsApp is fastest. Your web address, your business name, and one line about what you sell.",
      },
      {
        title: "We check it properly",
        body: "We open it on a phone on mobile data, time how long it takes, and run it through Google's speed test.",
      },
      {
        title: "You get it within a day",
        body: "The voice note and the three points land in the same WhatsApp thread. No form, no account, no call.",
      },
    ],
    noteLabel: "What you need to send:",
    note:
      "your link, your business name, and one line about what you sell. That is all. If you " +
      "have a website you are unhappy with, or no website yet and a social page instead, " +
      "both are fine.",
  },
  not: {
    eyebrow: "What this is not",
    title: "So you know what you're getting into.",
    items: [
      "Not a sales call. We won't phone you or ask you to book a meeting.",
      "No obligation. Most people read the review and fix the easy things themselves. That is a fine outcome.",
      "We don't fix it for free. The review tells you what to do. Building it is the paid work.",
      "No list, no spam. We ask for an email so we can send the review to you. One follow-up, then we leave it.",
      "If your current person is doing a good job, we say so. We would rather keep our word than win a project.",
    ],
  },
  cta2: {
    title: "Ready when you are.",
    lead:
      "Send your link and we'll get started. One review per business, and it stays free while " +
      "we're building our own record.",
    whatsapp: "Send my link on WhatsApp",
    contact: "I already know what I need",
  },
};

/* ------------------------------------------------------ crawler pre-render */

/**
 * Static HTML injected into index.html#prerender for crawlers, and removed the
 * moment the app mounts. Generated from the same copy the pages render, so the
 * three homepage copies that used to drift apart can no longer disagree.
 */
export function renderPrerender() {
  const serviceLines = HOME_SERVICES.items
    .map(
      s =>
        `        <h2><a href="/services#${svcSlug(s.category)}">${s.title}</a></h2>` +
        `\n        <p>${s.body}</p>`
    )
    .join("\n");

  /* The answers are also here, in the crawler copy, because a scriptless
     crawler that never runs the router still gets the studio's real answers
     rather than a single homepage paragraph. */
  const answerLines = ANSWERS.map(
    a =>
      `        <h2>${a.question}</h2>\n        <p>${a.short}</p>` +
      `\n        <p><a href="/answers#${a.slug}">Read the full answer</a></p>`
  ).join("\n");

  return `
      <header>
        <p>${BRAND.name} — ${BRAND.slogan}</p>
        <nav aria-label="Primary"><a href="/projects">Projects</a> <a href="/services">Services</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav>
      </header>
      <main>
        <h1>${HOME_HERO.title}</h1>
        <p>${HOME_HERO.lead}</p>
        <p><a href="/projects">Explore our work</a> · <a href="${BRAND.whatsapp}">${HOME_HERO.primary}</a></p>

${serviceLines}

        <h2>Questions people ask us</h2>
${answerLines}

        <h2>Contact ${BRAND.name}</h2>
        <address>
          ${BRAND.city}, ${BRAND.country}.
          Email: <a href="${BRAND.emailHref}">${BRAND.email}</a>.
          WhatsApp and phone: <a href="${BRAND.whatsapp}">${BRAND.phoneDisplay}</a>.
        </address>
        <p>Tell us what you are trying to solve. Your name, email, a WhatsApp number if you want the faster reply, what you need help with, and a link to your website or social page.</p>
      </main>`;
}
