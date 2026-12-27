import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Mail, Menu, X } from "lucide-react";
import { BRAND, SITE_URL } from "@/data/content";
import { LEAD_COPY } from "@/data/leads";
import LeadForm from "./LeadForm";
import LeadCapture from "./LeadCapture";

/** @deprecated Use `BRAND.whatsapp` from `@/data/content` instead. */
export const WA = BRAND.whatsapp;

/* ---------- SEO: per-route head management ---------- */
export function Seo({
  title,
  description,
  path,
  type = "website",
  image = "/brand/og.png",
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
  image?: string;
}) {
  useEffect(() => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : SITE_URL;
    const url = origin + path;
    document.title = title;

    const set = (
      sel: string,
      attr: string,
      val: string,
      create: () => Element
    ) => {
      let el = document.head.querySelector(sel);
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, val);
    };
    const meta = (name: string, content: string, prop = false) =>
      set(
        `meta[${prop ? "property" : "name"}="${name}"]`,
        "content",
        content,
        () => {
          const m = document.createElement("meta");
          m.setAttribute(prop ? "property" : "name", name);
          return m;
        }
      );

    meta("description", description);
    meta("og:title", title, true);
    meta("og:description", description, true);
    meta("og:url", url, true);
    meta("og:type", type, true);
    meta("og:site_name", "Easywurld", true);
    meta("og:image", origin + image, true);
    meta("og:image:width", "1200", true);
    meta("og:image:height", "630", true);
    meta("twitter:card", "summary_large_image");
    meta("twitter:image", origin + image);
    meta("twitter:image:alt", title);
    meta("twitter:title", title);
    meta("twitter:description", description);
    meta("twitter:site", "@easywurld");
    meta("robots", "index,follow,max-image-preview:large,max-snippet:-1");
    set('link[rel="canonical"]', "href", url, () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    });
  }, [title, description, path, type, image]);
  return null;
}

/* ---------- structured data ----------
   Page-level JSON-LD. The base Organization / WebSite graph lives in
   index.html; anything route-specific (FAQPage, BreadcrumbList, Service) is
   mounted here so it is added and removed with the route. */
export function JsonLd({ data, id }: { data: object; id: string }) {
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.dataset.seoJsonld = id;
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, [data, id]);
  return null;
}

/** BreadcrumbList for a page that is one level under the homepage. */
export function breadcrumbs(...trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: SITE_URL + t.path,
    })),
  };
}

/* ---------- reveal on scroll (motion-safe) ---------- */
export function Reveal({ children, delay = 0, as: As = "div" }: any) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <As ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </As>
  );
}

const NAV = [
  ["Projects", "/projects"],
  ["Services", "/services"],
  ["Offers", "/offers"],
  ["Answers", "/answers"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const [loc] = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [loc]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label="Easywurld — home">
          <picture>
            <source srcSet="/brand/mark-256.webp" type="image/webp" />
            <img
              src="/brand/mark.png"
              alt=""
              className="logo-mark"
              width={44}
              height={44}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <span>
            {BRAND.name.toUpperCase()}
            <small>{BRAND.slogan.toUpperCase()}</small>
          </span>
        </Link>
        <nav id="main-nav" data-open={open} aria-label="Main">
          {NAV.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={loc.startsWith(href) ? "on" : ""}
            >
              {label}
            </Link>
          ))}
          <a
            className="btn btn-solid"
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start a project
          </a>
        </nav>
        <button
          className="burger"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <div className="logo" style={{ color: "var(--paper)" }}>
              <picture>
                <source srcSet="/brand/mark-light-128.webp" type="image/webp" />
                <img
                  src="/brand/mark-light.png"
                  alt=""
                  className="logo-mark"
                  width={46}
                  height={46}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span>
                {BRAND.name.toUpperCase()}
                <small style={{ color: "#9FB3A6" }}>
                  {BRAND.slogan.toUpperCase()}
                </small>
              </span>
            </div>
            <p
              style={{
                color: "#C3D2C8",
                marginTop: 18,
                maxWidth: "34ch",
                fontSize: "var(--t-sm)",
              }}
            >
              Clear marketing for small businesses. Strategy, design, words and
              simple systems — Lagos, Nigeria.
            </p>
            <div className="footer-signup">
              <p>
                <strong style={{ color: "var(--paper)" }}>
                  {LEAD_COPY.footer.title}
                </strong>{" "}
                {LEAD_COPY.footer.body}
              </p>
              <LeadForm
                source="footer"
                interest="newsletter"
                variant="footer"
                submitLabel={LEAD_COPY.footer.submit}
              />
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <div className="ftr-links">
              <Link href="/services">Digital marketing strategy</Link>
              <Link href="/services">Web design</Link>
              <Link href="/services">Landing pages</Link>
              <Link href="/services">Business systems</Link>
              <Link href="/services">Copywriting</Link>
              <Link href="/services">Reports & presentations</Link>
              <Link href="/offers">₦5,000 offers</Link>
            </div>
          </div>
          <div>
            <h4>Projects</h4>
            <div className="ftr-links">
              <Link href="/projects">All projects</Link>
              <Link href="/projects?c=Web+Design">Web design</Link>
              <Link href="/projects?c=Business+Systems">Business systems</Link>
              <Link href="/projects?c=Social+Media">Social media</Link>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="ftr-links">
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp · {BRAND.phoneDisplay}
              </a>
              <a href={BRAND.emailHref}>
                <Mail size={14} aria-hidden="true" /> {BRAND.email}
              </a>
              <Link href="/free-review">Free website review</Link>
              <Link href="/answers">Answers to common questions</Link>
              <Link href="/contact">Start a project</Link>
              <Link href="/privacy">Privacy &amp; data</Link>
            </div>
          </div>
        </div>
        <div className="ftr-strip" aria-label="The studio in one line">
          <span>Lagos</span>
          <span>Seven services</span>
          <span>Prices as ranges</span>
          <span>Concept work labelled</span>
          <span>No invented results</span>
          <span>One team, first message to handover</span>
          <span>Written scope before anything starts</span>
        </div>
        <div className="ftr-base">
          <span>
            © {new Date().getFullYear()} Easywurld. All rights reserved.
          </span>
          <span>
            Concept and sample work is labelled on every project. No client
            results are claimed.
          </span>
          <span>
            <a href={BRAND.emailHref}>{BRAND.email}</a> · Lagos, Nigeria
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [loc] = useLocation();
  /* At once, not smoothly: if the next page arrives while the old one is still
     gliding up, the browser lands in the wrong place. */
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [loc]);
  return (
    <>
      <Header />
      <main id="content">{children}</main>
      <Footer />
      <LeadCapture />
    </>
  );
}
