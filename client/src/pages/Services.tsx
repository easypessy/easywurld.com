import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, countFor } from "@/data";
import {
  BRAND,
  SERVICES_PAGE,
  servicesFaqJsonLd,
  servicesJsonLd,
  svcSlug,
} from "@/data/content";
import { Seo, Reveal, JsonLd, breadcrumbs } from "@/components/site/Layout";
import HonestLine from "@/components/site/HonestLine";
import Docket from "@/components/site/Docket";

const { seo, eyebrow, title, lead, inShort, detail, faq, pricing } =
  SERVICES_PAGE;

/**
 * The services page, written for someone who is not going to read a services
 * page. Every block answers the same three questions in the same order: what is
 * it, is it for me, what do I get. The plain wording is enforced by
 * client/src/data/services.test.ts.
 */
export default function Services() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/services" />
      <JsonLd id="services-list" data={servicesJsonLd()} />
      <JsonLd id="services-faq" data={servicesFaqJsonLd()} />
      <JsonLd
        id="services-crumbs"
        data={breadcrumbs(
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" }
        )}
      />

      <section style={{ paddingBottom: 24 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h1 style={{ maxWidth: "18ch" }}>{title}</h1>
            <HonestLine>If you do not need us yet, we will say so.</HonestLine>
            <p className="lead" style={{ maxWidth: "54ch", marginTop: 18 }}>
              {lead}
            </p>
          </Reveal>
        </div>
      </section>

      {/* The three-second version. If someone reads nothing else, this is what
          they should be able to repeat back. */}
      <section style={{ background: "var(--beige)", paddingBlock: 44 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{inShort.eyebrow}</p>
            <p
              style={{
                fontSize: "var(--t-lg)",
                lineHeight: 1.35,
                maxWidth: "46ch",
                color: "var(--ink)",
              }}
            >
              {inShort.line}
            </p>
            <div className="svc-short">
              {inShort.items.map(item => (
                <div key={item.title}>
                  <h3 style={{ fontSize: "var(--t-md)", marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "var(--t-sm)",
                      color: "var(--ink-2)",
                      margin: 0,
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {CATEGORIES.map((c, i) => {
        const d = detail[c];
        const alt = i % 2 === 1;
        return (
          <section
            key={c}
            id={svcSlug(c)}
            style={{
              background: alt ? "var(--beige)" : "transparent",
              paddingBlock: "clamp(44px,5.5vw,76px)",
              scrollMarginTop: 90,
            }}
          >
            <div className="wrap">
              <Reveal>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "0.9fr 1.4fr",
                    gap: 56,
                  }}
                  className="svc-detail"
                >
                  <div>
                    <p className="eyebrow">
                      0{i + 1} · {c}
                    </p>
                    <h2 style={{ fontSize: "var(--t-xl)", maxWidth: "16ch" }}>
                      {d.plainName}
                    </h2>
                    <Link
                      href={`/projects?c=${encodeURIComponent(c)}`}
                      className="textlink"
                    >
                      {countFor(c)} example projects{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <div>
                    {/* Plain sentence first, then the detail. Someone skimming
                        gets the answer before the explanation. */}
                    <p
                      style={{
                        fontSize: "var(--t-md)",
                        color: "var(--ink)",
                        marginBottom: 14,
                      }}
                    >
                      {d.oneLine}
                    </p>
                    <p style={{ color: "var(--ink-2)", maxWidth: "56ch" }}>
                      {d.blurb}
                    </p>

                    <h3
                      style={{
                        fontSize: "var(--t-sm)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginTop: 26,
                        marginBottom: 10,
                        color: "var(--ink-2)",
                      }}
                    >
                      This is for you if
                    </h3>
                    <ul className="svc-good">
                      {d.goodIf.map(g => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>

                    <div className="note" style={{ marginTop: 24 }}>
                      <p style={{ marginBottom: 8 }}>
                        <strong>What you get</strong>
                      </p>
                      <ul className="svc-get">
                        {d.youGet.map(y => (
                          <li key={y}>{y}</li>
                        ))}
                      </ul>
                    </div>

                    <ul className="svc-items">
                      {d.items.map(it => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section id="faq">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <Reveal>
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 style={{ maxWidth: "24ch" }}>{faq.title}</h2>
            <div style={{ marginTop: 26 }}>
              {faq.items.map(f => (
                <div key={f.q} className="svc-faq-item">
                  <h3 style={{ fontSize: "var(--t-md)", marginBottom: 8 }}>
                    {f.q}
                  </h3>
                  <p style={{ color: "var(--ink-2)", margin: 0 }}>{f.a}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 26 }}>
              <Link href="/answers" className="textlink">
                More questions, answered properly →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ background: "var(--green)", color: "var(--beige)" }}>
        <div className="wrap grid-2">
          <div>
            <p className="eyebrow" style={{ color: "#9FB3A6" }}>
              {pricing.eyebrow}
            </p>
            <h2 style={{ color: "var(--paper)", maxWidth: "14ch" }}>
              {pricing.title}
            </h2>
          </div>
          <div>
            {pricing.paragraphs.map(t => (
              <p key={t.slice(0, 24)} style={{ color: "#C3D2C8" }}>
                {t}
              </p>
            ))}
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
              style={{ marginTop: 10 }}
            >
              {pricing.cta}
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Docket
            no="02"
            line="Seven services, written the same way: what it is, whether it is for you, what you get."
            held="All seven, each with its own block and the questions people ask."
            next="Tell us the job in one message. If we are wrong for it, the reply says so."
            terms="Websites: a written scope and a price before anything starts · No hourly rate · No retainer you cannot leave"
          />
        </div>
      </section>
    </>
  );
}
