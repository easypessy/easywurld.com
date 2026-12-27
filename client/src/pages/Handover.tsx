import { Link } from "wouter";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/content";
import { Seo, Reveal } from "@/components/site/Layout";

/**
 * The nine-point handover standard, published on purpose.
 *
 * Every website we hand over is checked against these nine points before
 * the client is asked for the balance. Points 8 and 9 are the ones most
 * people never hear out loud: the site must still run without us, and the
 * renewal costs and dates are in writing before you pay.
 */

const POINTS: { title: string; why: string; body: string }[] = [
  {
    title: "Domain registered in your name",
    why: "Ownership",
    body: "The domain is registered to you, from day one. Not to us, not to a reseller account you cannot reach. If you ever leave, the name leaves with you.",
  },
  {
    title: "Hosting owned by you",
    why: "No lock-out",
    body: "The hosting account is yours. We get access only while we build, and that access ends when the work ends.",
  },
  {
    title: "Written project scope",
    why: "No moving target",
    body: "What is included, what is not, and what \"finished\" looks like — written down before we start, so neither side is guessing later.",
  },
  {
    title: "Fully tested before handover",
    why: "It works",
    body: "Tested on a real phone, on a slow connection, through every form and button. Not \"it looks nice in a presentation\" — it works.",
  },
  {
    title: "Admin credentials and documentation handed over",
    why: "No hostage-taking",
    body: "Logins, where things live, and plain notes on how to change the basics. You can run the site without asking us anything.",
  },
  {
    title: "Backup and handover procedure documented",
    why: "Recoverable",
    body: "How the site is backed up, and how it would be restored, written down. If something breaks, recovery is a procedure, not a panic.",
  },
  {
    title: "Support period agreed before payment",
    why: "No surprise bill",
    body: "How long we support the site after handover, and what that covers, agreed in writing before the final payment — not invented after it.",
  },
  {
    title: "The site must run without Easywurld",
    why: "If we vanish, you're fine",
    body: "This is the rule that matters most. If Easywurld disappeared tomorrow, your site would still be up, yours, and usable. We build so you never need our permission to exist online.",
  },
  {
    title: "Renewal costs and dates in writing",
    why: "The quiet trap",
    body: "Domain cost, hosting cost, and what year two looks like — disclosed in writing up front. Renewals are where small sites get quietly locked in. Ours are on the table from the start.",
  },
];

export default function Handover() {
  return (
    <>
      <Seo
        title="Our handover standard — nine points, in writing | Easywurld"
        description="Every website we hand over is checked against this nine-point standard: domain and hosting in your name, tested before handover, and a site that still runs without us."
        path="/handover"
      />
      <section style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">How we hand over</p>
            <h1 style={{ maxWidth: "18ch" }}>Your site must run without us.</h1>
            <p className="lead" style={{ maxWidth: "58ch", marginTop: 18 }}>
              This is the standard every Easywurld website is handed over to —
              all nine points, in writing, before the balance is paid. Hold
              any web person to it. Including us.
            </p>
            <p className="kicker" style={{ marginTop: 20 }}>
              9 points · Easywurld, {BRAND.city} ·{" "}
              <a href={BRAND.emailHref} className="textlink">
                {BRAND.email}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap-narrow">
          {POINTS.map((p, i) => {
            const highlight = i === 7; // point 8
            return (
              <Reveal key={p.title} delay={Math.min(i * 30, 120)}>
                <article
                  className="answer"
                  style={
                    highlight
                      ? {
                          borderLeft: "6px solid var(--accent)",
                          background: "var(--paper)",
                          paddingLeft: 22,
                        }
                      : undefined
                  }
                >
                  <h2>
                    {i + 1}. {p.title}
                  </h2>
                  <p className="answer-short">{p.why}.</p>
                  <p>{p.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section style={{ background: "var(--beige)" }}>
        <div className="wrap-narrow">
          <Reveal>
            <h2 style={{ maxWidth: "24ch" }}>
              If Easywurld disappears tomorrow, you're fine.
            </h2>
            <p className="lead" style={{ maxWidth: "54ch" }}>
              That is not a slogan. It is what happens when the domain, the
              hosting, the logins and the renewal dates are all in your name
              and in writing. Check us on it — start with a free three-point
              review of what you have now.
            </p>
            <p
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 26,
              }}
            >
              <Link href="/free-review" className="btn btn-ghost">
                Get a free 3-point review <ArrowUpRight size={16} />
              </Link>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <MessageCircle size={17} /> Message us on WhatsApp
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
