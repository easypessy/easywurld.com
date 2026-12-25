/**
 * ANSWERS — the question-first page.
 *
 * Written for answer engines as much as for people. Each entry is a real
 * question a Lagos small business owner types or asks an assistant, followed by
 * a short answer that can stand alone as a citation, then the detail.
 *
 * Rules that keep this honest (see README's honesty rules):
 *  - no client, result, ranking or statistic is claimed
 *  - ₦5,000 is the only price we show, not even a range for anything else;
 *    people tell us the job first
 *  - every "we" statement describes how the studio actually works
 */

export type Answer = {
  slug: string;
  question: string;
  /** 40–70 words. Self-contained: this is the paragraph an assistant quotes. */
  short: string;
  detail: string[];
  links?: { label: string; href: string }[];
};

export const ANSWERS_PAGE = {
  seo: {
    title: "Websites, SEO & AEO: answers for Nigerian businesses | Easywurld",
    description:
      "Straight answers on websites, Google ranking, AI search (AEO) and WhatsApp enquiries for Lagos business owners — from the studio that does the work.",
  },
  eyebrow: "Answers",
  title: "The questions we get asked, answered properly.",
  lead: "No blog padding. Each answer below is the short version first, then the detail if you want it. If your question is not here, email us and we will add it.",
} as const;

