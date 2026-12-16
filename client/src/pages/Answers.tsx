import { Link } from "wouter";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ANSWERS, ANSWERS_PAGE, answersJsonLd } from "@/data/answers";
import { BRAND } from "@/data/content";
import { LEAD_COPY } from "@/data/leads";
import { Seo, Reveal, JsonLd, breadcrumbs } from "@/components/site/Layout";
import LeadForm from "@/components/site/LeadForm";

const { seo, eyebrow, title, lead } = ANSWERS_PAGE;

/**
 * The answer page. Written question-first so it can be quoted by a search
 * result, a voice assistant or an AI answer without being distorted. The
 * FAQPage structured data is generated from the same array that renders the
 * page, so the two cannot disagree.
 */
export default function Answers() {
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path="/answers"
        type="article"
      />
      <JsonLd id="answers-faq" data={answersJsonLd()} />
      <JsonLd
        id="answers-crumbs"
        data={breadcrumbs(
          { name: "Home", path: "/" },
          { name: "Answers", path: "/answers" }
        )}
      />

      <section style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h1 style={{ maxWidth: "20ch" }}>{title}</h1>
            <p className="lead" style={{ maxWidth: "56ch", marginTop: 18 }}>
              {lead}
            </p>
            <p className="kicker" style={{ marginTop: 20 }}>
              {ANSWERS.length} answers · Easywurld, {BRAND.city} ·{" "}
              <a href={BRAND.emailHref} className="textlink">
                {BRAND.email}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Jump list — helps people and gives crawlers an obvious table of contents. */}
      <section style={{ paddingTop: 0, paddingBottom: 10 }}>
        <div className="wrap">
          <ul className="answer-jump">
            {ANSWERS.map(a => (
              <li key={a.slug}>
                <a href={`#${a.slug}`}>{a.question}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap-narrow">
          {ANSWERS.map((a, i) => (
            <Reveal key={a.slug} delay={Math.min(i * 30, 120)}>
              <article id={a.slug} className="answer">
                <h2>{a.question}</h2>
                <p className="answer-short">{a.short}</p>
                {a.detail.map(para => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
                {a.links && (
                  <p className="answer-links">
                    {a.links.map(l => (
                      <Link key={l.href} href={l.href} className="textlink">
                        {l.label} →
                      </Link>
                    ))}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--beige)" }}>
        <div className="wrap-narrow">
          <Reveal>
            <h2 style={{ maxWidth: "22ch" }}>
              Not answered here? Ask, and we will add it.
            </h2>
            <p className="lead" style={{ maxWidth: "52ch" }}>
              {LEAD_COPY.privacyNote}
            </p>
            <p
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginBottom: 26,
              }}
            >
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <MessageCircle size={17} /> WhatsApp
              </a>
              <a href={BRAND.emailHref} className="btn btn-ghost">
                <Mail size={17} /> {BRAND.email}
              </a>
            </p>
            <div
              style={{
                background: "var(--white)",
                border: "1px solid var(--line)",
                padding: "26px 24px",
              }}
            >
              <LeadForm
                source="answers page"
                interest="project"
                variant="brief"
                askMessage
                submitLabel="Ask the question"
              />
              <p className="hint" style={{ marginTop: 12 }}>
                Name, email and a WhatsApp number if you want the fast answer.{" "}
                <Link href="/privacy" className="textlink">
                  How we handle it
                </Link>
                .
              </p>
            </div>
            <p style={{ marginTop: 26 }}>
              <Link href="/free-review" className="textlink">
                Or get the free three-point website review{" "}
                <ArrowUpRight size={14} />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
