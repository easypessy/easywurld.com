import { Link } from "wouter";
import { BRAND } from "@/data/content";
import { LEAD_COPY } from "@/data/leads";
import { Seo, Reveal, JsonLd, breadcrumbs } from "@/components/site/Layout";

/**
 * The privacy page.
 *
 * This is not legal boilerplate copied from a template: every sentence matches
 * what the code actually does. If the lead form, the analytics or the pixel
 * changes, this page changes in the same commit.
 */

const UPDATED = "16 December 2026";

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy and data — what Easywurld keeps and why"
        description="Exactly what Easywurld collects when you use a form on this site, where it is stored, who can see it, how long it is kept, and how to have it deleted."
        path="/privacy"
      />
      <JsonLd
        id="privacy-crumbs"
        data={breadcrumbs(
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" }
        )}
      />

      <section style={{ paddingBottom: 20 }}>
        <div className="wrap-narrow">
          <Reveal>
            <p className="eyebrow">Privacy and data</p>
            <h1 style={{ maxWidth: "18ch" }}>
              What we keep, and what we don't.
            </h1>
            <p className="lead" style={{ maxWidth: "56ch", marginTop: 18 }}>
              Short version: if you send us your details, we keep them so we can
              reply. We do not sell them, and we do not add you to a mailing
              list unless you ticked that box. Ask and we delete them.
            </p>
            <p className="kicker" style={{ marginTop: 18 }}>
              Last updated {UPDATED}
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap-narrow policy">
          <h2>What we collect</h2>
          <p>
            Only what you type into a form, plus a little context so we know
            what the message is about:
          </p>
          <ul>
            <li>
              <strong>Your name</strong> — so we know who we are replying to.
            </li>
            <li>
              <strong>Your email address</strong> — so we can reply, and so we
              can send the review or guide you asked for.
            </li>
            <li>
              <strong>Your WhatsApp number</strong> — optional. Many people
              prefer to be answered on WhatsApp, so we ask. If you leave it
              blank, we reply by email.
            </li>
            <li>
              <strong>Business name, website link and your message</strong> —
              optional, and only if the form you used asked for them.
            </li>
            <li>
              <strong>Context</strong> — which page the form was on, the page
              you arrived from, and any campaign tags in the link you clicked.
              This is how we learn which pages actually work.
            </li>
            <li>
              <strong>That you agreed</strong> — the fact you ticked the consent
              box.
            </li>
          </ul>

          <h2>Why we hold it</h2>
          <p>
            To answer your enquiry, to send the thing you asked for (a website
            review, a guide), and to follow up at most twice. That is it. If you
            ticked the newsletter box, we also send one short email a month
            until you unsubscribe.
          </p>
          <p>
            Our lawful basis under the Nigeria Data Protection Act 2023 is your
            consent, given when you tick the box before submitting a form.
          </p>

          <h2>Where it is stored</h2>
          <ul>
            <li>
              <strong>A private Google Sheet</strong> that only Easywurld can
              open. Google is the processor; the sheet is not published, shared
              by link, or used for anything else.
            </li>
            <li>
              <strong>A notification email</strong> to {BRAND.email}, so we see
              enquiries the same day.
            </li>
            <li>
              <strong>Vercel</strong> serves the site and keeps technical
              request logs for a short period, as any web host does.
            </li>
          </ul>
          <p>
            We do not sell your details, and we do not pass them to another
            business.
          </p>

          <h2>Cookies and measurement</h2>
          <p>
            The site loads <strong>Vercel Analytics</strong>, which is
            cookie-free and does not build a profile of you, and the{" "}
            <strong>Meta Pixel</strong>, which sets cookies so we can measure
            which adverts lead to enquiries. The pixel is not given your name,
            email or phone number.
          </p>
          <p>
            You can block both with any browser privacy setting or content
            blocker. The site keeps working — the forms are plain HTML and still
            send.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Enquiries are kept for as long as the conversation is live, and for
            up to two years afterwards in case you come back. Newsletter
            subscriptions are kept until you unsubscribe. Ask us to delete a row
            and we remove it within seven days.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask what we hold about you, ask for a copy, ask us to
            correct it, or ask us to delete it. You can also withdraw consent at
            any time — that just means we stop contacting you. Email{" "}
            <a href={BRAND.emailHref} className="textlink">
              {BRAND.email}
            </a>{" "}
            and we will act on it. No form, no account, no fee.
          </p>

          <h2>Who to contact</h2>
          <p>
            Easywurld, {BRAND.city}, {BRAND.country}. Email{" "}
            <a href={BRAND.emailHref} className="textlink">
              {BRAND.email}
            </a>
            , or WhatsApp {BRAND.phoneDisplay}. If you are not satisfied with
            our answer you can raise it with the Nigeria Data Protection
            Commission.
          </p>

          <h2>Children</h2>
          <p>
            The site is aimed at business owners. We do not knowingly collect
            details from anyone under 18. If a young person has sent us details,
            tell us and we will delete them.
          </p>

          <div className="note" style={{ marginTop: 30 }}>
            <p style={{ marginBottom: 0 }}>
              <strong>The promise in one line:</strong> {LEAD_COPY.privacyNote}
            </p>
          </div>

          <p style={{ marginTop: 26 }}>
            <Link href="/contact" className="textlink">
              Back to contact
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
