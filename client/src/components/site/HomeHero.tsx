import { Link } from "wouter";
import { BRAND, HOME_HERO, svcSlug } from "@/data/content";

/** Homepage hero: a headline that fills the first screen, a short list of what
 *  we do in the space it leaves, one plain line and one button. */
export default function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero-in">
        <h1 className="home-hero-title">
          {HOME_HERO.titleLines.map(line => (
            <span key={line}>{`${line} `}</span>
          ))}
        </h1>

        <nav className="home-hero-does" aria-labelledby="hero-does">
          <p id="hero-does">{HOME_HERO.doesLabel}</p>
          <ul>
            {HOME_HERO.does.map(({ name, category }) => (
              <li key={category}>
                <Link href={`/services#${svcSlug(category)}`}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="home-hero-foot">
          <p className="home-hero-lead">
            {HOME_HERO.leadLines.map(line => (
              <span key={line}>{`${line} `}</span>
            ))}
          </p>
          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            {HOME_HERO.primary}
          </a>
        </div>
      </div>
    </section>
  );
}
