import { Link } from "wouter";
import { Mail, MessageCircle } from "lucide-react";
import { CATEGORIES } from "@/data";
import { BRAND, CONTACT_PAGE } from "@/data/content";
import { Seo, Reveal, JsonLd, breadcrumbs } from "@/components/site/Layout";
import LeadForm from "@/components/site/LeadForm";
import HonestLine from "@/components/site/HonestLine";
import Docket from "@/components/site/Docket";

const {
  seo,
  eyebrow,
  title,
  lead,
  whatsappTitle,
  whatsappBody,
  emailTitle,
  emailBody,
  nextTitle,
  next,
  location,
  form,
} = CONTACT_PAGE;

export default function Contact() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/contact" />
      <JsonLd
        id="contact-crumbs"
        data={breadcrumbs(
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" }
        )}
      />

      <section style={{ paddingBottom: 24 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h1 style={{ maxWidth: "14ch" }}>{title}</h1>
            <HonestLine>One message is enough to start. No call required.</HonestLine>
            <p className="lead" style={{ maxWidth: "50ch", marginTop: 16 }}>
              {lead}
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <Reveal>
            <div>
              <h3>{whatsappTitle}</h3>
              <p>{whatsappBody}</p>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <MessageCircle size={18} /> {BRAND.phoneDisplay}
              </a>

              {/* The address is a real mailbox on Zoho Mail — not an alias that
                  disappears into a black hole. */}
              <div
                style={{
                  marginTop: 32,
                  borderTop: "1px solid var(--line)",
                  paddingTop: 26,
                }}
              >
                <h3>{emailTitle}</h3>
                <p>{emailBody}</p>
                <a href={BRAND.emailHref} className="btn btn-ghost">
                  <Mail size={18} /> {BRAND.email}
                </a>
              </div>

              <div
                style={{
                  marginTop: 32,
                  borderTop: "1px solid var(--line)",
                  paddingTop: 26,
                }}
              >
                <h3>{nextTitle}</h3>
                <ol
                  style={{
                    paddingLeft: 18,
                    color: "var(--ink-2)",
                    fontSize: "var(--t-sm)",
                    lineHeight: 1.9,
                  }}
                >
                  {next.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              </div>

              <div className="note" style={{ marginTop: 26 }}>
                <p style={{ marginBottom: 0 }}>
                  {location}{" "}
                  <Link href="/privacy" className="textlink">
                    What we do with your details
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div
              style={{
                background: "var(--white)",
                border: "1px solid var(--line)",
                padding: "30px 28px",
              }}
            >
              <p className="kicker" style={{ marginBottom: 22 }}>
                {form.kicker}
              </p>

              <LeadForm
                source="contact page"
                interest="project"
                variant="brief"
                askBusiness
                askMessage
                askLink
                needOptions={[...CATEGORIES, CONTACT_PAGE.fallbackService]}
                submitLabel={form.submit}
              />

              <p className="hint" style={{ marginTop: 14 }}>
                {form.footnote}
              </p>

              <p className="hint" style={{ marginTop: 10 }}>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="textlink"
                >
                  {form.whatsappInstead}
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Docket
            no="06"
            line="One message is enough. A written reply comes back, not a sales call."
            held="The ways to reach us, and the four things we need to know."
            next="Send it. If we are wrong for the job, the reply says so plainly."
            terms="0905 069 0837 · info@easywurld.com.ng · Monday to Saturday, 09:00–18:00 · No hourly rate"
          />
        </div>
      </section>
    </>
  );
}
