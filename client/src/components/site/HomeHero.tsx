import { Link } from "wouter";
import { BRAND, HOME_HERO, svcSlug } from "@/data/content";
import HonestLine from "@/components/site/HonestLine";

/** Homepage hero — "The Ledger" direction.
 *  Type on the left, a record on the right. The record answers the three
 *  questions a stranger actually asks: what it costs, how it starts, who
 *  builds it. The list of what we do sits inside it, so nothing is decoration.
 */
export default function HomeHero() {
  const rows: [string, string][] = [
    ["Price", "Range shown. Exact figure by direct contact."],
    ["Start", "One message. A written reply, not a call."],
    ["Builder", "The person who answers is the person who builds it."],
  ];

  return (
    <section className="home-hero" data-ledger="">
      <div className="home-hero-in">
        <div className="hero-main">
          <p className="eyebrow">
            Web design · {BRAND.city} · Since 2024
          </p>

          <h1 className="home-hero-title">
            {HOME_HERO.titleLines.map(line => (
              <span key={line}>{`${line} `}</span>
            ))}
          </h1>

          <HonestLine>Seven services. No invented results.</HonestLine>

          <p className="hero-lead">
            {HOME_HERO.leadLines.join(" ")}
          </p>

          <div className="hero-actions">
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              {HOME_HERO.primary}
            </a>
            <Link href="/projects" className="textlink">
              See the work
            </Link>
          </div>

          <p className="hero-fine">
            No hourly rate. No retainer you cannot leave.
          </p>
        </div>

        <aside className="ledger-card" aria-label="The record">
          <p className="eyebrow">The record</p>
          <dl>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <nav className="ledger-does" aria-labelledby="hero-does">
            <p id="hero-does">{HOME_HERO.doesLabel}</p>
            <ul>
              {HOME_HERO.does.map(({ name, category }) => (
                <li key={category}>
                  <Link href={`/services#${svcSlug(category)}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </section>
  );
}