export const ANSWERS: Answer[] = [
  {
    slug: "website-cost-lagos",
    question: "How much does a website cost in Lagos?",
    short:
      "It depends on the job, so we ask what you need before we give a price. The price moves with the number of pages, who writes the words, and whether you need bookings or payments. Message us on WhatsApp first. We quote after a fifteen-minute call, never before, and you get it in writing.",
    detail: [
      "Anyone who quotes you a number before understanding your business is guessing. What actually changes the price: the number of pages, whether you supply words and photos, whether people need to book or pay on the site, and how many rounds of changes there are.",
      "We publish fixed prices for the small, self-guided products (₦5,000 each) so you can check how we think before you spend more. For websites, you get a written scope and a price before anything starts.",
    ],
    links: [
      { label: "See the ₦5,000 offers", href: "/offers" },
      { label: "Start with a free review", href: "/free-review" },
    ],
  },
  {
    /* Google's AI Overview currently describes Easywurld as a "digital marketing
       agency" that sells toolkits. This answer exists to correct that in the
       studio's own words, where an assistant can quote it. */
    slug: "is-easywurld-an-agency",
    question: "Is Easywurld an agency?",
    short:
      "No. Easywurld is a small web design studio in Lagos, not an agency with departments. The person who answers your message is the person who does the work, and we take fewer projects because of it. We build websites, help them show up on Google, and set up simple systems so enquiries do not go cold.",
    detail: [
      "An agency usually means an account manager, a design team and a separate developer, with a handover between each one. Here it is one small team, and the gaps between those roles are where small businesses lose the most time and money.",
      "That also means we are not the right fit for every job. If you need a large campaign across five channels at once, a bigger agency will serve you better, and we will say so.",
    ],
    links: [
      { label: "What we do, in plain words", href: "/services" },
      { label: "How we work", href: "/about" },
    ],
  },
  {
    /* The guides are the loudest thing about Easywurld online, partly because
       the ₦5,000 price is quotable. This answer keeps them in proportion. */
    slug: "what-are-the-5000-guides",
    question: "What are the ₦5,000 guides?",
    short:
      "A guide is a file you buy for ₦5,000. Each one covers a single job, such as answering WhatsApp messages faster. You get the words to send, the templates and a checklist. Then you do the work yourself. There is no call and no setup from us.",
    detail: [
      "It is for the owner who wants to fix one thing this week without paying for a project. If you would rather someone build it for you, that is a website job, not a guide.",
      "Every guide has a page listing what is inside, what it will not do, and who it is for. You can read that page before you pay anything.",
    ],
    links: [
      { label: "See the nine guides", href: "/offers" },
      { label: "What a website job involves", href: "/services#web-design" },
    ],
  },
  {
    slug: "website-timeline",
    question: "How long does it take to build a small business website?",
    short:
      "A clear five to seven page site with words written for you takes about two to four weeks from the call to launch. One-page offers and landing pages take days. The thing that slows projects down is almost never design — it is waiting on your photos, your prices, or one decision-maker's feedback.",
    detail: [
      "We work in three passes: structure and words, then design, then build and check. You see something real after the first pass, not a mood board.",
      "If you can give us one decision-maker, real photos, and your actual prices in week one, the timeline holds. Without those, every site takes longer, whatever the studio promises.",
    ],
  },
  {
    slug: "do-i-need-a-website",
    question: "Do I need a website if I already sell on Instagram or WhatsApp?",
    short:
      "Not always — but a site earns its keep when strangers check you before buying. Instagram shows your work; a website answers the boring questions at 11pm: what you sell, what it costs, where you are, how to pay. If people already trust you by the time they message, Instagram alone can be enough.",
    detail: [
      "The honest test: ask five recent customers how they decided. If they all came from people who already knew you, a site is a nice-to-have. If any of them looked you up first and could not find anything, that is the gap a site fills.",
      "A single clear page can be enough. It does not need to be nine pages with a blog nobody updates.",
    ],
  },
  {
    slug: "not-showing-on-google",
    question: "Why is my website not showing up on Google?",
    short:
      "The four usual causes: Google has not found the site, the pages are blocked by a setting in the code, the page targets words nobody searches, or the site is too new and has no links or signals yet. Search Console tells you which one it is in about ten minutes.",
    detail: [
      "Start with Search Console — it is free, and it shows whether Google has indexed your pages. If the page is not indexed, fix access first: robots.txt, a noindex tag, or a missing sitemap.",
      "If it is indexed and still invisible, the problem is words and competition. A page titled “Welcome to our company” cannot rank for “emergency plumber in Ikeja”, no matter how long it sits there.",
      "New sites also compete against pages that have existed for years. That is normal, and it is why local listings and reviews matter alongside the site.",
    ],
    links: [
      { label: "Free 3-point review of your site", href: "/free-review" },
      {
        label: "Lagos Local Visibility Starter",
        href: "/offers/lagos-local-visibility-starter",
      },
    ],
  },
  {
    slug: "what-is-seo-nigeria",
    question: "What does SEO mean for a Nigerian small business?",
    short:
      "SEO is making your pages the answer Google gives when someone nearby searches for what you sell. For a small business it is mostly three things: page titles and descriptions written in the words customers use, a complete Google Business Profile, and pages that load quickly on a phone on mobile data.",
    detail: [
      "You do not need a hundred blog posts. You need one honest page per service, named the way people search — “office cleaning in Lekki”, not “our solutions”.",
      "Speed matters more here than in most markets, because your visitor is often on a mid-range Android phone on patchy data. A site that takes eight seconds to show something has already lost them.",
    ],
  },
  {
    slug: "what-is-aeo",
    question:
      "What is AEO, and how do I show up in ChatGPT or Google's AI answers?",
    short:
      "AEO — answer engine optimisation — is making your site easy for AI assistants to quote. In practice: clear question-and-answer pages, plain factual sentences, your name, city and services stated in text, and structured data in the code. Assistants quote pages they can parse and verify; vague marketing copy gets skipped.",
    detail: [
      "This page is the example. Every answer starts with a short, self-contained paragraph, then the detail. That shape is what an assistant can lift without distorting it.",
      "The other half is being findable at all. Assistants lean on pages that already exist in search results, so classic SEO still does the heavy lifting. AEO changes how you write, not whether you need it.",
      "Two things you can do this week: write one page answering the questions customers actually ask, and make sure your address, phone and services are in plain text rather than locked inside an image.",
    ],
  },
  {
    slug: "more-whatsapp-messages",
    question: "How do I get more WhatsApp messages from my website?",
    short:
      "Put one clear next step on every screen, and make it the thing people already do. For most Nigerian businesses that is “Message us on WhatsApp”, not a form. Then remove reasons to hesitate: show a price range, delivery time, location, and what happens after they send the message.",
    detail: [
      "The message button should carry the context: which page they were on, and what they were looking at. That one detail raises the quality of every conversation.",
      "Answer times matter more than wording. If messages arrive at 9pm, a saved reply that says when you will respond beats silence.",
      "Forms still help, but as a second door. Some people will not open WhatsApp; they will type a name and email. Offer both.",
    ],
    links: [
      {
        label: "Chat-to-Customer Playbook",
        href: "/offers/chat-to-customer-playbook",
      },
    ],
  },
  {
    slug: "homepage-content",
    question: "What should a small business homepage say?",
    short:
      "In the first screen: what you sell, who it is for, and one next step. Then proof — real photos, real prices or ranges, where you are. Most homepages fail because they describe the owner's pride instead of the visitor's problem, and because the next step is buried three screens down.",
    detail: [
      "The ten-second test: show the page to someone who does not know you and ask what the business does and what they should do next. If they hesitate, the page needs work, not more design.",
      "Order that works: headline, one line of explanation, primary action, what you offer, proof, location and hours, then the ask again.",
    ],
    links: [
      {
        label: "Clear Homepage Blueprint",
        href: "/offers/clear-homepage-blueprint",
      },
    ],
  },
  {
    slug: "google-business-profile",
    question: "Do I need a Google Business Profile?",
    short:
      "If you serve customers in a place, yes — it is free and it is often what people see before your website. Fill in the category, hours, area and photos, then ask happy customers for reviews without incentives. An empty profile does nothing; a complete one is the cheapest local visibility you can get.",
    detail: [
      "Keep the name exactly as it appears on your signage. Adding keywords to it is against Google's rules and can cost you the listing.",
      "Reviews: ask in person, right after a good job, and reply to every one. Never buy them — fake reviews are both a policy violation and a lie to your customer.",
    ],
    links: [
      {
        label: "Lagos Local Visibility Starter",
        href: "/offers/lagos-local-visibility-starter",
      },
    ],
  },
  {
    slug: "who-writes-the-words",
    question: "Do you write the website content, or do I?",
    short:
      "We write it. Words are half the work and the half most studios skip. We interview you for about an hour, draft every page, and you correct facts and tone. You still supply the things only you know: real prices, delivery terms and proof you can stand behind.",
    detail: [
      "We do not invent testimonials, client names or numbers. If you have no proof yet, the page is written to be clear and useful without pretending.",
      "Same goes for photos. Stock photography of strangers is worse than an honest phone photo of your actual shop.",
    ],
    links: [{ label: "See the services", href: "/services" }],
  },
  {
    slug: "is-my-site-slow",
    question: "How do I know if my website is too slow?",
    short:
      "Open it on a phone on mobile data, not office wifi. If the page is not readable within about three seconds, it is too slow for most visitors. Google's PageSpeed Insights gives you the number, but the phone test is the one that matches your customer.",
    detail: [
      "The usual culprits are big unoptimised images, too many fonts and tracking scripts, and cheap shared hosting. The first two are fixable in an afternoon.",
      "Speed is not a score to chase. It is the difference between a visitor reading your offer and a visitor leaving.",
    ],
    links: [
      {
        label: "Website Launch & Care Handbook",
        href: "/offers/website-launch-and-care-handbook",
      },
    ],
  },
  {
    slug: "working-outside-lagos",
    question: "Do you only work with businesses in Lagos?",
    short:
      "No. Easywurld is based in Lagos and most conversations start there, but the work happens over WhatsApp, email and calls, so a business in Ibadan, Abuja, Port Harcourt or outside Nigeria is no harder. What matters is that you can make decisions quickly and give honest feedback.",
    detail: [
      "Time zones have not been a problem so far. We keep one thread per project on WhatsApp so nothing important lives in someone's memory.",
    ],
    links: [{ label: "Get in touch", href: "/contact" }],
  },
  {
    slug: "what-happens-after-free-review",
    question: "What happens after the free website review?",
    short:
      "You get a voice note and three written points within 24 hours: what is costing you enquiries, what to fix first, and what to leave alone. Then it is your call. There is no follow-up sales sequence — if you want help building it, you ask; if you fix it yourself, that is a fine outcome.",
    detail: [
      "We do not phone you or book you into a meeting. One review per business.",
      "If your site is genuinely fine, we say so. That is a result too.",
    ],
    links: [{ label: "Get the free review", href: "/free-review" }],
  },
  {
    /* People hear the name as the two English words "easy world" and search
       for that. This answer teaches Google (and the person) the one-letter
       difference, in the studio's own words, without renaming the business. */
    slug: "searched-easyworld",
    question: "I searched for “Easyworld”. Is that Easywurld?",
    short:
      "Yes, you probably found us. Our name is spelled Easywurld, with a u after the w: E-A-S-Y-W-U-R-L-D. If the result you opened is easywurld.com.ng, that is this studio. “Easyworld”, without the u, is the common misspelling people type after hearing the name.",
    detail: [
      "Easywurld sounds like the two English words “easy world”, but the second word is spelled w-u-r-l-d. That one letter is why people miss us in search and type the wrong address.",
      "Other businesses elsewhere use similar names, so check the address before you message: ours ends in easywurld.com.ng. Save it with the u, or start from the contact page and we will reply on WhatsApp or email.",
    ],
    links: [
      { label: "See what we do", href: "/services" },
      { label: "Get in touch", href: "/contact" },
    ],
  },
  {
    slug: "what-data-you-keep",
    question: "What do you do with my name, email and phone number?",
    short:
      "We keep your name, email and — if you give it — your WhatsApp number so we can reply to your enquiry. It sits in a private spreadsheet only Easywurld can open. We do not sell it, share it, or add you to a newsletter unless you tick that box. Ask and we delete it.",
    detail: [
      "The site uses Vercel Analytics, which is cookie-free and does not build a profile of you. There is no advertising pixel on the forms themselves.",
      "You can ask for a copy of what we hold, or ask us to delete it, by emailing info@easywurld.com.ng. The full detail is on the privacy page.",
    ],
    links: [{ label: "Privacy and data", href: "/privacy" }],
  },
];

export const answerById = (slug: string) => ANSWERS.find(a => a.slug === slug);

/** FAQPage structured data. Built from the same array the page renders. */
export const answersJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ANSWERS.map(a => ({
    "@type": "Question",
    name: a.question,
    acceptedAnswer: { "@type": "Answer", text: a.short },
  })),
});
